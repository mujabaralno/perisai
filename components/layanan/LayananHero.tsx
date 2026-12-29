import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { IconBubble } from "@/components/shared/IconBubble";
import { Pill } from "@/components/shared/Pill";
import { StickyNote } from "@/components/shared/StickyNote";
import { ChatIcon, HeartIcon } from "@/components/shared/icons";

export function LayananHero() {
  return (
    <header className="bg-dots relative mx-4 flex min-h-[460px] flex-col items-center justify-center gap-6 rounded-[32px] border border-[#e8e8ec] px-6 py-12 text-center">
      <Pill>Layanan Perisai</Pill>

      <h1 className="m-0 text-[clamp(40px,5.5vw,76px)] font-medium leading-[1.1] tracking-[-0.02em]">
        Pendampingan
        <br />
        <span className="text-[#878a91]">sesuai kebutuhanmu</span>
      </h1>

      <p className="max-w-[520px] text-[19px] leading-[1.6] text-[#555]">
        Pilih bantuan yang kamu perlukan. Tidak harus membuat laporan resmi untuk mulai bercerita.
      </p>

      <Button href="#layanan">Lihat layanan</Button>

      <StickyNote className="absolute left-16 top-[72px] hidden w-[200px] rotate-[-5deg] min-[1000px]:block">
        Pelan-pelan saja. Kamu yang menentukan langkahnya.
      </StickyNote>

      <Card
        id="darurat"
        className="absolute bottom-14 right-16 hidden rotate-[5deg] text-left min-[1000px]:block"
      >
        <p className="text-sm text-[#555]">Keadaan darurat?</p>
        <h3 className="mt-1.5 text-xl font-semibold text-[#c62828]">Hubungi SAPA 129</h3>
      </Card>

      <IconBubble className="absolute right-[140px] top-20 hidden rotate-[10deg] min-[1000px]:flex">
        <ChatIcon className="h-[34px] w-[34px] text-[#1565e8]" />
      </IconBubble>

      <IconBubble className="absolute bottom-14 left-[180px] hidden rotate-[-10deg] min-[1000px]:flex">
        <HeartIcon className="h-[34px] w-[34px] text-[#d6336c]" />
      </IconBubble>
    </header>
  );
}
