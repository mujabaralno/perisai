import { Card } from "@/components/shared/Card";

export function ChatMock() {
  return (
    <Card className="flex flex-col gap-3 text-[15px]">
      <span className="self-start rounded-[14px] bg-[#f0f1f5] px-3.5 py-2.5">
        Boleh saya ajak teman saat sesi?
      </span>
      <span className="self-end rounded-[14px] bg-[#1565e8] px-3.5 py-2.5 text-white">
        Boleh, pilih orang yang membuatmu nyaman.
      </span>
    </Card>
  );
}
