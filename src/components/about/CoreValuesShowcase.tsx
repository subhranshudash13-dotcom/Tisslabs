"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  GitBranch,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CoreValueItem {
  id: string;
  number: number;
  title: string;
  description: string;
  icon: typeof Compass;
  /** Desktop resting position & gentle tilt inside the 3x2 floating deck */
  slotClass: string;
  restRotate: number;
}

const CORE_VALUES: readonly CoreValueItem[] = [
  {
    id: "excellence",
    number: 1,
    title: "Engineering Excellence",
    description:
      "High technical standards across every solution we design, implement and manage.",
    icon: Compass,
    slotClass: "lg:col-start-1 lg:row-start-1",
    restRotate: -3.2,
  },
  {
    id: "customer",
    number: 2,
    title: "Customer First",
    description:
      "Our clients' objectives and long-term success sit at the center of everything we do.",
    icon: Users,
    slotClass: "lg:col-start-2 lg:row-start-1 lg:-mt-3",
    restRotate: 2.1,
  },
  {
    id: "innovation",
    number: 3,
    title: "Innovation",
    description:
      "Continuously adopting emerging technologies that deliver measurable business value.",
    icon: Sparkles,
    slotClass: "lg:col-start-3 lg:row-start-1 lg:mt-1",
    restRotate: -1.8,
  },
  {
    id: "integrity",
    number: 4,
    title: "Integrity",
    description:
      "Relationships built on honesty, transparency and clear accountability.",
    icon: ShieldCheck,
    slotClass: "lg:col-start-1 lg:row-start-2 lg:mt-1",
    restRotate: 2.4,
  },
  {
    id: "collaboration",
    number: 5,
    title: "Collaboration",
    description:
      "Working closely with clients, partners and engineering teams toward shared outcomes.",
    icon: GitBranch,
    slotClass: "lg:col-start-2 lg:row-start-2 lg:-mt-2",
    restRotate: -1.6,
  },
  {
    id: "improvement",
    number: 6,
    title: "Continuous Improvement",
    description:
      "Constantly advancing our skills, processes and capabilities to deliver better results.",
    icon: TrendingUp,
    slotClass: "lg:col-start-3 lg:row-start-2 lg:mt-2",
    restRotate: 2.6,
  },
] as const;

const AUTO_CYCLE_MS = 4000;

export function CoreValuesShowcase() {
  const [activeIdx, setActiveIdx] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CORE_VALUES.length);
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  return (
    <section
      className="relative overflow-hidden bg-[#F7FAFD] border-b border-[#E2E8F0] py-14 sm:py-16 lg:py-[72px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle architectural radial glow behind the floating deck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 h-[420px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(2,132,199,0.10)_0%,rgba(0,212,255,0.05)_42%,transparent_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#EFF8FF] px-3.5 py-1.5 mb-4">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#0284C7]"
            />
            <span className="font-sans text-[12.5px] font-semibold text-[#0284C7]">
              Our Core Values
            </span>
          </div>

          <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540] text-balance">
            Principles that guide every architecture we deliver.
          </h2>
        </div>

        {/* 3x2 Interactive Floating Deck — Click any card to spotlight it */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {CORE_VALUES.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeIdx;
            const numLabel = String(item.number).padStart(2, "0");

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                aria-pressed={isActive}
                initial={false}
                animate={
                  prefersReducedMotion
                    ? { scale: isActive ? 1.03 : 1, opacity: isActive ? 1 : 0.85 }
                    : {
                        rotate: isActive ? 0 : item.restRotate,
                        scale: isActive ? 1.07 : 0.96,
                        y: isActive ? -6 : 0,
                        opacity: isActive ? 1 : 0.78,
                      }
                }
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : isActive
                      ? { scale: 1.08, y: -8 }
                      : { rotate: 0, scale: 1.01, opacity: 0.98 }
                }
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 24,
                  mass: 0.8,
                }}
                className={cn(
                  "group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl bg-white p-6 text-left cursor-pointer transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]",
                  item.slotClass,
                  isActive
                    ? "z-30 border border-[#0284C7]/60 shadow-[0_28px_60px_-20px_rgba(1,49,99,0.22),0_0_0_4px_rgba(2,132,199,0.08)]"
                    : "z-10 border border-[#E2E8F0] shadow-[0_14px_34px_-22px_rgba(10,37,64,0.16)] hover:border-[#94A3B8]/60 hover:shadow-[0_20px_44px_-20px_rgba(1,49,99,0.18)]"
                )}
              >
                {/* Crisp top hairline accent (active card only, no Mac dots) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-[3px] transition-opacity duration-300",
                    isActive
                      ? "opacity-100 bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
                      : "opacity-0 group-hover:opacity-60 bg-[#CBD5E1]"
                  )}
                />

                {/* Card Body: icon squircle + title/desc + large watermark number */}
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300",
                      isActive
                        ? "bg-gradient-to-br from-[#013163] to-[#0284C7] text-white shadow-[0_8px_18px_-8px_rgba(2,132,199,0.65)]"
                        : "bg-[#EFF6FF] text-[#0284C7] group-hover:bg-[#DBEAFE]"
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>

                  <div className="min-w-0 flex-1 pr-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-[17.5px] sm:text-[18.5px] font-semibold leading-snug tracking-[-0.015em] text-[#0A2540]">
                        {item.title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "font-display text-[26px] font-bold leading-none tracking-[-0.04em] select-none transition-colors duration-300 -mt-0.5",
                          isActive
                            ? "text-[#0284C7]/22"
                            : "text-[#0A2540]/8 group-hover:text-[#0284C7]/16"
                        )}
                      >
                        {numLabel}
                      </span>
                    </div>

                    <p className="mt-2 font-sans text-[13.5px] leading-[1.58] text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* 6-segment progress indicator strip along card bottom */}
                <div
                  aria-hidden="true"
                  className="mt-5 grid grid-cols-6 gap-1.5"
                >
                  {CORE_VALUES.map((seg, segIdx) => {
                    const isFilled = segIdx === idx;
                    return (
                      <span
                        key={seg.id}
                        className={cn(
                          "relative h-[4px] overflow-hidden rounded-full transition-colors duration-300",
                          isFilled
                            ? isActive
                              ? "bg-[#BAE6FD]"
                              : "bg-[#0284C7]/55"
                            : "bg-[#E2E8F0]/80"
                        )}
                      >
                        {isFilled && isActive && (
                          <motion.span
                            key={`progress-${activeIdx}-${isPaused ? "p" : "r"}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={
                              isPaused || prefersReducedMotion
                                ? { duration: 0.2 }
                                : { duration: AUTO_CYCLE_MS / 1000, ease: "linear" }
                            }
                            className="block h-full w-full origin-left bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
                          />
                        )}
                      </span>
                    );
                  })}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Understated dot navigation below the deck */}
        <div className="mt-9 flex items-center justify-center gap-2">
          {CORE_VALUES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Highlight ${item.title}`}
                aria-pressed={isActive}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                  isActive
                    ? "w-7 bg-[#0284C7]"
                    : "w-1.5 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                )}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
