import type { Metadata } from "next";
import { CtaSection } from "@/components/landing/CtaSection";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { JenisHero } from "@/components/jenis/JenisHero";
import { JenisListSection } from "@/components/jenis/JenisListSection";
import { SmoothScroll } from "@/components/shared/SmoothScroll";

export const metadata: Metadata = {
  title: "Perisai — jenis aduan",
  description:
    "Enam bentuk kekerasan menurut Permendikbudristek No. 55 Tahun 2024: fisik, psikis, perundungan, seksual, diskriminasi, dan kebijakan yang mengandung kekerasan.",
};


export default function JenisPage() {
  return (
    <div className="overflow-x-clip bg-[#fafafa]">
      <SmoothScroll />
      <Navbar  active="Jenis aduan" />
      <main>
        <JenisHero />
        <JenisListSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
