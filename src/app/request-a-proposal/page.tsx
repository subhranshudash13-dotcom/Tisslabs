import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RequestProposalContent } from "@/components/proposal/RequestProposalContent";

export const metadata: Metadata = {
  title: "Request an IT Infrastructure Proposal | TIS Labs",
  description:
    "Structured form for implementation, migration, infrastructure design, security or managed services proposals; capture scope, timeline and requirements.",
};

export default function RequestAProposalPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F6F9FC]">
      <Navbar />
      <main className="flex-1">
        <RequestProposalContent />
      </main>
      <Footer />
    </div>
  );
}
