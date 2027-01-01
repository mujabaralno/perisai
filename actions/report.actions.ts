'use server'
import { encrypt, encryptOptional } from "@/lib/crypto";
import { galatBerkasLaporan } from "@/lib/report-files";
import { createClient } from "@/lib/supabase/server";
import { createReportSchema } from "@/lib/validation/laporan-validation";
import { reportActionResult } from "@/types";
import { revalidatePath } from "next/cache";

export async function createReportAction(
  formData: FormData,
): Promise<
  reportActionResult<{ code: string; id: string; warning?: string[] }>
> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user)
    return { ok: false, error: "Sesi berakhir. Silakan masuk kembali." };

  const { data: profil } = await supabase
    .from("profiles")
    .select("role, status_verifikasi")
    .eq("id", user.id)
    .single();

  if (profil?.status_verifikasi !== "terverifikasi" || profil?.role !== "mahasiswa") {
    return {
      ok: false,
      error: "Akun belum terverifikasi. Hubungi petugas PPKPT.",
    };
  }

  const parsed = createReportSchema.safeParse({
    hubungan: formData.get("hubungan"),
    kategoriId: formData.get("kategoriId"),
    tanggalKejadian: formData.get("tanggalKejadian"),
    waktuKejadian: formData.get("waktuKejadian"),
    lokasi: formData.get("lokasi"),
    kronologi: formData.get("kronologi"),
    pihakTerlibat: formData.get("pihakTerlibat"),
    saksi: formData.get("saksi"),
    kontakAlternatif: formData.get("kontakAlternatif"),
    terlapor: formData.get("terlapor"),
    alamat: formData.get("alamat"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data tidak valid",
    };
  }

  const berkas = formData
    .getAll("berkas")
    .filter(
      (f): f is File => f instanceof File && (f.size > 0 || f.name !== ""),
    );
  const galatBerkas = galatBerkasLaporan(berkas);
  if (galatBerkas) return { ok: false, error: galatBerkas };

  const d = parsed.data;

  const { data: laporan, error } = await supabase
    .from("reports")
    .insert({
      pelapor_id: user.id,
      kategori_id: d.kategoriId,
      hubungan: d.hubungan,
      kronologi_enc: encrypt(d.kronologi),
      tanggal_kejadian: d.tanggalKejadian,
      waktu_kejadian: d.waktuKejadian,
      lokasi_enc: encryptOptional(d.lokasi),
      pihak_terlibat_enc: encryptOptional(d.pihakTerlibat),
      saksi_enc: encryptOptional(d.saksi),
      kontak_alternatif_enc: encryptOptional(d.kontakAlternatif),
      terlapor: d.terlapor,
      alamat: d.alamat,
    })
    .select("id, kode_laporan")
    .single();

  if (error || !laporan) {
    return { ok: false, error: "Laporan gagal disimpan. Coba lagi." };
  }

  // Unggah berkas bukti secara berurutan
  const gagalUnggah: string[] = [];

  for (const file of berkas) {
    const aman = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `reports/${laporan.id}/${crypto.randomUUID()}-${aman.slice(-120)}`;
    const { error: upErr } = await supabase.storage
      .from("report-attachments")
      .upload(path, file, { contentType: file.type, upsert: false });

    if (upErr) {
      gagalUnggah.push(file.name);
      continue;
    }

    const { error: galatLampiran } = await supabase.from("attachments").insert({
      report_id: laporan.id,
      file_path: path,
      file_name: file.name,
      mime_type: file.type,
      size_bytes: file.size,
      uploaded_by: user.id,
    });
    if (galatLampiran) {
      gagalUnggah.push(file.name);
    }
  }

  await supabase.rpc("fn_catat_audit", {
    p_aksi: "report.create",
    p_entitas: "reports",
    p_entitas_id: laporan.id,
    p_metadata: { kode: laporan.kode_laporan, berkas: berkas.length },
  });

  revalidatePath("/laporan");
  revalidatePath("/pengelola");

  return {
    ok: true,
    data: {
      id: laporan.id,
      code: laporan.kode_laporan,
      ...(gagalUnggah.length ? { warning: gagalUnggah } : {}),
    },
  };
}
