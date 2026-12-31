import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AerospaceContent } from "@/components/industries/AerospaceContent";

export const metadata: Metadata = {
  title: "Aerospace & Defence | TIS Labs",
  description:
    "Secure, high-performance computing infrastructure for aerospace engineering, defence research, simulations, and mission-critical operations.",
};

export default function AerospaceDefencePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <AerospaceContent />
      </main>
      <Footer />
    </div>
  );
}
