"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/shared/Button";
import { Logo } from "@/components/shared/Logo";

const navLinks = [
  { href: "/layanan", label: "Layanan" },
  { href: "/fitur", label: "Fitur" },
  { href: "/jenis", label: "Jenis aduan" },
];

type NavbarProps = {
  links?: { href: string; label: string }[];
  active?: string;
  right?: ReactNode;
};

export function Navbar({ links = navLinks, active, right }: NavbarProps = {}) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 px-4 ${scrolled ? "py-2" : "py-0"}`}>
      <div
        className={`mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 transition-[background-color,box-shadow,backdrop-filter,border-radius] duration-300 ${
          scrolled
            ? "rounded-2xl  border border-white/50 bg-white/65 shadow-[0_8px_32px_rgba(15,23,42,0.08)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-none"
        }`}
      >
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 text-2xl font-semibold"
        >
          <Logo />
          Perisai
        </Link>

        <div className="flex flex-wrap gap-8">
          {links.map((link) => {
            const isActive = active
              ? active === link.label
              : link.href.startsWith("/") && pathname === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "font-semibold text-[#1565e8]"
                    : "hover:opacity-80"
                }
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {right ?? (
          <div className="flex items-center gap-3">
            <Link
              href="/masuk"
              className="inline-flex min-h-12 items-center px-6 font-medium hover:opacity-80"
            >
              Masuk
            </Link>
            <Button href="/cek-status" variant="secondary">
              Cek status
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
