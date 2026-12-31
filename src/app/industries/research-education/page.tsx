import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ResearchEducationContent } from "@/components/industries/ResearchEducationContent";

export const metadata: Metadata = {
  title: "Research & Education | TIS Labs",
  description:
    "Scalable HPC, AI, storage, and open-source infrastructure empowering universities, research laboratories, and academic institutions.",
};

export default function ResearchEducationPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <ResearchEducationContent />
      </main>
      <Footer />
    </div>
  );
}
