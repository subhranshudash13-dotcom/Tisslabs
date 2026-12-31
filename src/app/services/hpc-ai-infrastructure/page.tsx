import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HpcAiContent } from "@/components/services/HpcAiContent";

export const metadata: Metadata = {
  title: "High-Performance Computing & AI Infrastructure | TIS Labs",
  description:
    "From scientific research to artificial intelligence, TIS Labs builds high-performance computing clusters, GPU infrastructure, high-speed networking and parallel storage.",
};

export default function HpcAiInfrastructurePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <HpcAiContent />
      </main>
      <Footer />
    </div>
  );
}
