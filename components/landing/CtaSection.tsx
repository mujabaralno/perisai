import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { IconBubble } from "@/components/shared/IconBubble";
import { Logo } from "@/components/shared/Logo";
import { StickyNote } from "@/components/shared/StickyNote";
import { ChatIcon, LockIcon } from "@/components/shared/icons";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-[1100px] px-6">
      <div className="bg-dots relative flex min-h-[440px] flex-col items-center justify-center gap-6 overflow-hidden rounded-[32px] border border-[#e8e8ec] px-6 py-12 text-center">
        <Card padding="none" className="p-[18px]">
          <Logo size={72} />
        </Card>

        <h2 className="m-0 text-center text-[clamp(32px,4vw,48px)] font-medium leading-[1.15]">
          Ada yang ingin kamu sampaikan?
          <br />
          <span className="text-[#5d6673]">Kami siap mendengarkan.</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-3">
          <Button href="#" size="lg" className="min-h-14 px-8">
            Buat laporan
          </Button>
          <Button href="#" variant="secondary" size="lg">
            Cek status laporan
          </Button>
        </div>

        <StickyNote className="absolute left-8 top-8 hidden w-[130px] rotate-[-7deg] px-3.5 py-5 text-[22px] min-[1000px]:block">
          Cerita sedikit dulu juga boleh.
        </StickyNote>

        <Card className="absolute bottom-8 right-7 hidden w-[180px] rotate-[4deg] text-left text-sm min-[1000px]:block">
          <strong>Satgas</strong>
          <p className="mt-1.5 text-[#555]">Kamu aman di sini. Mulai dari mana saja.</p>
        </Card>

        <IconBubble className="absolute bottom-12 left-[72px] hidden rotate-[10deg] min-[1000px]:flex">
          <ChatIcon className="h-[34px] w-[34px] text-[#1565e8]" />
        </IconBubble>

        <IconBubble className="absolute right-16 top-12 hidden rotate-[-11deg] min-[1000px]:flex">
          <LockIcon className="h-[34px] w-[34px] text-[#1565e8]" />
        </IconBubble>
      </div>
    </section>
  );
}
