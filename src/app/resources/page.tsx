import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ResourcesCenterContent } from "@/components/resources/ResourcesCenterContent";

export const metadata: Metadata = {
  title: "Resource Centre — TIS Labs",
  description:
    "Browse TIS Labs articles, case studies and practical engineering guides across HPC, AI infrastructure, Linux, cloud platforms, cybersecurity and managed services.",
};

export default function ResourcesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mt-16 min-h-[70vh] bg-[#061527]" aria-busy="true" />
          }
        >
          <ResourcesCenterContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
