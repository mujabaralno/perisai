"use client";

import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { CopyButton } from "@/components/shared/CopyButton";
import { StatusBadge } from "@/components/shared/StatusBadge";

type ReportSuccessProps = {
  kode: string;
  warning?: string[];
  onReset: () => void;
};

export function ReportSuccess({ kode, warning = [], onReset }: ReportSuccessProps) {
  return (
    <Card padding="none" className="flex flex-col items-center gap-[18px] px-8 py-12 text-center">
      <span
        aria-hidden="true"
        className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#f2bd45] text-[34px] text-[#5a3b00]"
      >
        ✓
      </span>

      <h2 className="m-0 text-center text-[clamp(32px,4vw,48px)] font-medium leading-[1.15]">
        Laporan terkirim
      </h2>

      <p className="leading-[1.6] text-[#555]">Kode laporanmu</p>

      <div className="text-[clamp(28px,5vw,48px)] font-semibold [overflow-wrap:anywhere]">
        {kode}
      </div>

      <CopyButton value={kode} />

      <StatusBadge tone="info">Status: Baru</StatusBadge>

      {warning.length > 0 && (
        <p
          role="alert"
          className="max-w-[520px] rounded-xl bg-[#fff4c2] px-4 py-3 text-sm leading-[1.6] text-[#4d3900]"
        >
          Sebagian bukti gagal diunggah: {warning.join(", ")}.
        </p>
      )}

      <div className="flex flex-wrap justify-center gap-3">
        <Button href="/laporan">Lihat laporan saya</Button>
        <Button type="button" variant="secondary" onClick={onReset}>
          Buat laporan lain
        </Button>
      </div>
    </Card>
  );
}
