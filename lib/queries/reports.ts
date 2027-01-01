import { Attachments, Report, ReportRow, Responses } from "@/types";
import { createClient } from "../supabase/server";
import { decrypt } from "../crypto";

const SELEKSI_LAPORAN = `
  id, kode_laporan, pelapor_id, kategori_id, hubungan,
  kronologi_enc, tanggal_kejadian, waktu_kejadian, lokasi_enc,
  pihak_terlibat_enc, saksi_enc, kontak_alternatif_enc,
  status, prioritas, petugas_id, created_at, updated_at,
  kategori:violence_categories(id, nama, deskripsi, aktif),
  pelapor:profiles!reports_pelapor_id_fkey(full_name, nim, email),
  petugas:profiles!reports_petugas_id_fkey(id, full_name)
`;

function dekripsiLaporan(row: Record<string, unknown>): Report {
  const r = row as unknown as ReportRow & {
    kategori?: Report["kategori"];
    pelapor?: Report["pelapor"];
    petugas?: Report["petugas"];
  };

  return {
    ...r,
    kronologi: decrypt(r.kronologi_enc) ?? "(tidak dapat didekripsi)",
    lokasi: decrypt(r.lokasi_enc),
    pihak_terlibat: decrypt(r.pihak_terlibat_enc),
    saksi: decrypt(r.saksi_enc),
    kontak_alternatif: decrypt(r.kontak_alternatif_enc),
  } as Report;
}

export async function getReportByKode(code: string): Promise<Report | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("reports")
    .select(SELEKSI_LAPORAN)
    .eq("pelapor_id", user.id)
    .eq("kode_laporan", code)
    .maybeSingle();

  if (error || !data) return null;
  return dekripsiLaporan(data);
}

export async function getAttachments(reportId: string): Promise<Attachments[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("attachments")
    .select(
      "id, report_id, file_path, file_name, mime_type, size_bytes, created_at",
    )
    .eq("report_id", reportId)
    .order("created_at");

  return data ?? [];
}

export async function getResponses(reportId: string): Promise<Responses[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("report_responses")
    .select("id, isi_respons, created_at")
    .eq("report_id", reportId)
    .order("created_at", { ascending: true });

  return data ?? [];
}
