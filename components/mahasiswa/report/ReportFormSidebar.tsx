import { Card } from "@/components/shared/Card";
import { QuickExitButton } from "@/components/mahasiswa/QuickExitButton";

export function ReportFormSidebar() {
  return (
    <aside className="flex flex-1 basis-[260px] flex-col gap-4">
      <section className="rounded-[18px] border-2 border-[#efc4c1] bg-[#fff6f5] p-5">
        <h3 className="text-xl font-semibold text-[#b3261e]">Sedang tidak aman?</h3>
        <p className="mt-1.5 leading-[1.6] text-[#555]">Hubungi SAPA 129 atau 112.</p>
      </section>

      <Card padding="none" className="p-5">
        <h3 className="text-xl font-semibold">Privasi</h3>
        <p className="mt-1.5 leading-[1.6] text-[#555]">
          Hanya kamu dan pengelola yang tahu identitasmu. Satgas hanya tahu terlapor.
        </p>
      </Card>

      <QuickExitButton />
    </aside>
  );
}
