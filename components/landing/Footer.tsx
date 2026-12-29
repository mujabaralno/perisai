import Link from "next/link";
import { IconBubble } from "@/components/shared/IconBubble";
import { Logo } from "@/components/shared/Logo";
import {
  BellIcon,
  BulbIcon,
  CalendarIcon,
  ChatIcon,
  CheckIcon,
  ChevronsIcon,
  ClockIcon,
  FlagIcon,
  HeartIcon,
  LockIcon,
} from "@/components/shared/icons";

const linkGroups = [
  [
    { href: "#", label: "Tentang kami" },
    { href: "#", label: "Kontak Satgas" },
    { href: "#", label: "Panduan melapor" },
    { href: "#", label: "Tanya jawab" },
  ],
  [
    { href: "#", label: "Buat laporan" },
    { href: "#", label: "Cek status" },
    { href: "#jenis", label: "Jenis aduan" },
  ],
];

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="flex min-h-11 items-center gap-3 hover:opacity-80">
      <span aria-hidden="true" className="text-[#8a8d94]">
        →
      </span>
      {label}
    </a>
  );
}

const iconBase = "absolute";

export function Footer() {
  return (
    <footer className="bg-dots-sm mx-4 mb-4 mt-[72px] rounded-[32px] border border-[#e8e8ec] px-[clamp(24px,5vw,72px)] pb-6 pt-14">
      <div className="flex flex-wrap justify-between gap-10">
        <div>
          <Link href="/" className="flex items-center gap-2.5 text-[22px] font-semibold">
            <Logo />
            Perisai
          </Link>
          <div className="mt-6 text-[clamp(28px,3.2vw,44px)] font-medium leading-[1.2]">
            Ruang aman untuk bicara,
            <br />
            kampus yang saling menjaga
          </div>
        </div>

        <div className="flex flex-wrap gap-16 text-base">
          {linkGroups.map((group, index) => (
            <div key={index}>
              {group.map((link) => (
                <FooterLink key={link.label} href={link.href} label={link.label} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-6 hidden h-[300px] min-[1000px]:block" aria-hidden="true">
        <IconBubble className={`${iconBase} left-0 top-[130px] rotate-[-9deg]`}>
          <ChatIcon className="h-[34px] w-[34px] text-[#1565e8]" />
        </IconBubble>
        <IconBubble tone="blue" className={`${iconBase} left-[11%] top-[215px] rotate-[14deg]`}>
          <CheckIcon className="h-[34px] w-[34px] text-white" />
        </IconBubble>
        <IconBubble className={`${iconBase} left-[17%] top-[55px] rotate-[-18deg]`}>
          <LockIcon className="h-[34px] w-[34px] text-[#1565e8]" />
        </IconBubble>
        <IconBubble tone="dark" className={`${iconBase} left-[31%] top-[180px] rotate-[9deg]`}>
          <ClockIcon className="h-[34px] w-[34px] text-white" />
        </IconBubble>
        <IconBubble className={`${iconBase} left-[44%] top-[70px]`}>
          <FlagIcon className="h-[34px] w-[34px] text-[#1565e8]" />
        </IconBubble>
        <IconBubble className={`${iconBase} left-[54%] top-[220px] rotate-[-11deg]`}>
          <HeartIcon className="h-[34px] w-[34px] text-[#d6336c]" />
        </IconBubble>
        <IconBubble className={`${iconBase} left-[65%] top-[50px] rotate-[-7deg]`}>
          <CalendarIcon className="h-[34px] w-[34px] text-[#1565e8]" />
        </IconBubble>
        <IconBubble className={`${iconBase} left-[74%] top-[175px] rotate-[10deg]`}>
          <BellIcon className="h-[34px] w-[34px] text-[#1565e8]" />
        </IconBubble>
        <IconBubble className={`${iconBase} left-[85%] top-[65px] rotate-[14deg]`}>
          <BulbIcon className="h-[34px] w-[34px] text-[#e8890c]" />
        </IconBubble>
        <IconBubble className={`${iconBase} right-0 top-[190px]`}>
          <ChevronsIcon className="h-[34px] w-[34px] text-[#1565e8]" />
        </IconBubble>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-[#dfe0e5] pt-4 text-sm text-[#555]">
        <span>© 2026 Perisai, Satgas PPKPT [NAMA KAMPUS]</span>
        <span>Kontak Satgas: [NOMOR SATGAS]. Darurat: 112</span>
        <span className="flex gap-6">
          <Link href="/privasi" className="hover:opacity-80">
            Kebijakan privasi
          </Link>
          <a href="#" className="hover:opacity-80">
            Syarat layanan
          </a>
        </span>
      </div>
    </footer>
  );
}
