import {
  AmbilKategoriResult,
  AntreanAkunResult,
  LaporanTerbaru,
  LaporanTerbaruResult,
  OverviewAdminDataResult,
  StatistikResult,
} from "@/types";
import { createClient } from "../supabase/server";
import { ambilSatu } from "../utils";

async function ambilStatistik(): Promise<StatistikResult> {
  const supabase = await createClient();

  const [
    totalRes,
    baruRes,
    ditinjauRes,
    diprosesRes,
    selesaiRes,
    menungguRes,
    tinggiRes,
    sedangRes,
    rendahRes,
  ] = await Promise.all([
    supabase.from("reports").select("id", { count: "exact", head: true }),
    supabase
      .from("reports")
      .select("id", { count: "exact", head: true })
      .eq("status", "baru"),
    supabase
      .from("reports")
      .select("id", { count: "exact", head: true })
      .eq("status", "ditinjau"),
    supabase
      .from("reports")
      .select("id", { count: "exact", head: true })
      .eq("status", "diproses"),
    supabase
      .from("reports")
      .select("id", { count: "exact", head: true })
      .eq("status", "selesai"),
    supabase
      .from("profiles")
      .select("id", { count: "exact", head: true })
      .eq("role", "mahasiswa")
      .eq("status_verifikasi", "menunggu"),
    supabase
      .from("reports")
      .select("id", { count: "exact", head: true })
      .neq("status", "selesai")
      .eq("prioritas", "tinggi"),
    supabase
      .from("reports")
      .select("id", { count: "exact", head: true })
      .neq("status", "selesai")
      .eq("prioritas", "sedang"),
    supabase
      .from("reports")
      .select("id", { count: "exact", head: true })
      .neq("status", "selesai")
      .eq("prioritas", "rendah"),
  ]);

  const gagal = [
    totalRes,
    baruRes,
    ditinjauRes,
    diprosesRes,
    selesaiRes,
    menungguRes,
    tinggiRes,
    sedangRes,
    rendahRes,
  ].find((res) => res.error);

  if (gagal) {
    console.error(gagal.status, gagal.error);
    return { ok: false, error: "Gagal memuat ringkasan." };
  }

  return {
    data: {
      total: totalRes.count ?? 0,
      baru: baruRes.count ?? 0,
      ditinjau: ditinjauRes.count ?? 0,
      diproses: diprosesRes.count ?? 0,
      menunggu: menungguRes.count ?? 0,
      selesai: selesaiRes.count ?? 0,
      prioritasTinggi: tinggiRes.count ?? 0,
      prioritasSedang: sedangRes.count ?? 0,
      prioritasRendah: rendahRes.count ?? 0,
    },
    ok: true,
  };
}

async function ambilLaporanTerbaru(): Promise<LaporanTerbaruResult> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("reports")
    .select(
      "kode_laporan, status, prioritas, created_at, kategori:violence_categories(nama), petugas:profiles!reports_petugas_id_fkey(full_name)",
    )
    .order("created_at", { ascending: false })
    .limit(5);

  if (error) {
    console.error(error);
    return { ok: false, error: "Gagal memuat Laporan terbaru." };
  }

  const laporan: LaporanTerbaru[] = (data ?? []).map((row) => ({
    ...row,
    kategori: ambilSatu<{ nama: string }>(row.kategori),
    petugas: ambilSatu<{ full_name: string | null }>(row.petugas),
  }));

  return {
    ok: true,
    data: laporan,
  };
}

async function ambilAntreanVerifikasi(): Promise<AntreanAkunResult> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, nim, created_at")
    .eq("role", "mahasiswa")
    .eq("status_verifikasi", "menunggu")
    .order("created_at", { ascending: true })
    .limit(4);

  if (error) {
    console.error(error);
    return { ok: false, error: "Gagal memuat Verifikasi Akun" };
  }

  return {
    ok: true,
    data: data ?? [],
  };
}

async function ambilKategori(): Promise<AmbilKategoriResult> {
  const supabase = await createClient();

  const [daftarKategoriRes, laporanKategoriRes] = await Promise.all([
    supabase.from("violence_categories").select("id, nama"),
    supabase.from("reports").select("kategori_id"),
  ]);

  const gagal = [daftarKategoriRes, laporanKategoriRes].find(
    (res) => res.error,
  );

  if (gagal) {
    console.error(gagal);
    return { ok: false, error: "Gagal memuat kategori" };
  }

  return {
    ok: true,
    data: {
      daftar: daftarKategoriRes.data ?? [],
      laporan: laporanKategoriRes.data ?? [],
    },
  };
}

export async function getDashboardPengelola(): Promise<OverviewAdminDataResult> {
  const [statistik, laporanTerbaru, antrean, kategori] = await Promise.all([
    ambilStatistik(),
    ambilLaporanTerbaru(),
    ambilAntreanVerifikasi(),
    ambilKategori(),
  ]);

  if (!statistik.ok) return statistik;
  if (!laporanTerbaru.ok) return laporanTerbaru;
  if (!antrean.ok) return antrean;
  if (!kategori.ok) return kategori;
  return {
    ok: true,
    data: {
      statistik: statistik.data,
      laporanTerbaru: laporanTerbaru.data,
      antrean: antrean.data,
      kategori: kategori.data,
    },
  };
}
