import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

/**
 * Homepage Final CTA — Full-bleed asymmetric architectural image backdrop.
 * Matches the elevated visual craft of /industries and /services while
 * carrying its own unique collaborative enterprise photograph.
 */
export function FinalCtaSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#040D19] text-white min-h-[450px] flex items-center scroll-mt-16"
    >
      <Image
        src="/images/home-final-cta.jpg"
        alt="Enterprise technology teams collaborating on future infrastructure"
        fill
        sizes="100vw"
        className="object-cover object-center scale-[1.02]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(108deg, rgba(4, 13, 25, 0.94) 0%, rgba(1, 49, 99, 0.78) 54%, rgba(4, 13, 25, 0.88) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-30"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-5">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF]">
                Consult · Create · Commit
              </span>
            </div>

            <h2 className="text-[36px] sm:text-[48px] lg:text-[56px] font-medium leading-[1.05] tracking-[-0.035em] text-white max-w-[14ch]">
              The future is built together.
            </h2>

            <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.6] text-slate-200/90 max-w-xl">
              Whether you are modernizing existing infrastructure, building for
              AI or planning your next technology transformation, the right
              partner makes all the difference.
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end">
            <div className="flex flex-wrap lg:flex-col gap-3 w-full sm:w-auto lg:w-[240px]">
              <Link
                href="/contact-us#contact-form"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-[14.5px] font-medium text-[#040D19] hover:bg-[#E2E8F0] transition-colors shadow-xl"
              >
                <span>Book a Consultation</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
              <Link
                href="/contact-us#contact-form"
                className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/[0.08] backdrop-blur-md px-7 py-3.5 text-[14.5px] font-medium text-white hover:bg-white/18 transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight
                  className="h-4 w-4 opacity-85 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
