import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  LaporanSayaContent,
  type LaporanRow,
} from "@/components/mahasiswa/report/LaporanSayaContent";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Perisai — laporan saya",
  description: "Daftar laporan yang pernah kamu kirim beserta statusnya.",
};

type ReportQueryRow = {
  kode_laporan: string;
  status: string;
  created_at: string;
  violence_categories: { nama: string } | { nama: string }[] | null;
  report_responses: { id: string }[] | null;
};

const statusMeta: Record<string, { label: string; tone: LaporanRow["tone"] }> = {
  baru: { label: "Baru", tone: "info" },
  ditinjau: { label: "Ditinjau", tone: "warning" },
  diproses: { label: "Diproses", tone: "warning" },
  selesai: { label: "Selesai", tone: "success" },
};

function formatTanggal(iso: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

function kategoriDari(row: ReportQueryRow) {
  const kategori = Array.isArray(row.violence_categories)
    ? row.violence_categories[0]
    : row.violence_categories;

  return kategori?.nama ?? "—";
}

export default async function LaporanSayaPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/masuk");

  const { data } = await supabase
    .from("reports")
    .select("kode_laporan, status, created_at, violence_categories(nama), report_responses(id)")
    .eq("pelapor_id", user.id)
    .order("created_at", { ascending: false });

  const rows = (data ?? []) as unknown as ReportQueryRow[];

  const reports: LaporanRow[] = rows.map((row) => {
    const meta = statusMeta[row.status] ?? { label: row.status, tone: "neutral" as const };
    const jumlahRespons = row.report_responses?.length ?? 0;

    return {
      kode: row.kode_laporan,
      kategori: kategoriDari(row),
      tanggal: formatTanggal(row.created_at),
      status: meta.label,
      tone: meta.tone,
      aktivitas: jumlahRespons > 0 ? `${jumlahRespons} respons` : undefined,
    };
  });

  return (
    <>
      <header className="bg-dots mx-4 flex flex-col items-center gap-4 rounded-[32px] border border-[#e8e8ec] px-6 py-12 text-center">
        <h1 className="m-0 text-[clamp(34px,4.5vw,56px)] font-medium leading-[1.15]">
          Laporan saya
        </h1>
        <p className="leading-[1.6] text-[#555]">
          Hanya kamu dan pengelola yang bisa membukanya.
        </p>
      </header>

      <main className="mx-auto flex max-w-[1100px] flex-col gap-5 px-6 pb-16 pt-10">
        <LaporanSayaContent reports={reports} />
      </main>
    </>
  );
}
