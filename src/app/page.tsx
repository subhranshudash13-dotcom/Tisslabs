import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { HeroWaveCanvas } from "@/components/sections/HeroWaveCanvas";
import { PartnersAndClients } from "@/components/sections/PartnersAndClients";
import { CredibilitySection } from "@/components/sections/CredibilitySection";

/**
 * Below-the-fold sections are code-split via next/dynamic so the initial
 * client bundle stays lean while preserving SSR HTML and anchor targets.
 */
const ServicesSection = dynamic(
  () =>
    import("@/components/sections/ServicesSection").then(
      (mod) => mod.ServicesSection
    ),
  {
    loading: () => (
      <section
        id="services"
        aria-busy="true"
        className="min-h-[640px] bg-[#F6F9FC] border-b border-[#E2E8F0]"
      />
    ),
  }
);

const DeliveryModelSection = dynamic(
  () =>
    import("@/components/sections/DeliveryModelSection").then(
      (mod) => mod.DeliveryModelSection
    ),
  {
    loading: () => (
      <section
        id="delivery-model"
        aria-busy="true"
        className="min-h-[520px] bg-white border-b border-[#E2E8F0]"
      />
    ),
  }
);

const EcosystemSection = dynamic(
  () =>
    import("@/components/sections/EcosystemSection").then(
      (mod) => mod.EcosystemSection
    ),
  {
    loading: () => (
      <section
        id="ecosystem"
        aria-busy="true"
        className="min-h-[640px] bg-[#061527] border-b border-white/10"
      />
    ),
  }
);

const IndustriesSection = dynamic(
  () =>
    import("@/components/sections/IndustriesSection").then(
      (mod) => mod.IndustriesSection
    ),
  {
    loading: () => (
      <section
        id="industries"
        aria-busy="true"
        className="min-h-[640px] bg-white border-b border-[#E2E8F0]"
      />
    ),
  }
);

const SuccessStorySection = dynamic(
  () =>
    import("@/components/sections/SuccessStorySection").then(
      (mod) => mod.SuccessStorySection
    ),
  {
    loading: () => (
      <section
        id="success-story"
        aria-busy="true"
        className="min-h-[560px] bg-[#040D19] border-y border-white/10"
      />
    ),
  }
);

const ResourcesSection = dynamic(
  () =>
    import("@/components/sections/ResourcesSection").then(
      (mod) => mod.ResourcesSection
    ),
  {
    loading: () => (
      <section
        id="resources"
        aria-busy="true"
        className="min-h-[480px] bg-white border-b border-[#E2E8F0]"
      />
    ),
  }
);

const FinalCtaSection = dynamic(
  () =>
    import("@/components/sections/FinalCtaSection").then(
      (mod) => mod.FinalCtaSection
    ),
  {
    loading: () => (
      <section
        id="contact"
        aria-busy="true"
        className="min-h-[360px] bg-[#0A2540]"
      />
    ),
  }
);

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
        {/* Unified first-fold canvas: Stripe silk plume sweeps continuously behind Hero, Our Partners & Trusted By */}
        <div className="relative mt-16 overflow-hidden bg-white">
          <HeroWaveCanvas />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.9) 46%, rgba(255,255,255,0.22) 70%, rgba(255,255,255,0) 85%)",
            }}
          />
          <div className="relative z-10">
            <HeroSection />
            <PartnersAndClients />
          </div>
        </div>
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
