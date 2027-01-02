import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { PengelolaBadgeTone } from "@/components/pengelola/statusMeta";

export type LaporanAdminRow = {
  kode: string;
  kategori: string;
  tanggal: string;
  statusLabel: string;
  statusTone: PengelolaBadgeTone;
  prioritasLabel: string;
  prioritasTone: PengelolaBadgeTone;
  pelapor: string;
  terlapor: string;
  petugas: string | null;
};

export function LaporanAdminItem({ laporan }: { laporan: LaporanAdminRow }) {
  return (
    <Card padding="none" className="flex flex-wrap items-center justify-between gap-4 px-7 py-6">
      <div className="min-w-0 flex-1 basis-[320px]">
        <div className="flex flex-wrap items-center gap-2">
          <strong>{laporan.kode}</strong>
          <StatusBadge tone={laporan.statusTone} className="px-3 py-1 text-[13px]">
            {laporan.statusLabel}
          </StatusBadge>
          <StatusBadge tone={laporan.prioritasTone} className="px-3 py-1 text-[13px]">
            Prioritas {laporan.prioritasLabel}
          </StatusBadge>
        </div>

        <h3 className="my-1 text-xl font-semibold">{laporan.kategori}</h3>

        <p className="text-sm leading-[1.6] text-[#555]">
          Pelapor: {laporan.pelapor} · Terlapor: {laporan.terlapor}
        </p>
        <p className="text-sm leading-[1.6] text-[#555]">
          Dikirim {laporan.tanggal} · Petugas: {laporan.petugas ?? "Belum ditugaskan"}
        </p>
      </div>

      <Button href={`/pengelola/laporan/${laporan.kode}`} variant="secondary">
        Kelola
      </Button>
    </Card>
  );
}
