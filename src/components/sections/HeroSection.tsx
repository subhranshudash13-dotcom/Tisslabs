"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PARTNER_LOGOS = [
  {
    id: "hpe",
    name: "HPE",
    src: "/images/partners/hpe.svg",
    width: 140,
    height: 40,
    className: "h-7 sm:h-8 w-auto",
  },
  {
    id: "dell-emc",
    name: "Dell EMC",
    src: "/images/partners/dell-emc.svg",
    width: 196,
    height: 36,
    className: "h-7 sm:h-8 w-auto",
  },
  {
    id: "lenovo",
    name: "Lenovo",
    src: "/images/partners/lenovo.svg",
    width: 150,
    height: 44,
    className: "h-8 sm:h-9 w-auto",
  },
  {
    id: "red-hat",
    name: "Red Hat",
    src: "/images/partners/redhat.svg",
    width: 156,
    height: 44,
    className: "h-8 sm:h-9 w-auto",
  },
] as const;

/**
 * TIS Labs Hero Section — modeled directly after stripe.com/in:
 * - Lush diagonal folded silk plume on the right sweeping behind the crisp white canvas
 * - Clean, vertically centered editorial headline + CTAs
 * - Solid white horizontal Our Partners band cleanly separating logos from the plume
 */
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-transparent border-b border-[#E2E8F0]/70 min-h-[420px] lg:h-[calc(100svh-9.75rem)] lg:max-h-[600px] flex flex-col justify-between"
    >

      {/* Lower-Centered Editorial Hero Area */}
      <div className="relative z-10 flex-1 flex items-end">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12 pt-10 pb-8 sm:pb-10 lg:pb-11">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[720px]"
          >
            <h1 className="font-display text-[25px] sm:text-[36px] lg:text-[42px] xl:text-[46px] font-semibold leading-[1.14] sm:leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Design, deploy and manage the intelligent IT infrastructure{" "}
              <span className="text-[#475569]/85 font-normal">
                that powers tomorrow&apos;s breakthroughs and drives enterprise
                innovation.
              </span>
            </h1>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <Link
                href="/book-an-appointment"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 sm:py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] hover:shadow-[0_10px_22px_-8px_rgba(1,49,99,0.55)] transition-all"
              >
                <span>Book a Consultation</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>

              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white/95 backdrop-blur-sm px-6 py-3 sm:py-2.5 text-[14px] font-medium text-[#0A2540] hover:border-[#0284C7] hover:text-[#013163] transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Transparent Our Partners Band so the diagonal silk plume sweeps cleanly along the right edge */}
      <div
        id="partners"
        className="relative z-20 w-full bg-white/55 backdrop-blur-[2px] border-t border-[#E2E8F0]/70"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12 py-3.5 sm:py-4">
          <p className="text-center font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[#013163] mb-2.5">
            Our Partners
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 items-center justify-items-center gap-y-4 gap-x-6 sm:gap-x-10">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.id}
                className="flex items-center justify-center transition-transform hover:scale-[1.04]"
              >
                <Image
                  src={partner.src}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  unoptimized={partner.src.endsWith(".svg")}
                  className={`object-contain scale-[0.9] ${partner.className}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
