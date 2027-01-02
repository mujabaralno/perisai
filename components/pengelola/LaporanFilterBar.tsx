"use client";

import { useRef } from "react";

export type KategoriOption = {
  id: number;
  label: string;
};

type LaporanFilterBarProps = {
  q: string;
  status: string;
  kategori: string;
  prioritas: string;
  kategoriList: KategoriOption[];
};

const fieldClass =
  "min-h-12 w-full box-border rounded-xl border border-[#d5d8df] bg-white px-3.5 text-base text-[#0d0f14] placeholder:text-[#8a8d94] focus:border-[#1565e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1565e8]/30";

export function LaporanFilterBar({
  q,
  status,
  kategori,
  prioritas,
  kategoriList,
}: LaporanFilterBarProps) {
  const formRef = useRef<HTMLFormElement>(null);

  function submit() {
    formRef.current?.requestSubmit();
  }

  return (
    <form
      ref={formRef}
      action="/pengelola/laporan"
      method="get"
      className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]"
    >
      <label className="flex min-w-0 flex-col gap-2 text-[15px] font-medium">
        Cari
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Kode laporan"
          className={fieldClass}
        />
      </label>

      <label className="flex min-w-0 flex-col gap-2 text-[15px] font-medium">
        Status
        <select name="status" defaultValue={status} onChange={submit} className={fieldClass}>
          <option value="">Semua status</option>
          <option value="baru">Baru</option>
          <option value="ditinjau">Diperiksa</option>
          <option value="diproses">Ditindaklanjuti</option>
          <option value="selesai">Selesai</option>
        </select>
      </label>

      <label className="flex min-w-0 flex-col gap-2 text-[15px] font-medium">
        Kategori
        <select name="kategori" defaultValue={kategori} onChange={submit} className={fieldClass}>
          <option value="">Semua kategori</option>
          {kategoriList.map((item) => (
            <option key={item.id} value={String(item.id)}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex min-w-0 flex-col gap-2 text-[15px] font-medium">
        Prioritas
        <select name="prioritas" defaultValue={prioritas} onChange={submit} className={fieldClass}>
          <option value="">Semua prioritas</option>
          <option value="tinggi">Tinggi</option>
          <option value="sedang">Sedang</option>
          <option value="rendah">Rendah</option>
        </select>
      </label>
    </form>
  );
}
