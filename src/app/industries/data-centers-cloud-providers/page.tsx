import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DataCentersContent } from "@/components/industries/DataCentersContent";

export const metadata: Metadata = {
  title: "Data Centers & Cloud Providers | TIS Labs",
  description:
    "High-performance compute, storage, private cloud, GPU infrastructure, and managed operations for data centre operators and cloud service providers.",
};

export default function DataCentersCloudProvidersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <DataCentersContent />
      </main>
      <Footer />
    </div>
  );
}
