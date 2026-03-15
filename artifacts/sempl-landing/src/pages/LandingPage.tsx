import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { OnboardingSection } from "@/components/landing/OnboardingSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { UseCasesSection } from "@/components/landing/UseCasesSection";
import { SecuritySection } from "@/components/landing/SecuritySection";
import { StorySection } from "@/components/landing/StorySection";
import { CtaSection } from "@/components/landing/CtaSection";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        <HeroSection />
        <OnboardingSection />
        <HowItWorksSection />
        <FeaturesSection />
        <UseCasesSection />
        <SecuritySection />
        <StorySection />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
