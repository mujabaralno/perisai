import { Card } from "@/components/shared/Card";
import { IconBubble } from "@/components/shared/IconBubble";
import { Logo } from "@/components/shared/Logo";
import { StickyNote } from "@/components/shared/StickyNote";
import { ChatIcon, LockIcon } from "@/components/shared/icons";

type AuthArtPanelProps = {
  title: string;
  note: string;
};

export function AuthArtPanel({ title, note }: AuthArtPanelProps) {
  return (
    <aside className="bg-dots relative m-4 hidden min-h-[520px] flex-1 basis-[480px] flex-col items-center justify-center gap-6 rounded-[32px] border border-[#e8e8ec] px-8 py-12 text-center min-[1000px]:flex">
      <Card padding="none" className="p-5">
        <Logo size={200} />
      </Card>

      <h2 className="m-0 text-center text-[clamp(32px,4vw,48px)] font-medium leading-[1.15]">
        {title}
      </h2>

      <StickyNote className="w-[240px] rotate-[-3deg] px-5 py-5 text-[23px] shadow-[0_12px_20px_rgba(0,0,0,0.09)]">
        {note}
      </StickyNote>

      <IconBubble className="absolute left-12 top-16 rotate-[-10deg]">
        <LockIcon className="h-[34px] w-[34px] text-[#1565e8]" />
      </IconBubble>

      <IconBubble className="absolute bottom-16 right-12 rotate-[10deg]">
        <ChatIcon className="h-[34px] w-[34px] text-[#1565e8]" />
      </IconBubble>
    </aside>
  );
}
