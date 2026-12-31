import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EnterpriseStorageContent } from "@/components/services/EnterpriseStorageContent";

export const metadata: Metadata = {
  title: "Enterprise Storage & Business Continuity | TIS Labs",
  description:
    "Build scalable storage infrastructure, parallel file systems, backup, disaster recovery and business continuity environments with TIS Labs.",
};

export default function EnterpriseStoragePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <EnterpriseStorageContent />
      </main>
      <Footer />
    </div>
  );
}
