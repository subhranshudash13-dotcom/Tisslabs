"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CREDIBILITY_STATS } from "@/data/homepage";
import { CredibilityParticleCanvas } from "@/components/sections/CredibilityParticleCanvas";
import { cn } from "@/lib/utils";

/**
 * Company Credibility section — centered editorial layout with clean
 * 4-column hairline stats bar (ready for custom visual/animation next).
 */
export function CredibilitySection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="credibility"
      className="relative bg-white border-b border-[#E2E8F0] overflow-hidden"
    >
      {/* Full-width upper band: animation floats freely across the entire canvas */}
      <div className="relative overflow-hidden min-h-[480px] sm:min-h-[515px] lg:min-h-[540px] flex items-center">
        <CredibilityParticleCanvas activeIndex={activeIdx} />

        {/* Soft white veil strictly behind left editorial text so waves stay vivid everywhere else */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 56% 80% at 22% 50%, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.72) 55%, rgba(255,255,255,0) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-14 sm:py-16 md:py-[72px]">
          <div className="max-w-[560px] text-left">
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="text-[13px] font-semibold tracking-[0.04em] text-[#013163]">
                Company Credibility
              </span>
            </div>

            <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Engineering the infrastructure behind meaningful progress.
            </h2>

            <div className="mt-4 space-y-2.5 text-[15.5px] sm:text-[16px] leading-[1.58] text-[#475569]">
              <p>
                For more than a decade, TIS Labs has helped organizations solve
                complex infrastructure challenges through deep engineering
                expertise, proven technology and dependable service delivery.
              </p>
              <p className="text-[#334155]">
                From high-performance computing and artificial intelligence to
                cloud platforms, cybersecurity and managed infrastructure, we
                build environments that perform when it matters most.
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 text-[15px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] hover:shadow-[0_10px_22px_-8px_rgba(1,49,99,0.55)] transition-all"
              >
                <span>Discover TIS Labs</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Hairline Stats Bar */}
      <div className="border-t border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4">
          {CREDIBILITY_STATS.map((stat, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={stat.value}
                type="button"
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                className="relative group px-6 py-8 sm:py-9 text-center cursor-pointer transition-colors hover:bg-[#F6F9FC]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
              >
                {isActive && (
                  <motion.span
                    layoutId="credibility-active-line"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
                  />
                )}

                <p
                  className={cn(
                    "text-[34px] sm:text-[42px] font-medium tracking-[-0.03em] leading-none transition-colors duration-250",
                    isActive
                      ? "text-[#0A2540]"
                      : "text-[#475569]/55 group-hover:text-[#013163]/85"
                  )}
                >
                  {stat.value}
                </p>
                <p
                  className={cn(
                    "mt-3 mx-auto max-w-[210px] text-[13.5px] sm:text-[14px] leading-snug transition-colors duration-250",
                    isActive
                      ? "text-[#0A2540]/85"
                      : "text-[#475569]/60 group-hover:text-[#475569]"
                  )}
                >
                  {stat.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
