import { SiteHeader } from "@/components/landing/SiteHeader";
import { HeroSection } from "@/components/landing/HeroSection";
import { ReadingsSection } from "@/components/landing/ReadingsSection";
import { StatsStrip } from "@/components/landing/StatsStrip";
import { CosmicToolsSection } from "@/components/landing/CosmicToolsSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { SmarterSection } from "@/components/landing/SmarterSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { CtaSection } from "@/components/landing/CtaSection";
import { SiteFooter } from "@/components/landing/SiteFooter";
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="pt-16 lg:pt-[72px]">
        <HeroSection />
        <ReadingsSection />
        <StatsStrip />
        <CosmicToolsSection />
        <HowItWorksSection />
        <SmarterSection />
        <FaqSection />
        <PricingSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}