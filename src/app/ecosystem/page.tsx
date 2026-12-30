import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EcosystemPageContent } from "@/components/ecosystem/EcosystemPageContent";

export const metadata: Metadata = {
  title: "Our Technology & Business Ecosystem | TIS Labs",
  description:
    "Explore TIS Labs' formal technology partners, open-source and enterprise technology stacks, and clients across government, PSU, BFSI, corporate, and international sectors.",
};

export default function EcosystemPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <EcosystemPageContent />
      </main>
      <Footer />
    </div>
  );
}
