import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactUsContent } from "@/components/contact/ContactUsContent";

export const metadata: Metadata = {
  title: "Contact Us | TIS Labs",
  description:
    "Connect with TIS Labs for sales and business enquiries, technology consulting, partnerships, technical support and global office locations.",
};

export default function ContactUsPage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#0A2540]">
      <Navbar />
      <main className="flex-1">
        <ContactUsContent />
      </main>
      <Footer />
    </div>
  );
}
