import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AutomationObservabilityContent } from "@/components/services/AutomationObservabilityContent";

export const metadata: Metadata = {
  title: "Automation & Observability | TIS Labs",
  description:
    "Automate repetitive processes, implement Infrastructure as Code, and gain complete observability with metrics, logs and traces from TIS Labs.",
};

export default function AutomationObservabilityPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <AutomationObservabilityContent />
      </main>
      <Footer />
    </div>
  );
}
