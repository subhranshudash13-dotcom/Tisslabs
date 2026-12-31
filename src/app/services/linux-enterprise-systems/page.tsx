import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LinuxServiceContent } from "@/components/services/LinuxServiceContent";

export const metadata: Metadata = {
  title: "Linux & Enterprise Systems | TIS Labs",
  description:
    "Enterprise Linux deployment, administration, migration, hardening, tuning, and high-availability services from TIS Labs.",
};

export default function LinuxEnterpriseSystemsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <LinuxServiceContent />
      </main>
      <Footer />
    </div>
  );
}
