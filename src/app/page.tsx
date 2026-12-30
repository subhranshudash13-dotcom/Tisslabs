import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { PartnersAndClients } from "@/components/sections/PartnersAndClients";
import { CredibilitySection } from "@/components/sections/CredibilitySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { DeliveryModelSection } from "@/components/sections/DeliveryModelSection";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { SuccessStorySection } from "@/components/sections/SuccessStorySection";
import { ResourcesSection } from "@/components/sections/ResourcesSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

/**
 * TIS Labs Homepage — Exact Final Homepage Sequence:
 * 1. Navigation Menu (HPE-style left-docked enterprise mega menu)
 * 2. Hero Section
 * 3. Technology Partner Logos
 * 4. Floating Client Logo Bar
 * 5. Company Credibility
 * 6. Services (11 categories)
 * 7. Delivery Model (01–05)
 * 8. Connected Infrastructure Ecosystem (interactive hub & 11 domains)
 * 9. Industries
 * 10. Featured Customer Success Story
 * 11. Recent Resources
 * 12. Final CTA
 * 13. Footer
 */
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PartnersAndClients />
        <CredibilitySection />
        <ServicesSection />
        <DeliveryModelSection />
        <EcosystemSection />
        <IndustriesSection />
        <SuccessStorySection />
        <ResourcesSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
