import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { IndustriesPageContent } from "@/components/industries/IndustriesPageContent";

export const metadata: Metadata = {
  title: "Industries — TIS Labs",
  description:
    "Technology infrastructure built for the demands of your industry across Government, BFSI, Manufacturing, Research & Education, Healthcare, Telecom, Energy, Data Centers, Aerospace & Defence, and Automotive.",
};

export default function IndustriesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <IndustriesPageContent />
      </main>
      <Footer />
    </div>
  );
}
