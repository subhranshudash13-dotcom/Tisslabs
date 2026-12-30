"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

/**
 * Picture-perfect TIS Labs Hero Section matching the exact uploaded reference composition:
 * - Full-bleed clean white & diagonal brand-blue stripe background artwork (/images/hero-bg.jpg)
 * - No graph or floating card on the right — clean breathing room over the artwork
 * - Subtle pill eyebrow, bold #0A2540 two-line headline, royal-blue supporting copy block
 * - Solid dark navy pill primary CTA + clean underlined secondary arrow link
 */
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative mt-16 w-full overflow-hidden bg-white min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex items-center"
    >
      {/* Exact uploaded Stripe-style diagonal blue background artwork — toned & compact on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-y-0 right-0 w-[75%] sm:w-[62%] lg:w-[48%] overflow-hidden"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          quality={95}
          className="object-cover object-right-top opacity-85"
        />
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white via-white/80 to-transparent" />
      </div>

      {/* Soft bottom fade into pure white so it meets the partner strip seamlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-12 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[680px]"
        >
          {/* Bold Two-Line Primary Headline */}
          <h1 className="text-[42px] sm:text-[54px] lg:text-[62px] font-bold leading-[1.06] tracking-[-0.035em] text-[#0A2540]">
            Enterprise infrastructure
            <br />
            built for what&apos;s next.
          </h1>

          {/* Signature Blue Supporting Statement */}
          <p className="mt-6 text-[22px] sm:text-[26px] lg:text-[29px] font-normal leading-[1.3] tracking-[-0.02em] text-[#0148A6] max-w-[620px]">
            Design, deploy and manage the intelligent IT infrastructure that
            powers tomorrow&apos;s breakthroughs and drives enterprise innovation.
          </p>

          {/* Dual CTAs matching exact reference */}
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0A2540] px-7 py-3.5 text-[14.5px] font-medium text-white hover:bg-[#013163] transition-colors shadow-[0_8px_22px_-8px_rgba(10,37,64,0.45)]"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="#services"
              className="group inline-flex items-center gap-2 pb-1 border-b border-[#0A2540]/70 text-[14.5px] font-medium text-[#0A2540] hover:text-[#0284C7] hover:border-[#0284C7] transition-colors"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
