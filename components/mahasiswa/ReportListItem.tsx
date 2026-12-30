import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { StatusBadge } from "@/components/shared/StatusBadge";

type ReportListItemProps = {
  kode: string;
  tanggal: string;
  status: string;
  tone?: "info" | "success" | "warning" | "danger" | "neutral";
  href: string;
};

export function ReportListItem({
  kode,
  tanggal,
  status,
  tone = "info",
  href,
}: ReportListItemProps) {
  return (
    <Card padding="none" className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
      <div>
        <strong>{kode}</strong>
        <p className="text-sm leading-[1.6] text-[#555]">Dikirim {tanggal}</p>
      </div>
      <StatusBadge tone={tone}>{status}</StatusBadge>
      <Button href={href} variant="secondary">
        Lihat detail
      </Button>
    </Card>
  );
}
