import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailLaporanContent } from "@/components/mahasiswa/report/DetailLaporanContent";
import { getAttachments, getReportByKode, getResponses } from "@/lib/queries/reports";
import { createClient } from "@/lib/supabase/server";
import type { StatusLaporan } from "@/types";

type DetailLaporanPageProps = {
  params: Promise<{ kode: string }>;
};

const statusMeta: Record<
  StatusLaporan,
  { label: string; tone: "info" | "success" | "warning"; checkpoint: number }
> = {
  baru: { label: "Baru", tone: "info", checkpoint: 1 },
  ditinjau: { label: "Ditinjau", tone: "warning", checkpoint: 2 },
  diproses: { label: "Diproses", tone: "warning", checkpoint: 3 },
  selesai: { label: "Selesai", tone: "success", checkpoint: 4 },
};

const formatPendek = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long" });
const formatSingkat = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" });
const formatLengkap = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});
const formatJam = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function formatTanggal(iso: string | null) {
  if (!iso) return "—";
  const tanggal = new Date(iso.length <= 10 ? `${iso}T00:00:00` : iso);
  return formatLengkap.format(tanggal);
}

function formatWaktuRespons(iso: string) {
  const tanggal = new Date(iso);
  return `${formatPendek.format(tanggal)}, ${formatJam.format(tanggal)}`;
}

export async function generateMetadata({ params }: DetailLaporanPageProps): Promise<Metadata> {
  const { kode } = await params;

  return {
    title: `Perisai — laporan ${kode}`,
    description: "Detail laporan, status perjalanan, respons Satgas, dan bukti pendukung.",
  };
}

export default async function DetailLaporanPage({ params }: DetailLaporanPageProps) {
  const { kode } = await params;

  const report = await getReportByKode(kode);
  if (!report) notFound();

  const supabase = await createClient();

  const [responses, attachments, riwayat] = await Promise.all([
    getResponses(report.id),
    getAttachments(report.id),
    supabase
      .from("report_status_history")
      .select("status_baru, created_at")
      .eq("report_id", report.id)
      .order("created_at", { ascending: true }),
  ]);

  const riwayatTanggal: Partial<Record<StatusLaporan, string>> = {};
  for (const item of (riwayat.data ?? []) as { status_baru: StatusLaporan; created_at: string }[]) {
    if (!riwayatTanggal[item.status_baru]) {
      riwayatTanggal[item.status_baru] = formatSingkat.format(new Date(item.created_at));
    }
  }

  const meta = statusMeta[report.status] ?? {
    label: report.status,
    tone: "info" as const,
    checkpoint: 1,
  };

  const waktuKejadian = report.tanggal_kejadian
    ? `${formatTanggal(report.tanggal_kejadian)}${
        report.waktu_kejadian ? `, ${report.waktu_kejadian}` : ""
      }`
    : "—";

  return (
    <DetailLaporanContent
      kode={report.kode_laporan}
      statusLabel={meta.label}
      statusTone={meta.tone}
      checkpoint={meta.checkpoint}
      tanggalKirimPendek={formatPendek.format(new Date(report.created_at))}
      kategori={report.kategori?.nama ?? "—"}
      waktu={waktuKejadian}
      lokasi={report.lokasi ?? "—"}
      dikirim={formatTanggal(report.created_at)}
      kronologi={report.kronologi}
      responses={responses.map((r) => ({
        id: r.id,
        time: formatWaktuRespons(r.created_at),
        isi: r.isi_respons,
      }))}
      attachments={attachments.map((a) => ({
        id: a.id,
        name: a.file_name,
        path: a.file_path,
        uploaded: formatPendek.format(new Date(a.created_at)),
      }))}
      isSelesai={report.status === "selesai"}
      riwayatTanggal={riwayatTanggal}
    />
  );
}
