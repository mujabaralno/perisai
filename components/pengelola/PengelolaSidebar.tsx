"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutButton } from "@/components/mahasiswa/LogoutButton";
import { Logo } from "@/components/shared/Logo";

type PengelolaSidebarProps = {
  menungguCount: number;
  laporanBaruCount: number;
};

type MenuItem = {
  href: string;
  label: string;
  badge?: { text: string; tone: "warning" | "info" };
};

const badgeTones: Record<"warning" | "info", string> = {
  warning: "bg-[#fff0bd] text-[#6b4a00]",
  info: "bg-[#eee9ff] text-[#4a2aae]",
};

function isActive(pathname: string, href: string) {
  if (href === "/pengelola") return pathname === "/pengelola";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function buildMenu({
  menungguCount,
  laporanBaruCount,
}: PengelolaSidebarProps): MenuItem[] {
  return [
    { href: "/pengelola", label: "Ringkasan" },
    {
      href: "/pengelola/verifikasi",
      label: "Verifikasi akun",
      badge:
        menungguCount > 0
          ? { text: String(menungguCount), tone: "warning" }
          : undefined,
    },
    {
      href: "/pengelola/laporan",
      label: "Laporan",
      badge:
        laporanBaruCount > 0
          ? { text: `${laporanBaruCount} baru`, tone: "info" }
          : undefined,
    },
    { href: "/pengelola/konten", label: "Konten" },
    { href: "/pengelola/audit", label: "Log audit" },
  ];
}

function navLinkClass(active: boolean) {
  return `flex min-h-11 items-center justify-between gap-3 rounded-[10px] px-3.5 text-[15px] transition ${
    active
      ? "bg-[#eee9ff] font-semibold text-[#4a2aae]"
      : "text-[#0d0f14] hover:bg-[#f5f5f7]"
  }`;
}

function MenuLinks({ menu }: { menu: MenuItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Menu Pengelola" className="flex flex-col gap-1.5">
      {menu.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isActive(pathname, item.href) ? "page" : undefined}
          className={navLinkClass(isActive(pathname, item.href))}
        >
          <span>{item.label}</span>
          {item.badge && (
            <span
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold ${badgeTones[item.badge.tone]}`}
            >
              {item.badge.text}
            </span>
          )}
        </Link>
      ))}
    </nav>
  );
}

export function PengelolaSidebar(props: PengelolaSidebarProps) {
  const menu = buildMenu(props);

  return (
    <aside className="sticky top-0 hidden h-screen w-62.5 shrink-0 flex-col gap-1.5 justify-between overflow-y-auto border-r border-[#e8e8ec] bg-white px-4 py-6 lg:flex">
      <div>
        <Link
          href="/pengelola"
          className="flex items-center gap-2.5 px-2 pb-5 text-[22px] font-semibold"
        >
          <Logo size={44} />
          <span>Perisai</span>
        </Link>

        <p className="px-2 pb-4 space-y-6 text-[13px] font-semibold text-[#4a2aae]">
          Pengelola (admin)
        </p>

        <MenuLinks menu={menu} />
      </div>

      <div className="mt-8">
        <LogoutButton label="Keluar" className="w-full" />
      </div>
    </aside>
  );
}

export function PengelolaMobileNav(props: PengelolaSidebarProps) {
  const menu = buildMenu(props);
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-30 flex flex-col gap-2 border-b border-[#e8e8ec] bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/pengelola"
          className="flex items-center gap-2 text-[18px] font-semibold"
        >
          <Logo size={32} />
          <span>Perisai</span>
        </Link>
        <LogoutButton label="Keluar" />
      </div>

      <nav aria-label="Menu Pengelola" className="flex gap-1 overflow-x-auto">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
            className={`flex min-h-10 shrink-0 items-center gap-2 rounded-[10px] px-3 text-sm ${
              isActive(pathname, item.href)
                ? "bg-[#eee9ff] font-semibold text-[#4a2aae]"
                : "text-[#0d0f14]"
            }`}
          >
            {item.label}
            {item.badge && (
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badgeTones[item.badge.tone]}`}
              >
                {item.badge.text}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </div>
  );
}
