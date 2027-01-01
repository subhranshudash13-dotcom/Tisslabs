import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ManagedServicesContent } from "@/components/services/ManagedServicesContent";

export const metadata: Metadata = {
  title: "Managed Services, Support & Enablement | TIS Labs",
  description:
    "24×7 infrastructure monitoring, managed IT services, technical support, enablement and dedicated resources from TIS Labs.",
};

export default function ManagedServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <ManagedServicesContent />
      </main>
      <Footer />
    </div>
  );
}
