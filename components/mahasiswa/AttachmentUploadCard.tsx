import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";

type AttachmentUploadCardProps = {
  kode: string;
};

export function AttachmentUploadCard({ kode }: AttachmentUploadCardProps) {
  return (
    <Card padding="none" className="flex flex-col gap-3.5 p-7">
      <h3 className="text-xl font-semibold">Bukti pendukung (opsional)</h3>
      <p className="leading-[1.6] text-[#555]">Hanya kamu dan pengelola yang bisa membukanya.</p>
      <div className="rounded-[14px] border-2 border-dashed border-[#c9c6d8] p-7 text-center">
        <Button type="button" variant="secondary">
          Unggah bukti untuk {kode}
        </Button>
      </div>
    </Card>
  );
}
