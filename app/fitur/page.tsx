import type { Metadata } from "next";
import { CtaSection } from "@/components/landing/CtaSection";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { DetailFeaturesSection } from "@/components/fitur/DetailFeaturesSection";
import { FeatureShowcaseSection } from "@/components/fitur/FeatureShowcaseSection";
import { FiturHero } from "@/components/fitur/FiturHero";
import { SmoothScroll } from "@/components/shared/SmoothScroll";

export const metadata: Metadata = {
  title: "Perisai — fitur",
  description:
    "Fitur Perisai: lapor tanpa nama, pantau status laporan, dan percakapan tertutup dengan Satgas PPKPT.",
};


export default function FiturPage() {
  return (
    <div className="overflow-x-clip bg-[#fafafa]">
      <SmoothScroll />
      <Navbar active="Fitur" />
      <main>
        <FiturHero />
        <FeatureShowcaseSection />
        <DetailFeaturesSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
