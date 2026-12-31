import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { VirtualizationCloudContent } from "@/components/services/VirtualizationCloudContent";

export const metadata: Metadata = {
  title: "Virtualization & Cloud Infrastructure | TIS Labs",
  description:
    "Server virtualization, private cloud, hybrid cloud architecture, P2V/V2V migration, and infrastructure optimization from TIS Labs.",
};

export default function VirtualizationCloudPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <VirtualizationCloudContent />
      </main>
      <Footer />
    </div>
  );
}
