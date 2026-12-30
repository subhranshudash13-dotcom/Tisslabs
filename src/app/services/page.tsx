import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServicesPageContent } from "@/components/services/ServicesPageContent";

export const metadata: Metadata = {
  title: "Services — TIS Labs",
  description:
    "Explore TIS Labs' 11 enterprise IT infrastructure domains spanning Security, Linux, Virtualization, Cloud-Native, HPC & AI, Storage, Networking, Databases, Automation, Integration, and Managed Services.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <ServicesPageContent />
      </main>
      <Footer />
    </div>
  );
}
