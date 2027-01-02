import type { Metadata } from "next";
import { LaporanFilterBar, type KategoriOption } from "@/components/pengelola/LaporanFilterBar";
import { namaKategoriPendek } from "@/components/pengelola/kategori";
import { prioritasMeta, statusMeta, type PengelolaBadgeTone } from "@/components/pengelola/statusMeta";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { createClient } from "@/lib/supabase/server";
import type { PrioritasLaporan, StatusLaporan } from "@/types";

export const metadata: Metadata = {
  title: "Perisai — daftar laporan",
  description: "Daftar laporan mahasiswa untuk dicari, disaring, dan ditindaklanjuti.",
};

type SearchParams = Promise<{
  q?: string;
  status?: string;
  kategori?: string;
  prioritas?: string;
  page?: string;
}>;

type ReportRowAdmin = {
  kode_laporan: string;
  status: StatusLaporan;
  prioritas: PrioritasLaporan;
  created_at: string;
  kategori: { nama: string } | { nama: string }[] | null;
  petugas: { full_name: string } | { full_name: string }[] | null;
};

const validStatus = ["baru", "ditinjau", "diproses", "selesai"];
const validPrioritas = ["tinggi", "sedang", "rendah"];
const PER_HALAMAN = 10;

const formatMasuk = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
});

const cellClass = "border-b border-[#eee] px-2.5 py-3.5 text-left";
const headClass = "border-b border-[#eee] px-2.5 py-3.5 text-left text-[13px] font-medium text-[#666]";

function ambilSatu<T>(embed: T | T[] | null): T | null {
  if (Array.isArray(embed)) return embed[0] ?? null;
  return embed;
}

