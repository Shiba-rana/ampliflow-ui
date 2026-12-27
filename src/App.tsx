import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { TrustSection } from './components/sections/TrustSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { ProductShowcaseSection } from './components/sections/ProductShowcaseSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { AnalyticsSection } from './components/sections/AnalyticsSection';
import { AiAutomationSection } from './components/sections/AiAutomationSection';
import { SecuritySection } from './components/sections/SecuritySection';
import { TransparencySection } from './components/sections/TransparencySection';
import { PricingSection } from './components/sections/PricingSection';
import { FaqSection } from './components/sections/FaqSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#2F37D9] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <TrustSection />
        <FeaturesSection />
        <ProductShowcaseSection />
        <HowItWorksSection />
        <AnalyticsSection />
        <AiAutomationSection />
        <SecuritySection />
        <TransparencySection />
        <PricingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}
