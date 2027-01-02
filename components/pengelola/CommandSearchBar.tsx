"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { namaKategoriPendek } from "@/components/pengelola/kategori";
import { statusMeta, type PengelolaBadgeTone } from "@/components/pengelola/statusMeta";
import { Button } from "@/components/shared/Button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { createClient } from "@/lib/supabase/client";
import type { StatusLaporan } from "@/types";

type CommandSearchBarProps = {
  menungguCount: number;
  laporanTotal: number;
};

type ItemCari = {
  key: string;
  href: string;
  judul: string;
  keterangan: string;
  badge?: { label: string; tone: PengelolaBadgeTone };
};

type HasilCari = {
  laporan: ItemCari[];
  akun: ItemCari[];
  konten: ItemCari[];
};

const hasilKosong: HasilCari = { laporan: [], akun: [], konten: [] };

const statusAkunMap: Record<string, { label: string; tone: PengelolaBadgeTone }> = {
  menunggu: { label: "Menunggu", tone: "warning" },
  terverifikasi: { label: "Terverifikasi", tone: "success" },
  ditolak: { label: "Ditolak", tone: "danger" },
};

function ambilSatu<T>(embed: T | T[] | null): T | null {
  if (Array.isArray(embed)) return embed[0] ?? null;
  return embed;
}

async function cariSemua(keyword: string): Promise<HasilCari> {
  const supabase = createClient();
  const bersih = keyword.replace(/[,()]/g, " ").trim();

  const [kodeRes, kategoriRes, akunRes, kontenRes] = await Promise.all([
    supabase
      .from("reports")
      .select("kode_laporan, status, kategori:violence_categories(nama)")
      .ilike("kode_laporan", `%${bersih}%`)
      .limit(5),
    supabase
      .from("violence_categories")
      .select("id")
      .ilike("nama", `%${bersih}%`)
      .limit(5),
    supabase
      .from("profiles")
      .select("id, full_name, nim, status_verifikasi")
      .or(`full_name.ilike.%${bersih}%,nim.ilike.%${bersih}%`)
      .limit(5),
    supabase
      .from("info_contents")
      .select("slug, judul, published")
      .or(`judul.ilike.%${bersih}%,slug.ilike.%${bersih}%`)
      .limit(5),
  ]);

  if (kodeRes.error || kategoriRes.error || akunRes.error || kontenRes.error) {
    throw new Error("Pencarian gagal");
  }

  type LaporanRow = {
    kode_laporan: string;
    status: StatusLaporan;
    kategori: { nama: string } | { nama: string }[] | null;
  };

  let laporanRows = (kodeRes.data ?? []) as unknown as LaporanRow[];
  const kategoriIds = ((kategoriRes.data ?? []) as unknown as { id: number }[]).map(
    (item) => item.id,
  );

  if (kategoriIds.length > 0) {
    const { data: byKategori, error } = await supabase
      .from("reports")
      .select("kode_laporan, status, kategori:violence_categories(nama)")
      .in("kategori_id", kategoriIds)
      .limit(5);

    if (error) throw new Error("Pencarian gagal");

    for (const row of (byKategori ?? []) as unknown as LaporanRow[]) {
      if (!laporanRows.some((item) => item.kode_laporan === row.kode_laporan)) {
        laporanRows.push(row);
      }
    }
  }

  laporanRows = laporanRows.slice(0, 5);

  const laporan: ItemCari[] = laporanRows.map((row) => {
    const sm = statusMeta[row.status] ?? { label: row.status, tone: "info" as PengelolaBadgeTone };
    const kategori = ambilSatu(row.kategori);
    return {
      key: `laporan-${row.kode_laporan}`,
      href: `/pengelola/laporan/${row.kode_laporan}`,
      judul: row.kode_laporan,
      keterangan: kategori ? namaKategoriPendek(kategori.nama) : "—",
      badge: { label: sm.label, tone: sm.tone },
    };
  });

  const akun: ItemCari[] = (
    (akunRes.data ?? []) as unknown as {
      id: string;
      full_name: string;
      nim: string | null;
      status_verifikasi: string;
    }[]
  ).map((row) => {
    const badge = statusAkunMap[row.status_verifikasi] ?? {
      label: row.status_verifikasi,
      tone: "neutral" as PengelolaBadgeTone,
    };
    return {
      key: `akun-${row.id}`,
      href: `/pengelola/verifikasi?status=${row.status_verifikasi}`,
      judul: row.full_name,
      keterangan: row.nim ? `NIM ${row.nim}` : "—",
      badge,
    };
  });

  const konten: ItemCari[] = (
    (kontenRes.data ?? []) as unknown as {
      slug: string;
      judul: string;
      published: boolean;
    }[]
  ).map((row) => ({
    key: `konten-${row.slug}`,
    href: "/pengelola/konten",
    judul: row.judul,
    keterangan: `/${row.slug}`,
    badge: row.published
      ? { label: "Terbit", tone: "success" }
      : { label: "Draf", tone: "neutral" },
  }));

  return { laporan, akun, konten };
}

