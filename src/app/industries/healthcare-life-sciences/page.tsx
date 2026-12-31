import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HealthcareContent } from "@/components/industries/HealthcareContent";

export const metadata: Metadata = {
  title: "Healthcare & Life Sciences | TIS Labs",
  description:
    "Secure, scalable IT and HPC infrastructure for healthcare providers, genomics, medical imaging, drug discovery, and AI in healthcare.",
};

export default function HealthcareLifeSciencesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <HealthcareContent />
      </main>
      <Footer />
    </div>
  );
}
