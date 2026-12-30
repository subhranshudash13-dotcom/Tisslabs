import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CareersContent } from "@/components/careers/CareersContent";

export const metadata: Metadata = {
  title: "Careers at TIS Labs | Build the Technology Behind Tomorrow",
  description:
    "Work on meaningful infrastructure, solve complex technology challenges and grow alongside TIS Labs across India, United Arab Emirates and Singapore.",
};

export default function CareersPage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#0A2540]">
      <Navbar />
      <main className="flex-1">
        <CareersContent />
      </main>
      <Footer />
    </div>
  );
}
