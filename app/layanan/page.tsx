import type { Metadata } from "next";
import { CtaSection } from "@/components/landing/CtaSection";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { FaqSection } from "@/components/layanan/FaqSection";
import { FlowSection } from "@/components/layanan/FlowSection";
import { LayananHero } from "@/components/layanan/LayananHero";
import { ServicesSection } from "@/components/layanan/ServicesSection";
import { SmoothScroll } from "@/components/shared/SmoothScroll";

export const metadata: Metadata = {
  title: "Perisai — layanan",
  description:
    "Pilihan layanan Perisai: konseling psikologis, pengaduan kekerasan, pendampingan hukum, dan layanan pendukung lainnya.",
};


export default function LayananPage() {
  return (
    <div className="overflow-x-clip bg-[#fafafa]">
      <SmoothScroll />
      <Navbar  active="Layanan" />
      <main>
        <LayananHero />
        <ServicesSection />
        <FlowSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
