import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EnergyUtilitiesContent } from "@/components/industries/EnergyUtilitiesContent";

export const metadata: Metadata = {
  title: "Energy & Utilities | TIS Labs",
  description:
    "Resilient HPC, AI, enterprise storage, and private cloud infrastructure for energy producers, utility providers, and renewable energy research.",
};

export default function EnergyUtilitiesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <EnergyUtilitiesContent />
      </main>
      <Footer />
    </div>
  );
}
