import type { Metadata } from "next";
import { prioritasMeta, statusMeta } from "@/components/pengelola/statusMeta";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { createClient } from "@/lib/supabase/server";
import type { PrioritasLaporan, StatusLaporan } from "@/types";

export const metadata: Metadata = {
  title: "Perisai — ringkasan pengelola",
  description: "Ringkasan laporan dan verifikasi akun mahasiswa PPKPT.",
};

const formatTanggal = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const shortKategori: Record<string, string> = {
  "Kekerasan Fisik": "Fisik",
  "Kekerasan Psikis": "Psikis",
  "Kekerasan Seksual": "Seksual",
  "Diskriminasi dan Intoleransi": "Diskriminasi",
  "Kebijakan yang Mengandung Kekerasan": "Kebijakan",
};

function namaPendek(nama: string) {
  return shortKategori[nama] ?? nama;
}

function ambilSatu<T>(embed: T | T[] | null): T | null {
  if (Array.isArray(embed)) return embed[0] ?? null;
  return embed;
}

function teksMenunggu(createdAt: string) {
  const umurHari = Math.max(
    0,
    Math.floor((Date.now() - new Date(createdAt).getTime()) / 86_400_000),
  );
  if (umurHari === 0) return "hari ini";
  return `menunggu ${umurHari} hari`;
}

const cellClass = "border-b border-[#eee] px-2.5 py-3.5 text-left";
const headClass = "border-b border-[#eee] px-2.5 py-3.5 text-left text-[13px] font-medium text-[#666]";

