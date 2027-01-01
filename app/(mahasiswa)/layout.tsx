import type { ReactNode } from "react";
import { MahasiswaNavbar } from "@/components/mahasiswa/MahasiswaNavbar";
import { AppFooter } from "@/components/shared/AppFooter";

export default function MahasiswaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa]">
      <MahasiswaNavbar />
      <div className="flex-1">{children}</div>
      <AppFooter />
    </div>
  );
}
