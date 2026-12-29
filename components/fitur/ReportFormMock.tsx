import { Card } from "@/components/shared/Card";

export function ReportFormMock() {
  return (
    <Card className="flex flex-col gap-3 text-[15px]">
      <strong>Laporan baru</strong>
      <div className="rounded-[10px] bg-[#f4f5f8] p-3.5">Tempat kejadian</div>
      <div className="min-h-16 rounded-[10px] bg-[#f4f5f8] p-3.5">Ceritakan yang terjadi</div>
      <div className="font-semibold text-[#0b4a9e]">Nama disembunyikan</div>
    </Card>
  );
}
