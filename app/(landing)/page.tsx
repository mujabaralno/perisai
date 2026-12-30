import { CtaSection } from "@/components/landing/CtaSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { Footer } from "@/components/landing/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { ServicesSection } from "@/components/landing/ServicesSection";
import { SmoothScroll } from "@/components/shared/SmoothScroll";

export default function Home() {
  return (
    <div className="overflow-x-clip bg-[#fafafa]">
      <SmoothScroll />
      <main>
        <HeroSection />
        <ServicesSection />
        <FeaturesSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
