import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomerSupportContent } from "@/components/support/CustomerSupportContent";

export const metadata: Metadata = {
  title: "Customer Support | TIS Labs",
  description:
    "24×7 NOC monitoring, multi-level technical support, managed infrastructure services and helpdesk access from TIS Labs.",
};

export default function CustomerSupportPage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#0A2540]">
      <Navbar />
      <main className="flex-1">
        <CustomerSupportContent />
      </main>
      <Footer />
    </div>
  );
}
