import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ManufacturingContent } from "@/components/industries/ManufacturingContent";

export const metadata: Metadata = {
  title: "Manufacturing | TIS Labs",
  description:
    "Engineering the IT infrastructure behind modern manufacturing — HPC simulations, AI data platforms, private cloud modernisation, and 24x7 managed services.",
};

export default function ManufacturingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <ManufacturingContent />
      </main>
      <Footer />
    </div>
  );
}
