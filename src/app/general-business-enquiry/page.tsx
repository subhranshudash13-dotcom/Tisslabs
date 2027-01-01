import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GeneralEnquiryContent } from "@/components/enquiry/GeneralEnquiryContent";

export const metadata: Metadata = {
  title: "Submit an Enterprise IT Enquiry | TIS Labs",
  description:
    "Detailed business enquiry form capturing organization, role, service interests, requirements, geography and project timeline.",
};

export default function GeneralBusinessEnquiryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F6F9FC]">
      <Navbar />
      <main className="flex-1">
        <GeneralEnquiryContent />
      </main>
      <Footer />
    </div>
  );
}
