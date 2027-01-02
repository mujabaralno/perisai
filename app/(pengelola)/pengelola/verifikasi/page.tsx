import type { Metadata } from "next";
import { VerifikasiAkunManager, type AkunVerifikasi } from "@/components/pengelola/VerifikasiAkunManager";
import { Button } from "@/components/shared/Button";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Perisai — verifikasi akun",
  description: "Setujui atau tolak akun mahasiswa yang menunggu verifikasi.",
};

type SearchParams = Promise<{ status?: string; q?: string }>;

const tabs = ["menunggu", "terverifikasi", "ditolak"] as const;
type Tab = (typeof tabs)[number];

const tabLabels: Record<Tab, string> = {
  menunggu: "Menunggu",
  terverifikasi: "Terverifikasi",
  ditolak: "Ditolak",
};

const formatSingkat = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
});

const formatLengkap = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

function tabHref(tab: Tab, q: string) {
  const params = new URLSearchParams({ status: tab });
  if (q) params.set("q", q);
  return `/pengelola/verifikasi?${params.toString()}`;
}

export default async function VerifikasiAkunPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;

  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const tab: Tab =
    typeof sp.status === "string" && (tabs as readonly string[]).includes(sp.status)
      ? (sp.status as Tab)
      : "menunggu";

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: pengelola } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user?.id ?? "")
    .maybeSingle();

  const [menungguRes, terverifikasiRes, ditolakRes] = await Promise.all([
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "mahasiswa")
      .eq("status_verifikasi", "menunggu"),
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "mahasiswa")
      .eq("status_verifikasi", "terverifikasi"),
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "mahasiswa")
      .eq("status_verifikasi", "ditolak"),
  ]);

  let query = supabase
    .from("profiles")
    .select("id, full_name, nim, email, created_at, status_verifikasi")
    .eq("role", "mahasiswa")
    .eq("status_verifikasi", tab)
    .order("created_at", { ascending: true });

  if (q) {
    const keyword = q.replace(/[,()]/g, " ").trim();
    query = query.or(`full_name.ilike.%${keyword}%,nim.ilike.%${keyword}%`);
  }

  const { data } = await query;

  const daftar: AkunVerifikasi[] = (
    (data ?? []) as unknown as {
      id: string;
      full_name: string;
      nim: string | null;
      email: string;
      created_at: string;
      status_verifikasi: AkunVerifikasi["status"];
    }[]
  ).map((row) => ({
    id: row.id,
    full_name: row.full_name,
    nim: row.nim,
    email: row.email,
    tanggalDaftarSingkat: formatSingkat.format(new Date(row.created_at)),
    tanggalDaftarLengkap: formatLengkap.format(new Date(row.created_at)),
    status: row.status_verifikasi,
  }));

  const counts: Record<Tab, number> = {
    menunggu: menungguRes.count ?? 0,
    terverifikasi: terverifikasiRes.count ?? 0,
    ditolak: ditolakRes.count ?? 0,
  };

  return (
    <>
      <div>
        <h1 className="m-0 text-[32px] font-semibold">Verifikasi akun</h1>
        <p className="m-0 leading-[1.6] text-[#555]">
          Cocokkan data mahasiswa sebelum membuka akses melapor.
        </p>
      </div>

      <div className="flex flex-wrap justify-between gap-2.5">
        <div className="flex flex-wrap gap-2.5">
          {tabs.map((item) => (
            <Button
              key={item}
              href={tabHref(item, q)}
              variant={item === tab ? "primary" : "secondary"}
            >
              {item === "menunggu" ? `Menunggu (${counts.menunggu})` : tabLabels[item]}
            </Button>
          ))}
        </div>

        <form action="/pengelola/verifikasi" method="get" className="w-[260px] max-w-full">
          <input type="hidden" name="status" value={tab} />
          <input
            type="search"
            name="q"
            defaultValue={q}
            aria-label="Cari nama atau NIM"
            placeholder="Cari nama atau NIM"
            className="min-h-12 w-full box-border rounded-xl border border-[#d5d8df] bg-white px-3.5 text-base text-[#0d0f14] placeholder:text-[#8a8d94] focus:border-[#1565e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1565e8]/30"
          />
        </form>
      </div>

      <VerifikasiAkunManager
        key={`${tab}-${q}`}
        daftar={daftar}
        adminName={pengelola?.full_name ?? "Pengelola"}
        tanggalHariIni={formatLengkap.format(new Date())}
      />
    </>
  );
}
