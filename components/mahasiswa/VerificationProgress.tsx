import { Card } from "@/components/shared/Card";
import { VerificationStep } from "./VerificationStep";

export function VerificationProgress() {
  return (
    <Card className="flex w-full max-w-[760px] flex-row flex-wrap gap-4">
      <VerificationStep state="done" marker="✓" title="Akun dibuat" caption="Selesai" />
      <VerificationStep
        state="current"
        marker="2"
        title="Verifikasi pengelola"
        caption="Sedang menunggu"
      />
      <VerificationStep state="locked" marker="3" title="Bisa melapor" caption="Masih terkunci" />
    </Card>
  );
}
