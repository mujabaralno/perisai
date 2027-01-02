import { Button } from "@/components/shared/Button";

const fieldClass =
  "min-h-12 w-full box-border rounded-xl border border-[#d5d8df] bg-white px-3.5 text-base text-[#0d0f14] placeholder:text-[#8a8d94] focus:border-[#1565e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1565e8]/30";

type LaporanFilterBarProps = {
  q: string;
  status: string;
  prioritas: string;
};

export function LaporanFilterBar({ q, status, prioritas }: LaporanFilterBarProps) {
  return (
    <form action="/pengelola/laporan" method="get" className="flex flex-wrap items-end gap-3">
      <label className="flex min-w-0 flex-1 basis-[240px] flex-col gap-1.5 text-[15px] font-medium">
        Cari
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Kode laporan atau terlapor"
          className={fieldClass}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-[15px] font-medium">
        Status
        <select name="status" defaultValue={status} className={fieldClass}>
          <option value="">Semua</option>
          <option value="baru">Baru</option>
          <option value="ditinjau">Diperiksa</option>
          <option value="diproses">Ditindaklanjuti</option>
          <option value="selesai">Selesai</option>
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-[15px] font-medium">
        Prioritas
        <select name="prioritas" defaultValue={prioritas} className={fieldClass}>
          <option value="">Semua</option>
          <option value="tinggi">Tinggi</option>
          <option value="sedang">Sedang</option>
          <option value="rendah">Rendah</option>
        </select>
      </label>

      <Button type="submit">Terapkan</Button>
    </form>
  );
}
