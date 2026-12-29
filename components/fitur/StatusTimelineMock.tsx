import { Card } from "@/components/shared/Card";

const steps = [
  { label: "Laporan diterima", done: true },
  { label: "Sedang diperiksa", done: true },
  { label: "Pendampingan", done: false },
  { label: "Selesai", done: false },
];

export function StatusTimelineMock() {
  return (
    <Card className="flex flex-col gap-3 text-[15px]">
      <strong>PRS-0142</strong>
      {steps.map((step) => (
        <div key={step.label} className="flex items-center gap-3">
          <span
            className={`h-4 w-4 rounded-full ${step.done ? "bg-[#1565e8]" : "bg-[#d5d8df]"}`}
          />
          {step.label}
        </div>
      ))}
    </Card>
  );
}
