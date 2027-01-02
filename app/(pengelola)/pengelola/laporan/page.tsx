import type { Metadata } from "next";
import { LaporanAdminItem, type LaporanAdminRow } from "@/components/pengelola/LaporanAdminItem";
import { LaporanFilterBar } from "@/components/pengelola/LaporanFilterBar";
import { prioritasMeta, statusMeta } from "@/components/pengelola/statusMeta";
import { Card } from "@/components/shared/Card";
import { createClient } from "@/lib/supabase/server";
import type { PrioritasLaporan, StatusLaporan } from "@/types";

export const metadata: Metadata = {
  title: "Perisai — manajemen laporan",
  description: "Daftar laporan mahasiswa untuk dicari, disaring, dan ditindaklanjuti.",
};

type SearchParams = Promise<{ q?: string; status?: string; prioritas?: string }>;

type ReportRowAdmin = {
  kode_laporan: string;
  status: StatusLaporan;
  prioritas: PrioritasLaporan;
  created_at: string;
  terlapor: string | null;
  kategori: { nama: string } | { nama: string }[] | null;
  pelapor: { full_name: string; nim: string | null } | { full_name: string; nim: string | null }[] | null;
  petugas: { full_name: string } | { full_name: string }[] | null;
};

const validStatus = ["baru", "ditinjau", "diproses", "selesai"];
const validPrioritas = ["tinggi", "sedang", "rendah"];

const formatTanggal = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

function ambilSatu<T>(embed: T | T[] | null): T | null {
  if (Array.isArray(embed)) return embed[0] ?? null;
  return embed;
}

export default async function PengelolaLaporanPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;

  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const status = typeof sp.status === "string" && validStatus.includes(sp.status) ? sp.status : "";
  const prioritas =
    typeof sp.prioritas === "string" && validPrioritas.includes(sp.prioritas) ? sp.prioritas : "";

  const supabase = await createClient();

  let query = supabase
    .from("reports")
    .select(
      `kode_laporan, status, prioritas, created_at, terlapor,
       kategori:violence_categories(nama),
       pelapor:profiles!reports_pelapor_id_fkey(full_name, nim),
       petugas:profiles!reports_petugas_id_fkey(full_name)`,
    )
    .order("created_at", { ascending: false })
    .limit(50);

  if (status) query = query.eq("status", status);
  if (prioritas) query = query.eq("prioritas", prioritas);

  if (q) {
    const keyword = q.replace(/[,()]/g, " ").trim();
    query = query.or(`kode_laporan.ilike.%${keyword}%,terlapor.ilike.%${keyword}%`);
  }

  const { data } = await query;
  const rows = (data ?? []) as unknown as ReportRowAdmin[];

  const laporan: LaporanAdminRow[] = rows.map((row) => {
    const sm = statusMeta[row.status] ?? { label: row.status, tone: "info" as const };
    const pm = prioritasMeta[row.prioritas] ?? { label: row.prioritas, tone: "neutral" as const };

    const kategori = ambilSatu(row.kategori);
    const pelapor = ambilSatu(row.pelapor);
    const petugas = ambilSatu(row.petugas);

    return {
      kode: row.kode_laporan,
      kategori: kategori?.nama ?? "—",
      tanggal: formatTanggal.format(new Date(row.created_at)),
      statusLabel: sm.label,
      statusTone: sm.tone,
      prioritasLabel: pm.label,
      prioritasTone: pm.tone,
      pelapor: pelapor
        ? `${pelapor.full_name}${pelapor.nim ? ` (${pelapor.nim})` : ""}`
        : "—",
      terlapor: row.terlapor ?? "—",
      petugas: petugas?.full_name ?? null,
    };
  });

  return (
    <>
      <div>
        <h1 className="m-0 text-[32px] font-semibold">Manajemen laporan</h1>
        <p className="m-0 leading-[1.6] text-[#555]">
          Lihat, saring, dan tindak lanjuti laporan mahasiswa.
        </p>
      </div>

      <LaporanFilterBar q={q} status={status} prioritas={prioritas} />

      {laporan.length === 0 ? (
        <Card className="py-12 text-center">
          <p className="leading-[1.6] text-[#555]">Tidak ada laporan yang cocok dengan filter.</p>
        </Card>
      ) : (
        laporan.map((item) => <LaporanAdminItem key={item.kode} laporan={item} />)
      )}
    </>
  );
}
