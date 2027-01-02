export type SignUp = {
  full_name: string;
  nim: string;
  email: string;
  password: string;
};

export type SignIn = {
  email: string;
  password: string;
};

export type AuthState = {
  error: string;
  success?: string;
  field?: keyof SignUp | "confirm" | "agree";
  hint?: string;
  values?: Pick<SignUp, "full_name" | "nim" | "email">;
};

export type SignInState = {
  error?: string;
  success?: string;
  field?: keyof SignIn | "";
  hint?: string;
  values?: { email: string };
};

export type HubunganKejadian = "mengalami" | "menyaksikan" | "mengetahui";
export type StatusLaporan = "baru" | "ditinjau" | "diproses" | "selesai";
export type PrioritasLaporan = "rendah" | "sedang" | "tinggi";

export type Profile = {
  id: string;
  nim: string | null;
  full_name: string;
  email: string;
  role: "mahasiswa" | "pengelola" | "satgas";
  status_verifikasi: "menunggu" | "terverifikasi" | "ditolak";
};

export type KategoriKekerasan = {
  id: number;
  nama: string;
  deskripsi: string | null;
  aktif: boolean;
};

export type createReport = {
  hubungan: string;
  kategori_id: number;
  kronologi_enc: string;
  tanggal_kejadian: string;
  waktu_kejadian: string;
  lokasi_enc: string;
  pihak_terlibat_enc: string;
  saksi_enc: string;
  kontak_alternatif_enc: string;
};

export type reportActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export type ActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export type ReportRow = {
  id: string;
  kode_laporan: string;
  pelapor_id: string;
  kategori_id: number;
  hubungan: HubunganKejadian;
  kronologi_enc: string;
  tanggal_kejadian: string | null;
  waktu_kejadian: string | null;
  lokasi_enc: string | null;
  pihak_terlibat_enc: string | null;
  saksi_enc: string | null;
  kontak_alternatif_enc: string | null;
  terlapor: string;
  alamat: string | null;
  status: StatusLaporan;
  prioritas: PrioritasLaporan;
  petugas_id: string | null;
  created_at: string;
  updated_at: string;
};

export type Report = Omit<
  ReportRow,
  | "kronologi_enc"
  | "lokasi_enc"
  | "pihak_terlibat_enc"
  | "saksi_enc"
  | "kontak_alternatif_enc"
> & {
  kronologi: string;
  lokasi: string | null;
  pihak_terlibat: string | null;
  saksi: string | null;
  kontak_alternatif: string | null;
  kategori?: KategoriKekerasan;
  pelapor?: Pick<Profile, "full_name" | "nim" | "email">;
  petugas?: Pick<Profile, "id" | "full_name"> | null;
};

export type Attachments = {
  id: string;
  report_id: string;
  file_path: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  created_at: string;
};

export type Responses = {
  id: string;
  isi_respons: string;
  created_at: string;
};
