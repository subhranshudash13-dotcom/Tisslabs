import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden tis-cta-mesh text-white py-14 md:py-24 scroll-mt-16"
    >
      <div className="absolute inset-0 tis-grid-overlay opacity-60 pointer-events-none" />

      <div className="relative mx-auto max-w-4xl px-6 md:px-8 text-center space-y-7">
        <p className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#00D4FF]">
          Consult · Create · Commit
        </p>
        <h2 className="text-[34px] md:text-[40px] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
          The future is built together.
        </h2>
        <p className="text-[18px] leading-[1.6] text-slate-200/90 max-w-2xl mx-auto">
          Whether you are modernizing existing infrastructure, building for AI
          or planning your next technology transformation, the right partner
          makes all the difference.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <Link
            href="/contact-us#contact-form"
            className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3.5 text-[15px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
          >
            <span>Book a Consultation</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
          <Link
            href="/contact-us#contact-form"
            className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/8 backdrop-blur-sm px-7 py-3.5 text-[15px] font-medium text-white hover:bg-white/16 transition-colors"
          >
            <span>Contact Us</span>
            <ArrowRight
              className="h-4 w-4 opacity-80 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
