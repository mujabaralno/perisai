import { IconBubble } from "@/components/shared/IconBubble";
import { Pill } from "@/components/shared/Pill";
import { StickyNote } from "@/components/shared/StickyNote";
import { LockIcon, ChatIcon, FlagIcon } from "@/components/shared/icons";
import { Button } from "@/components/shared/Button";

export function JenisHero() {
  return (
    <header className="bg-dots relative mx-4 flex min-h-[420px] flex-col items-center justify-center gap-6 rounded-[32px] border border-[#e8e8ec] px-6 py-12 text-center">
      <Pill>Jenis aduan</Pill>

      <h1 className="m-0 text-[clamp(40px,5.5vw,76px)] font-medium leading-[1.1] tracking-[-0.02em]">
        Apa pun bentuknya,
        <br />
        <span className="text-[#878a91]">kamu boleh melapor</span>
      </h1>

      <p className="max-w-[560px] text-[19px] leading-[1.6] text-[#555]">
        Kenali enam bentuk kekerasan menurut Permendikbudristek No. 55 Tahun 2024.
      </p>

      <Button href="#jenis">Lihat jenisnya</Button>

      <StickyNote className="absolute left-16 top-[72px] hidden w-[200px] rotate-[-5deg] min-[1000px]:block">
        Tidak perlu yakin dulu soal istilahnya.
      </StickyNote>

      <IconBubble className="absolute right-[110px] top-[76px] hidden rotate-[10deg] min-[1000px]:flex">
        <FlagIcon className="h-[34px] w-[34px] text-[#1565e8]" />
      </IconBubble>

      <IconBubble className="absolute bottom-[60px] right-[200px] hidden rotate-[-9deg] min-[1000px]:flex">
        <ChatIcon className="h-[34px] w-[34px] text-[#1565e8]" />
      </IconBubble>

      <IconBubble className="absolute bottom-14 left-[200px] hidden rotate-[12deg] min-[1000px]:flex">
        <LockIcon className="h-[34px] w-[34px] text-[#1565e8]" />
      </IconBubble>
    </header>
  );
}
