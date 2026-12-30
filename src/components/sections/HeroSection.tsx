"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HeroWaveCanvas } from "@/components/sections/HeroWaveCanvas";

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
 * TIS Labs Hero Section — Stripe-inspired minimal layout on pure white canvas
 * with horizontal brand-palette flowing silk ribbon animation and partner logos
 * floating directly over the wave.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative mt-16 w-full overflow-hidden bg-white border-b border-[#E2E8F0] min-h-[460px] lg:min-h-[calc(100svh-12.5rem)] lg:max-h-[760px] flex flex-col justify-between"
    >
      {/* Horizontal Stripe-inspired brand-colored flowing silk ribbon animation */}
      <HeroWaveCanvas />

      {/* Soft top-left white veil to guarantee effortless headline contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 22% 28%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.56) 52%, rgba(255,255,255,0) 100%)",
        }}
      />

      {/* Primary Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 pt-10 sm:pt-12 lg:pt-14 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[900px]"
        >
          <h1 className="text-[26.5px] sm:text-[38.5px] lg:text-[46.5px] xl:text-[50.5px] font-medium leading-[1.1] tracking-[-0.03em] text-[#0A2540]">
            Design, deploy and manage the intelligent IT infrastructure{" "}
            <span className="text-[#475569]/80 font-normal">
              that powers tomorrow&apos;s breakthroughs and drives enterprise
              innovation.
            </span>
          </h1>

          {/* CTA Buttons */}
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[13px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] hover:shadow-[0_10px_22px_-8px_rgba(1,49,99,0.55)] transition-all"
            >
              <span>Book a Consultation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>

            <Link
              href="#services"
              className="group inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white/90 backdrop-blur-sm px-6 py-3 text-[13px] font-medium text-[#0A2540] hover:border-[#0284C7] hover:text-[#013163] transition-colors"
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

      {/* Technology Partner Logos floating directly over the wave animation */}
      <div id="partners" className="relative z-20 w-full">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 pt-4 pb-6 sm:pb-7">
          <p className="text-center font-sans text-[12px] font-bold uppercase tracking-[0.08em] text-[#013163] mb-4 drop-shadow-[0_1px_8px_rgba(255,255,255,0.95)]">
            Built on technology you can trust
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 items-center justify-items-center gap-y-6 gap-x-10">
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
                  className={`object-contain drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)] ${partner.className}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
