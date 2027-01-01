"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/landing/Navbar";
import { LogoutButton } from "./LogoutButton";

export function MahasiswaNavbar() {
  const pathname = usePathname();
  const isLaporan = pathname.startsWith("/laporan");

  const links = [
    { href: "/dashboard", label: "Beranda" },
    { href: "/laporan", label: "Laporan saya" },
    { href: "/edukasi", label: "Edukasi" },
    { href: "/edukasi", label: "Profil" },
  ];

  return (
    <Navbar
      links={links}
      active={isLaporan ? "Laporan saya" : "Beranda"}
      right={<LogoutButton />}
    />
  );
}
