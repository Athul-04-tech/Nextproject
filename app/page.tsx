import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CompatibilitySection } from "@/components/sections/CompatibilitySection";
import { CtaSection } from "@/components/sections/CtaSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { IntroSection } from "@/components/sections/IntroSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { QuoteForm } from "@/components/ui/QuoteForm";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <TrustBar />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <aside className="order-first lg:order-last lg:col-span-5">
            <QuoteForm />
          </aside>
          <div className="space-y-16 lg:col-span-7">
            <IntroSection />
            <FeaturesSection />
            <IndustriesSection />
            <ProcessSection />
            <CompatibilitySection />
            <CtaSection />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
