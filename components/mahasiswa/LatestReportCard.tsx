import { Card } from "@/components/shared/Card";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { ReportTimeline } from "./ReportTimeline";

type LatestReportCardProps = {
  kode: string;
  status: string;
  steps: { label: string; caption: string; active: boolean }[];
};

export function LatestReportCard({ kode, status, steps }: LatestReportCardProps) {
  return (
    <Card padding="none" className="flex flex-col gap-5 p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold">Laporan terbaru: {kode}</h3>
        <StatusBadge tone="info">{status}</StatusBadge>
      </div>

      <ReportTimeline steps={steps} />
    </Card>
  );
}
