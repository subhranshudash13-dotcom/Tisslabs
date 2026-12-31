import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TechnologyTelecomContent } from "@/components/industries/TechnologyTelecomContent";

export const metadata: Metadata = {
  title: "Technology, IT & Telecommunications | TIS Labs",
  description:
    "Scalable enterprise IT, private cloud, AI-ready computing, open-source infrastructure, and managed services for technology companies, MSPs, and telecom.",
};

export default function TechnologyItTelecomPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <TechnologyTelecomContent />
      </main>
      <Footer />
    </div>
  );
}