export default async function PengelolaDashboardPage() {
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
    kategoriRes,
    laporanRes,
    antreanRes,
  ] = await Promise.all([
    supabase.from("reports").select("*", { count: "exact", head: true }),
    supabase.from("reports").select("*", { count: "exact", head: true }).eq("status", "baru"),
    supabase.from("reports").select("*", { count: "exact", head: true }).eq("status", "ditinjau"),
    supabase.from("reports").select("*", { count: "exact", head: true }).eq("status", "diproses"),
    supabase.from("reports").select("*", { count: "exact", head: true }).eq("status", "selesai"),
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "mahasiswa")
      .eq("status_verifikasi", "menunggu"),
    supabase
      .from("reports")
      .select("*", { count: "exact", head: true })
      .neq("status", "selesai")
      .eq("prioritas", "tinggi"),
    supabase
      .from("reports")
      .select("*", { count: "exact", head: true })
      .neq("status", "selesai")
      .eq("prioritas", "sedang"),
    supabase
      .from("reports")
      .select("*", { count: "exact", head: true })
      .neq("status", "selesai")
      .eq("prioritas", "rendah"),
    supabase.from("reports").select("kategori_id"),
    supabase
      .from("reports")
      .select(
        "kode_laporan, status, prioritas, created_at, kategori:violence_categories(nama), petugas:profiles!reports_petugas_id_fkey(full_name)",
      )
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("profiles")
      .select("id, full_name, nim, created_at")
      .eq("role", "mahasiswa")
      .eq("status_verifikasi", "menunggu")
      .order("created_at", { ascending: true })
      .limit(4),
  ]);

  const total = totalRes.count ?? 0;
  const baru = baruRes.count ?? 0;
  const ditinjau = ditinjauRes.count ?? 0;
  const diproses = diprosesRes.count ?? 0;
  const selesai = selesaiRes.count ?? 0;
  const menunggu = menungguRes.count ?? 0;

  const { data: kategoriList } = await supabase.from("violence_categories").select("id, nama");
  const daftarKategori = (kategoriList ?? []) as { id: number; nama: string }[];
  const jumlahPerKategori = new Map<number, number>();
  for (const row of (kategoriRes.data ?? []) as { kategori_id: number }[]) {
    jumlahPerKategori.set(row.kategori_id, (jumlahPerKategori.get(row.kategori_id) ?? 0) + 1);
  }
  const kategoriRows = daftarKategori
    .map((kategori) => ({
      id: kategori.id,
      label: namaPendek(kategori.nama),
      count: jumlahPerKategori.get(kategori.id) ?? 0,
    }))
    .sort((a, b) => b.count - a.count);
  const maxKategori = Math.max(1, ...kategoriRows.map((row) => row.count));

  const laporanTerbaru = (
    (laporanRes.data ?? []) as unknown as {
      kode_laporan: string;
      status: StatusLaporan;
      prioritas: PrioritasLaporan;
      kategori: { nama: string } | { nama: string }[] | null;
      petugas: { full_name: string } | { full_name: string }[] | null;
    }[]
  ).map((row) => {
    const kategori = ambilSatu(row.kategori);
    const petugas = ambilSatu(row.petugas);
    const sm = statusMeta[row.status];
    const pm = prioritasMeta[row.prioritas];
    return {
      kode: row.kode_laporan,
      kategori: kategori ? namaPendek(kategori.nama) : "—",
      statusLabel: sm.label,
      statusTone: sm.tone,
      prioritasLabel: pm.label,
      petugas: petugas?.full_name ?? "Belum ada",
    };
  });

  const antrean = (
    (antreanRes.data ?? []) as unknown as {
      id: string;
      full_name: string;
      nim: string | null;
      created_at: string;
    }[]
  ).map((row) => ({
    id: row.id,
    full_name: row.full_name,
    nim: row.nim,
    menunggu: teksMenunggu(row.created_at),
  }));

  const stats = [
    {
      label: "Laporan baru",
      value: baru,
      sub: "Belum ditangani",
      warna: "#6741ef",
    },
    {
      label: "Sedang diproses",
      value: ditinjau + diproses,
      sub: `${ditinjau} diperiksa · ${diproses} ditindaklanjuti`,
      warna: "#e8ab2c",
    },
    {
      label: "Selesai",
      value: selesai,
      sub: `Dari ${total} laporan`,
      warna: "#2f9e55",
    },
    {
      label: "Akun menunggu",
      value: menunggu,
      sub: "Perlu verifikasi",
      warna: "#d6456a",
    },
  ];

  const prioritasRows = [
    { label: "Tinggi", tone: "danger" as const, count: tinggiRes.count ?? 0 },
    { label: "Sedang", tone: "warning" as const, count: sedangRes.count ?? 0 },
    { label: "Rendah", tone: "neutral" as const, count: rendahRes.count ?? 0 },
  ];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="m-0 text-[32px] font-semibold">Ringkasan</h1>
          <p className="m-0 leading-[1.6] text-[#555]">{formatTanggal.format(new Date())}</p>
        </div>
        <Button href="/pengelola/laporan">Lihat semua laporan</Button>
      </div>

      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
        {stats.map((stat) => (
          <Card
            key={stat.label}
            padding="none"
            className="p-[22px]"
            style={{ borderTop: `6px solid ${stat.warna}` }}
          >
            <p className="text-sm leading-[1.6] text-[#555]">{stat.label}</p>
            <div className="text-[42px] font-semibold leading-[1.3]">{stat.value}</div>
            <p className="text-[13px] leading-[1.6] text-[#555]">{stat.sub}</p>
          </Card>
        ))}
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="flex min-w-0 flex-col gap-3.5 rounded-[18px] bg-white p-6 shadow-[0_12px_30px_rgba(20,40,80,0.09)]">
          <h2 className="m-0 text-[19px] font-semibold">Laporan per kategori</h2>

          {kategoriRows.length === 0 ? (
            <p className="text-[#555]">Belum ada data kategori.</p>
          ) : (
            kategoriRows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-[130px_1fr_28px] items-center gap-3 text-sm"
              >
                <span>{row.label}</span>
                <div className="h-3.5 rounded-[9px] bg-[#f0eef6]">
                  <div
                    className="h-3.5 rounded-[9px] bg-[#6741ef]"
                    style={{ width: `${Math.round((row.count / maxKategori) * 100)}%` }}
                  />
                </div>
                <strong className="text-right">{row.count}</strong>
              </div>
            ))
          )}
        </section>

        <section className="flex min-w-0 flex-col gap-3.5 rounded-[18px] bg-white p-6 shadow-[0_12px_30px_rgba(20,40,80,0.09)]">
          <h2 className="m-0 text-[19px] font-semibold">Prioritas laporan aktif</h2>

          {prioritasRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between border-t border-[#eee] pt-3"
            >
              <StatusBadge tone={row.tone} className="px-3 py-[5px] text-[13px]">
                {row.label}
              </StatusBadge>
              <strong className="text-[22px]">{row.count}</strong>
            </div>
          ))}
        </section>
      </div>

      <section className="flex min-w-0 flex-col gap-3.5 rounded-[18px] bg-white p-6 shadow-[0_12px_30px_rgba(20,40,80,0.09)]">
        <h2 className="m-0 text-[19px] font-semibold">Laporan terbaru</h2>

        {laporanTerbaru.length === 0 ? (
          <p className="text-[#555]">Belum ada laporan masuk.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-[15px]">
              <thead>
                <tr>
                  <th className={headClass}>Kode</th>
                  <th className={headClass}>Kategori</th>
                  <th className={headClass}>Status</th>
                  <th className={headClass}>Prioritas</th>
                  <th className={headClass}>Petugas</th>
                  <th className={headClass}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {laporanTerbaru.map((row) => (
                  <tr key={row.kode}>
                    <td className={cellClass}>
                      <strong>{row.kode}</strong>
                    </td>
                    <td className={cellClass}>{row.kategori}</td>
                    <td className={cellClass}>
                      <StatusBadge
                        tone={row.statusTone}
                        className="whitespace-nowrap px-3 py-[5px] text-[13px]"
                      >
                        {row.statusLabel}
                      </StatusBadge>
                    </td>
                    <td className={cellClass}>{row.prioritasLabel}</td>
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
      </section>

      <section className="flex min-w-0 flex-col gap-3.5 rounded-[18px] bg-white p-6 shadow-[0_12px_30px_rgba(20,40,80,0.09)]">
        <h2 className="m-0 text-[19px] font-semibold">Antrean verifikasi akun</h2>

        {antrean.length === 0 ? (
          <p className="text-[#555]">Tidak ada akun menunggu verifikasi.</p>
        ) : (
          antrean.map((akun) => (
            <div
              key={akun.id}
              className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eee] pt-3"
            >
              <div>
                <strong>{akun.full_name}</strong>
                <p className="text-[13px] leading-[1.6] text-[#555]">
                  NIM {akun.nim ?? "—"} · {akun.menunggu}
                </p>
              </div>
              <Button href="/pengelola/verifikasi?status=menunggu" variant="secondary">
                Periksa
              </Button>
            </div>
          ))
        )}
      </section>
    </>
  );
}
