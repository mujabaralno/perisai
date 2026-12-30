import type { ReactNode } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { LogoutButton } from "@/components/mahasiswa/LogoutButton";
import { QuickExitButton } from "@/components/mahasiswa/QuickExitButton";
import { AppFooter } from "@/components/shared/AppFooter";

const mahasiswaLinks = [
  { href: "/dashboard", label: "Beranda" },
  { href: "#riwayat", label: "Laporan saya" },
  { href: "#edukasi", label: "Edukasi" },
  { href: "#profil", label: "Profil" },
];

export default function MahasiswaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa]">
      <Navbar
        links={mahasiswaLinks}
        active="Beranda"
        right={
          <div className="flex items-center gap-3">
            <LogoutButton />
          </div>
        }
      />
      <div className="flex-1">{children}</div>
      <AppFooter />
    </div>
  );
}
