import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { StatusBadge } from "@/components/shared/StatusBadge";

type ReportListItemProps = {
  kode: string;
  tanggal: string;
  status: string;
  tone?: "info" | "success" | "warning" | "danger" | "neutral";
  href: string;
  kategori?: string;
  aktivitas?: string;
};

export function ReportListItem({
  kode,
  tanggal,
  status,
  tone = "info",
  href,
  kategori,
  aktivitas,
}: ReportListItemProps) {
  return (
    <Card padding="none" className="flex flex-wrap items-center justify-between gap-4 px-7 py-6">
      <div className="flex-1 basis-[280px]">
        <strong>{kode}</strong>
        {kategori ? <h3 className="my-1 text-xl font-semibold">{kategori}</h3> : null}
        <p className="text-sm leading-[1.6] text-[#555]">
          Dikirim {tanggal}
          {aktivitas ? ` · ${aktivitas}` : ""}
        </p>
      </div>
      <StatusBadge tone={tone}>{status}</StatusBadge>
      <Button href={href} variant="secondary">
        Lihat detail
      </Button>
    </Card>
  );
}
