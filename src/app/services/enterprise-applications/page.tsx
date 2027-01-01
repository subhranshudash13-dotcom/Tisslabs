import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EnterpriseApplicationsContent } from "@/components/services/EnterpriseApplicationsContent";

export const metadata: Metadata = {
  title: "Enterprise Applications & Integration | TIS Labs",
  description:
    "Connect enterprise systems, modernize application environments, and build reliable middleware, API, and integration infrastructure with TIS Labs.",
};

export default function EnterpriseApplicationsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <EnterpriseApplicationsContent />
      </main>
      <Footer />
    </div>
  );
}
