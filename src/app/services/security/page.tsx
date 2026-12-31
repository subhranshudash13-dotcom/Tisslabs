import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SecurityServiceContent } from "@/components/services/SecurityServiceContent";

export const metadata: Metadata = {
  title: "Security & Compliance Services | TIS Labs",
  description:
    "Enterprise infrastructure security, information security audits, VAPT, hardening, monitoring, and compliance consulting from TIS Labs.",
};

export default function SecurityServicePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <SecurityServiceContent />
      </main>
      <Footer />
    </div>
  );
}
