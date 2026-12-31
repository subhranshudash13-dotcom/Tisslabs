import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AutomotiveContent } from "@/components/industries/AutomotiveContent";

export const metadata: Metadata = {
  title: "Automotive & Engineering | TIS Labs",
  description:
    "High-performance computing, GPU acceleration, parallel storage, and workload management for automotive OEMs, EV makers, and engineering R&D.",
};

export default function AutomotiveEngineeringPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <AutomotiveContent />
      </main>
      <Footer />
    </div>
  );
}
