import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TechnicalAssessmentContent } from "@/components/assessment/TechnicalAssessmentContent";

export const metadata: Metadata = {
  title: "Request a Technical Assessment | TIS Labs",
  description:
    "Request a structured technical assessment of your enterprise IT, security, Linux, cloud, HPC, storage, or network infrastructure.",
};

export default function RequestTechnicalAssessmentPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F6F9FC]">
      <Navbar />
      <main className="flex-1">
        <TechnicalAssessmentContent />
      </main>
      <Footer />
    </div>
  );
}
