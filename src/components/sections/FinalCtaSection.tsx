import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden tis-cta-mesh text-white py-20 md:py-28 scroll-mt-16"
    >
      <div className="absolute inset-0 tis-grid-overlay opacity-60 pointer-events-none" />

      <div className="relative mx-auto max-w-4xl px-6 md:px-8 text-center space-y-7">
        <p className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#00D4FF]">
          Get Started With TIS Labs
        </p>
        <h2 className="text-[36px] sm:text-[44px] md:text-[50px] font-bold leading-[1.1] tracking-[-0.025em] text-white">
          The future is built together.
        </h2>
        <p className="text-[17px] md:text-[19px] leading-[1.6] text-slate-200/90 max-w-2xl mx-auto">
          Whether you are modernizing existing infrastructure, building for AI
          or planning your next technology transformation, the right partner
          makes all the difference.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-[#0A2540] shadow-lg hover:bg-[#F6F9FC] transition-colors"
          >
            <span>Book an Appointment</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/8 backdrop-blur-sm px-7 py-3.5 text-[15px] font-medium text-white hover:bg-white/16 transition-colors"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4 opacity-80 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
