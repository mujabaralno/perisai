import type { Metadata } from "next";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { PrivacyContent } from "@/components/privasi/PrivacyContent";
import { PrivacyHero } from "@/components/privasi/PrivacyHero";
import { PrivacySummaryGrid } from "@/components/privasi/PrivacySummaryGrid";
import { SmoothScroll } from "@/components/shared/SmoothScroll";

export const metadata: Metadata = {
  title: "Perisai — kebijakan privasi",
  description:
    "Kebijakan privasi Perisai: data yang dikumpulkan, tujuan penggunaan, siapa yang bisa melihat, penyimpanan, dan hak pelapor.",
};

const privasiLinks = [
  { href: "/layanan", label: "Layanan" },
  { href: "/layanan#alur", label: "Alur" },
  { href: "/jenis", label: "Jenis aduan" },
];

export default function PrivasiPage() {
  return (
    <div className="overflow-x-clip bg-[#fafafa]">
      <SmoothScroll />
      <Navbar links={privasiLinks} active="Kebijakan privasi" />
      <main>
        <PrivacyHero />

        <div className="mx-auto max-w-[1100px] px-6 pt-14">
          <PrivacySummaryGrid />
          <div className="mt-10">
            <PrivacyContent />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
