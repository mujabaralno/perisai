import { IconBubble } from "@/components/shared/IconBubble";
import { Pill } from "@/components/shared/Pill";
import {
  BellIcon,
  ChatIcon,
  CheckIcon,
  LockIcon,
} from "@/components/shared/icons";

export function FiturHero() {
  return (
    <header className="bg-dots relative mx-4 flex min-h-[420px] flex-col items-center justify-center gap-6 rounded-[32px] border border-[#e8e8ec] px-6 py-12 text-center">
      <Pill>Fitur Perisai</Pill>

      <h1 className="m-0 text-[clamp(40px,5.5vw,76px)] font-medium leading-[1.1] tracking-[-0.02em]">
        Dibuat agar kamu
        <br />
        <span className="text-[#878a91]">merasa aman bercerita</span>
      </h1>

      <p className="max-w-[520px] text-[19px] leading-[1.6] text-[#555]">
        Dari menulis laporan sampai memantau tindak lanjutnya.
      </p>

      <IconBubble className="absolute left-[90px] top-20 hidden rotate-[-12deg] min-[1000px]:flex">
        <LockIcon className="h-[34px] w-[34px] text-[#1565e8]" />
      </IconBubble>

      <IconBubble className="absolute bottom-[60px] left-[200px] hidden rotate-[9deg] min-[1000px]:flex">
        <ChatIcon className="h-[34px] w-[34px] text-[#1565e8]" />
      </IconBubble>

      <IconBubble className="absolute right-[100px] top-[70px] hidden rotate-[11deg] min-[1000px]:flex">
        <BellIcon className="h-[34px] w-[34px] text-[#e8890c]" />
      </IconBubble>

      <IconBubble className="absolute bottom-16 right-[210px] hidden rotate-[-8deg] min-[1000px]:flex">
        <CheckIcon className="h-[34px] w-[34px] text-[#1565e8]" />
      </IconBubble>
    </header>
  );
}
