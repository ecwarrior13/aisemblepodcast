import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/layout/hero-section";
import { JourneySection } from "@/components/layout/journey-section";
import { FormulaSection } from "@/components/layout/formula-section";
import { PodcastSection } from "@/components/layout/podcast-section";
import { FeaturesSection } from "@/components/layout/features-section";
import { PricingSection } from "@/components/layout/pricing-section";
import { CtaSection } from "@/components/layout/cta-section";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <HeroSection />
      <JourneySection />
      <FormulaSection />
      <PodcastSection />
      <FeaturesSection />
      <PricingSection />
      <CtaSection />
      <Footer />
    </div>
  );
}
