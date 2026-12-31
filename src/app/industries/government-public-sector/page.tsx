import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GovernmentContent } from "@/components/industries/GovernmentContent";

export const metadata: Metadata = {
  title: "Government & Public Sector | TIS Labs",
  description:
    "Secure, scalable and future-ready IT infrastructure for government institutions, public sector undertakings, and research bodies.",
};

export default function GovernmentPublicSectorPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <GovernmentContent />
      </main>
      <Footer />
    </div>
  );
}
