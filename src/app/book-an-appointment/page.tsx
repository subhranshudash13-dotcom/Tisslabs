import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookAppointmentContent } from "@/components/booking/BookAppointmentContent";

export const metadata: Metadata = {
  title: "Book an Enterprise IT Consultation | TIS Labs",
  description:
    "Dedicated appointment booking page with service selection, meeting purpose, duration, timezone, available slots and booking confirmation.",
};

export default function BookAnAppointmentPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F6F9FC]">
      <Navbar />
      <main className="flex-1">
        <BookAppointmentContent />
      </main>
      <Footer />
    </div>
  );
}
