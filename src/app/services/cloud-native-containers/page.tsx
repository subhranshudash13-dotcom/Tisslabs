import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CloudNativeContent } from "@/components/services/CloudNativeContent";

export const metadata: Metadata = {
  title: "Cloud-Native & Container Platforms | TIS Labs",
  description:
    "Enable faster application deployment, consistent infrastructure and greater operational flexibility with enterprise container platforms, Kubernetes and cloud-native technologies from TIS Labs.",
};

export default function CloudNativePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <CloudNativeContent />
      </main>
      <Footer />
    </div>
  );
}