function Skeletons() {
  const widths = [40, 90, 75, 85, 60, 80];
  return (
    <div role="status" aria-label="Memuat" className="flex flex-col gap-4 p-5">
      {widths.map((width) => (
        <div
          key={width}
          className="h-[18px] rounded-lg bg-[#ebeaf0]"
          style={{ width: `${width}%` }}
        />
      ))}
    </div>
  );
}

export function CommandSearchBar({ menungguCount, laporanTotal }: CommandSearchBarProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [hasil, setHasil] = useState<HasilCari>(hasilKosong);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reload, setReload] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent | globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;

    const keyword = query.trim();
    if (!keyword) return;

    let aktif = true;

    const timer = setTimeout(async () => {
      if (!aktif) return;
      setLoading(true);
      setError(null);

      try {
        const hasilBaru = await cariSemua(keyword);
        if (!aktif) return;
        setHasil(hasilBaru);
      } catch {
        if (!aktif) return;
        setHasil(hasilKosong);
        setError("Pencarian gagal");
      } finally {
        if (aktif) setLoading(false);
      }
    }, 250);

    return () => {
      aktif = false;
      clearTimeout(timer);
    };
  }, [open, query, reload]);

  function tutup() {
    setOpen(false);
    setQuery("");
    setHasil(hasilKosong);
    setLoading(false);
    setError(null);
    setReload(0);
    setSelectedIndex(0);
  }

  function ubahQuery(value: string) {
    setQuery(value);
    setSelectedIndex(0);
    if (!value.trim()) {
      setHasil(hasilKosong);
      setLoading(false);
      setError(null);
    } else {
      setLoading(true);
      setError(null);
    }
  }

  function cobaPencarianLagi() {
    setError(null);
    setLoading(true);
    setReload((nilai) => nilai + 1);
  }

  const keyword = query.trim();
  const aksiCepat: ItemCari[] = [
    {
      key: "aksi-tambah-konten",
      href: "/pengelola/konten",
      judul: "+ Tambah konten",
      keterangan: "",
    },
    {
      key: "aksi-verifikasi",
      href: "/pengelola/verifikasi?status=menunggu",
      judul: "✓ Verifikasi akun",
      keterangan: `${menungguCount} menunggu`,
    },
    {
      key: "aksi-laporan",
      href: "/pengelola/laporan",
      judul: "≡ Semua laporan",
      keterangan: String(laporanTotal),
    },
  ];

  const adaHasil = hasil.laporan.length + hasil.akun.length + hasil.konten.length > 0;

  const sections: { title: string; items: ItemCari[] }[] = [];
  if (!keyword) {
    sections.push({ title: "AKSI CEPAT", items: aksiCepat });
  } else if (!loading && !error && adaHasil) {
    if (hasil.laporan.length > 0) sections.push({ title: "LAPORAN", items: hasil.laporan });
    if (hasil.akun.length > 0) sections.push({ title: "AKUN", items: hasil.akun });
    if (hasil.konten.length > 0) sections.push({ title: "KONTEN", items: hasil.konten });
    sections.push({ title: "AKSI CEPAT", items: aksiCepat });
  }

  let offset = 0;
  const indexedSections = sections.map((section) => {
    const items = section.items.map((item, index) => ({ ...item, flatIndex: offset + index }));
    offset += section.items.length;
    return { title: section.title, items };
  });

  const flatItems = indexedSections.flatMap((section) => section.items);
  const activeIndex = flatItems.length > 0 ? Math.min(selectedIndex, flatItems.length - 1) : -1;

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (flatItems.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((activeIndex + 1) % flatItems.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((activeIndex - 1 + flatItems.length) % flatItems.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = flatItems[activeIndex];
      if (item) {
        tutup();
        router.push(item.href);
      }
    }
  }

  let isi: ReactNode;

  if (keyword && loading) {
    isi = <Skeletons />;
  } else if (keyword && error) {
    isi = (
      <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
        <strong className="text-lg">Pencarian gagal</strong>
        <p className="leading-[1.6] text-[#555]">Sambungan bermasalah.</p>
        <Button type="button" onClick={cobaPencarianLagi}>
          Coba lagi
        </Button>
      </div>
    );
  } else if (keyword && !adaHasil) {
    isi = (
      <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
        <strong className="text-lg">Tidak ada hasil untuk “{keyword}”</strong>
        <p className="leading-[1.6] text-[#555]">
          Laporan dicari lewat kode atau kategori, akun lewat nama atau NIM.
        </p>
      </div>
    );
  } else {
    isi = indexedSections.map((section) => (
      <div key={section.title}>
        <p className="px-3.5 pb-1 pt-2.5 text-xs font-semibold text-[#777]">{section.title}</p>
        {section.items.map((item) => {
          const aktif = item.flatIndex === activeIndex;
          return (
            <Link
              key={item.key}
              href={item.href}
              role="option"
              aria-selected={aktif}
              onClick={() => tutup()}
              onMouseEnter={() => setSelectedIndex(item.flatIndex)}
              className={`flex min-h-12 items-center gap-3 rounded-xl px-3.5 ${
                aktif ? "bg-[#eee9ff]" : "bg-transparent"
              }`}
            >
              <strong className="text-[15px]">{item.judul}</strong>
              <span className="flex-1 text-sm text-[#555]">{item.keterangan}</span>
              {item.badge && (
                <StatusBadge
                  tone={item.badge.tone}
                  className="whitespace-nowrap px-2.5 py-1 text-xs"
                >
                  {item.badge.label}
                </StatusBadge>
              )}
            </Link>
          );
        })}
      </div>
    ));
  }

  return (
    <>
      <div className="flex justify-end">
        <button
          type="button"
          aria-label="Buka pencarian, Command K"
          onClick={() => setOpen(true)}
          className="flex min-h-12 w-full max-w-[420px] items-center gap-3 rounded-[14px] border-2 border-b-[5px] border-[#d3d0de] bg-white px-3.5 text-left text-[15px] text-[#666]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6b6880"
            strokeWidth="2.4"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-5-5" />
          </svg>
          <span className="flex-1">Cari laporan, akun, atau konten</span>
          <kbd className="rounded-md bg-[#f0eef6] px-2 py-[3px] text-xs font-semibold">⌘K</kbd>
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[rgba(24,18,60,0.5)] px-4 pt-24"
          onClick={tutup}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              tutup();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Pencarian global"
            className="w-[min(640px,92%)] overflow-hidden rounded-[20px] bg-white shadow-[0_30px_80px_rgba(10,8,40,0.35)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-[#eee] px-3.5 py-2.5">
              <input
                autoFocus
                aria-label="Cari"
                value={query}
                onChange={(event) => ubahQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Ketik kode, nama, NIM, atau judul"
                className="min-h-12 flex-1 border-0 bg-transparent p-0 text-[15px] text-[#0d0f14] outline-none placeholder:text-[#8a8d94]"
              />
              <kbd className="rounded-md bg-[#f0eef6] px-2 py-[3px] text-xs font-semibold">Esc</kbd>
            </div>

            <div role="listbox" className="p-1.5">
              {isi}
            </div>

            <div className="flex gap-[18px] border-t border-[#eee] px-5 py-3 text-xs text-[#666]">
              <span>↑↓ pilih</span>
              <span>Enter buka</span>
              <span>Esc tutup</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
