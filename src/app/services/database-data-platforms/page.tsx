import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DatabasePlatformsContent } from "@/components/services/DatabasePlatformsContent";

export const metadata: Metadata = {
  title: "Database & Data Platforms | TIS Labs",
  description:
    "Build, manage and modernize enterprise transactional databases, data warehouses, data lakes, AI vector databases and high-availability data platforms with TIS Labs.",
};

export default function DatabaseDataPlatformsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <DatabasePlatformsContent />
      </main>
      <Footer />
    </div>
  );
}
