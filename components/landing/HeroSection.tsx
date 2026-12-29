import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { IconBubble } from "@/components/shared/IconBubble";
import { Logo } from "@/components/shared/Logo";
import { StickyNote } from "@/components/shared/StickyNote";
import { LockIcon } from "@/components/shared/icons";

export function HeroSection() {
  return (
    <header className="bg-dots relative mx-4 flex min-h-[660px] flex-col items-center justify-center gap-7 rounded-[32px] border border-[#e8e8ec] px-6 py-12 text-center">
      <Card padding="none" className="p-[22px]">
        <Logo size={96} />
      </Card>

      <h1 className="m-0 text-[clamp(40px,6vw,84px)] font-medium leading-[1.08] tracking-[-0.02em]">
        Berani bicara,
        <br />
        <span className="text-[#878a91]">kami dampingi sampai tuntas</span>
      </h1>

      <p className="max-w-[560px] text-[19px] leading-[1.6] text-[#555]">
        Aduan kekerasan dan pelanggaran di kampus. Bisa tanpa nama, bisa dipantau kapan saja.
      </p>

      <Button href="#" size="lg" className="min-h-[58px] px-9">
        Buat laporan
      </Button>

      {/* Dekorasi mengambang */}
      <StickyNote className="absolute left-14 top-14 hidden w-[210px] rotate-[5deg] min-[1000px]:block">
        Kamu tidak sendirian. Ceritakan sebisamu, tidak harus lengkap.
      </StickyNote>

      <IconBubble className="absolute left-[190px] top-[228px] hidden rotate-[-6deg] min-[1000px]:flex">
        <LockIcon className="h-10 w-10 text-[#1565e8]" />
      </IconBubble>

      <Card className="absolute right-12 top-13 hidden w-[230px] rotate-[7deg] text-left min-[1000px]:block">
        <h3 className="text-xl font-semibold">Jadwal pendampingan</h3>
        <p className="mt-2.5 text-sm text-[#555]">Konseling dengan psikolog</p>
        <p className="mt-2 inline-block rounded-lg bg-[#e3f2ff] px-2.5 py-1 text-[13px] text-[#0b4a9e]">
          Senin, 13.00–14.00
        </p>
      </Card>

      <Card className="absolute bottom-9 left-12 hidden w-[280px] rotate-[-3deg] text-left min-[1000px]:block">
        <h3 className="text-xl font-semibold">Status laporan</h3>
        <p className="my-2.5 text-sm text-[#555]">PRS-0142 sedang diperiksa</p>
        <div className="h-1.5 rounded-[9px] bg-[#e6e8ee]">
          <div className="h-1.5 w-[55%] rounded-[9px] bg-[#1565e8]" />
        </div>
      </Card>

      <Card
        id="darurat"
        className="absolute bottom-11 right-14 hidden rotate-[4deg] text-left min-[1000px]:block"
      >
        <p className="text-sm text-[#555]">Keadaan darurat?</p>
        <h3 className="mt-1.5 text-xl font-semibold text-[#c62828]">Hubungi SAPA 129</h3>
      </Card>
    </header>
  );
}
