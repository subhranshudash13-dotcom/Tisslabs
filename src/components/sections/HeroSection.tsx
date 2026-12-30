"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ShieldCheck,
} from "lucide-react";

/**
 * Stripe-inspired Hero Section following TIS Labs Brand Guidelines:
 * - Pure White (#FFFFFF) architectural canvas with 1280px hairline framing
 * - Signature diagonal mesh gradient wave (Deep Navy -> Ocean Teal -> Midnight Indigo -> Action Blue -> Electric Cyan)
 * - Crisp left editorial typography (#0A2540 Ink Slate + #475569 Muted Slate)
 * - Layered floating white/navy product UI preview cards on the right (pointed 0px corners)
 */
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative mt-16 overflow-hidden bg-white"
    >
      {/* Signature Stripe Diagonal Mesh Gradient Canvas (Brand Colors Only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-full lg:w-[60%] h-[580px] lg:h-[760px]"
        style={{
          background: `
            radial-gradient(ellipse 60% 55% at 78% 22%, rgba(0, 212, 255, 0.55) 0%, transparent 62%),
            radial-gradient(ellipse 58% 60% at 32% 45%, rgba(2, 132, 199, 0.65) 0%, transparent 60%),
            radial-gradient(ellipse 65% 65% at 80% 80%, rgba(49, 51, 124, 0.85) 0%, transparent 65%),
            linear-gradient(128deg, #013163 0%, #00527A 38%, #1B1C5E 76%, #0284C7 100%)
          `,
          clipPath: "polygon(18% 0, 100% 0, 100% 86%, 0 100%)",
        }}
      />
      {/* Subtle architectural grid overlay inside the gradient wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-full lg:w-[60%] h-[580px] lg:h-[760px] tis-grid-overlay opacity-55"
        style={{
          clipPath: "polygon(18% 0, 100% 0, 100% 86%, 0 100%)",
        }}
      />

      <div className="relative mx-auto max-w-[1280px] border-x border-[#E2E8F0]/70 px-6 md:px-10 pt-20 pb-24 md:pt-24 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Stripe Editorial Typography on Clean White */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 bg-white/85 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-5 -mx-5 lg:p-0 lg:mx-0"
          >
            <div className="inline-flex items-center gap-2 border border-[#E2E8F0] bg-[#F6F9FC] px-3 py-1">
              <span className="h-1.5 w-1.5 bg-[#0284C7]" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#013163]">
                TIS Labs · Simplify The Complex
              </span>
            </div>

            <h1 className="text-[40px] sm:text-[50px] lg:text-[56px] font-bold leading-[1.06] tracking-[-0.035em] text-[#0A2540]">
              Intelligent IT infrastructure for tomorrow&apos;s{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(120deg, #013163 0%, #0284C7 55%, #31337C 100%)",
                }}
              >
                breakthroughs
              </span>
            </h1>

            <p className="text-[17px] md:text-[18px] leading-[1.6] text-[#475569] max-w-[520px]">
              Design, deploy and manage the intelligent IT infrastructure that
              powers tomorrow&apos;s breakthroughs and drives enterprise
              innovation.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-6 py-3 text-[14.5px] font-medium text-white hover:bg-[#013163] transition-colors shadow-[0_8px_24px_-8px_rgba(10,37,64,0.45)]"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="#services"
                className="group inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-6 py-3 text-[14.5px] font-medium text-[#013163] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-[11.5px] font-mono uppercase tracking-[0.06em] text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
                135+ Engineers
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
                24×7 Managed NOC
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
                99.99% SLA
              </span>
            </div>
          </motion.div>

          {/* Right Column: Stripe-Style Layered Floating Product UI Cards (0px sharp corners) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative lg:pl-6"
          >
            {/* Primary Crisp White Card */}
            <div className="relative z-10 bg-white border border-[#E2E8F0] shadow-[0_28px_64px_-16px_rgba(10,37,64,0.3)] p-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[#0284C7]" strokeWidth={1.75} />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#0A2540]">
                    HPC &amp; AI Infrastructure Fabric
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase text-[#059669] bg-[#059669]/10 px-2 py-0.5">
                  <span className="h-1.5 w-1.5 bg-[#059669]" />
                  Operational
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 py-5 border-b border-[#E2E8F0]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#64748B]">
                    Nodes
                  </p>
                  <p className="text-[26px] font-bold tracking-[-0.03em] text-[#013163] mt-0.5">
                    1,300
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#64748B]">
                    Capacity
                  </p>
                  <p className="text-[26px] font-bold tracking-[-0.03em] text-[#0284C7] mt-0.5">
                    11 PF
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#64748B]">
                    Experience
                  </p>
                  <p className="text-[26px] font-bold tracking-[-0.03em] text-[#1B1C5E] mt-0.5">
                    16+
                  </p>
                </div>
              </div>

              {/* Crisp Mini Throughput Visualization */}
              <div className="pt-5">
                <div className="flex items-center justify-between text-[11px] mb-3">
                  <span className="font-medium text-[#0A2540] flex items-center gap-1.5">
                    <Activity className="h-3.5 w-3.5 text-[#0284C7]" />
                    Compute &amp; Workload Utilization
                  </span>
                  <span className="font-mono text-[#00527A] font-semibold">
                    94.2% optimal
                  </span>
                </div>
                <div className="flex items-end gap-1.5 h-[76px]">
                  {[42, 58, 49, 64, 71, 63, 78, 86, 80, 92, 88, 96, 90, 94].map(
                    (h, i) => (
                      <div
                        key={i}
                        className="flex-1"
                        style={{
                          height: `${h}%`,
                          background:
                            i >= 10
                              ? "linear-gradient(180deg, #00D4FF 0%, #0284C7 100%)"
                              : "linear-gradient(180deg, #0284C7 0%, #013163 100%)",
                        }}
                      />
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Overlapping Secondary Dark Navy Verification Card */}
            <div className="relative z-20 mt-4 sm:mt-0 sm:-mt-5 sm:ml-10 bg-[#0A2540] text-white border border-white/15 shadow-[0_22px_48px_-14px_rgba(1,49,99,0.5)] px-5 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#0284C7]/25 border border-[#00D4FF]/40 text-[#00D4FF]">
                  <ShieldCheck className="h-4.5 w-4.5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-white">
                    Zero-Trust &amp; VAPT Verified
                  </p>
                  <p className="text-[11px] font-mono text-slate-300">
                    24×7 Proactive NOC · Managed SLA
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] font-bold text-[#00D4FF] shrink-0">
                99.99%
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
