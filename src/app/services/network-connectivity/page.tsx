import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { NetworkServicesContent } from "@/components/services/NetworkServicesContent";

export const metadata: Metadata = {
  title: "Network & Connectivity Services | TIS Labs",
  description:
    "Build the enterprise network foundation behind your infrastructure with data center networking, high-speed interconnects, spine-leaf architecture and optimization from TIS Labs.",
};

export default function NetworkConnectivityPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <NetworkServicesContent />
      </main>
      <Footer />
    </div>
  );
}