export default async function PengelolaLaporanPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;

  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const status = typeof sp.status === "string" && validStatus.includes(sp.status) ? sp.status : "";
  const kategori =
    typeof sp.kategori === "string" && /^\d+$/.test(sp.kategori) ? sp.kategori : "";
  const prioritas =
    typeof sp.prioritas === "string" && validPrioritas.includes(sp.prioritas) ? sp.prioritas : "";

  const halamanDiminta =
    typeof sp.page === "string" ? Number.parseInt(sp.page, 10) : 1;
  const halaman = Number.isFinite(halamanDiminta) && halamanDiminta > 0 ? halamanDiminta : 1;

  const supabase = await createClient();

  const { data: kategoriData } = await supabase
    .from("violence_categories")
    .select("id, nama")
    .order("id");

  const kategoriList: KategoriOption[] = (
    (kategoriData ?? []) as unknown as { id: number; nama: string }[]
  ).map((item) => ({
    id: item.id,
    label: namaKategoriPendek(item.nama),
  }));

  let query = supabase
    .from("reports")
    .select(
      `kode_laporan, status, prioritas, created_at,
       kategori:violence_categories(nama),
       petugas:profiles!reports_petugas_id_fkey(full_name)`,
      { count: "exact" },
    )
    .order("created_at", { ascending: false })
    .range((halaman - 1) * PER_HALAMAN, halaman * PER_HALAMAN - 1);

  if (status) query = query.eq("status", status);
  if (prioritas) query = query.eq("prioritas", prioritas);
  if (kategori) query = query.eq("kategori_id", Number(kategori));

  if (q) {
    const keyword = q.replace(/[,()]/g, " ").trim();
    query = query.ilike("kode_laporan", `%${keyword}%`);
  }

  const { data, count } = await query;
  const total = count ?? 0;
  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN));
  const halamanAktif = Math.max(1, Math.min(halaman, totalHalaman));
  const dari = total === 0 ? 0 : (halamanAktif - 1) * PER_HALAMAN + 1;
  const sampai = Math.min(total, halamanAktif * PER_HALAMAN);

  const rows = (data ?? []) as unknown as ReportRowAdmin[];

  const laporan = rows.map((row) => {
    const sm = statusMeta[row.status] ?? { label: row.status, tone: "info" as PengelolaBadgeTone };
    const pm: { label: string; tone: PengelolaBadgeTone } = row.prioritas
      ? prioritasMeta[row.prioritas]
      : { label: "Belum diatur", tone: "neutral" };

    const kategoriItem = ambilSatu(row.kategori);
    const petugas = ambilSatu(row.petugas);

    return {
      kode: row.kode_laporan,
      masuk: formatMasuk.format(new Date(row.created_at)),
      kategori: kategoriItem ? namaKategoriPendek(kategoriItem.nama) : "—",
      statusLabel: sm.label,
      statusTone: sm.tone,
      prioritasLabel: pm.label,
      prioritasTone: pm.tone,
      petugas: petugas?.full_name ?? "Belum ada",
    };
  });

  function halamanHref(hal: number) {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (status) params.set("status", status);
    if (kategori) params.set("kategori", kategori);
    if (prioritas) params.set("prioritas", prioritas);
    if (hal > 1) params.set("page", String(hal));
    const queryString = params.toString();
    return queryString ? `/pengelola/laporan?${queryString}` : "/pengelola/laporan";
  }

  return (
    <>
      <div>
        <h1 className="m-0 text-[32px] font-semibold">Laporan</h1>
        <p className="m-0 leading-[1.6] text-[#555]">{total} laporan</p>
      </div>

      <Card padding="none" className="flex min-w-0 flex-col gap-3.5 p-6">
        <LaporanFilterBar
          q={q}
          status={status}
          kategori={kategori}
          prioritas={prioritas}
          kategoriList={kategoriList}
        />

        {laporan.length === 0 ? (
          <p className="py-6 text-[#555]">Tidak ada laporan yang cocok dengan filter.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] border-collapse text-[15px]">
              <thead>
                <tr>
                  <th className={headClass}>Kode</th>
                  <th className={headClass}>Masuk</th>
                  <th className={headClass}>Kategori</th>
                  <th className={headClass}>Status</th>
                  <th className={headClass}>Prioritas</th>
                  <th className={headClass}>Petugas</th>
                  <th className={headClass}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {laporan.map((row) => (
                  <tr key={row.kode}>
                    <td className={cellClass}>
                      <strong>{row.kode}</strong>
                    </td>
                    <td className={cellClass}>{row.masuk}</td>
                    <td className={cellClass}>{row.kategori}</td>
                    <td className={cellClass}>
                      <StatusBadge
                        tone={row.statusTone}
                        className="whitespace-nowrap px-3 py-[5px] text-[13px]"
                      >
                        {row.statusLabel}
                      </StatusBadge>
                    </td>
                    <td className={cellClass}>
                      {row.prioritasLabel === "Belum diatur" ? (
                        row.prioritasLabel
                      ) : (
                        <StatusBadge
                          tone={row.prioritasTone}
                          className="whitespace-nowrap px-3 py-[5px] text-[13px]"
                        >
                          {row.prioritasLabel}
                        </StatusBadge>
                      )}
                    </td>
                    <td className={cellClass}>{row.petugas}</td>
                    <td className={cellClass}>
                      <Button href={`/pengelola/laporan/${row.kode}`} variant="secondary">
                        Buka
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <p className="text-sm leading-[1.6] text-[#555]">
            Menampilkan {total === 0 ? 0 : sampai - dari + 1} dari {total}
          </p>
          <div className="flex gap-2">
            {halamanAktif > 1 ? (
              <Button href={halamanHref(halamanAktif - 1)} variant="secondary">
                Sebelumnya
              </Button>
            ) : (
              <Button type="button" variant="secondary" disabled>
                Sebelumnya
              </Button>
            )}
            {halamanAktif < totalHalaman ? (
              <Button href={halamanHref(halamanAktif + 1)} variant="secondary">
                Berikutnya
              </Button>
            ) : (
              <Button type="button" variant="secondary" disabled>
                Berikutnya
              </Button>
            )}
          </div>
        </div>
      </Card>
    </>
  );
}
