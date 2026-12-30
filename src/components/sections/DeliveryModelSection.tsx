"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DELIVERY_STEPS } from "@/data/homepage";
import { DeliveryFlowCanvas } from "@/components/sections/DeliveryFlowCanvas";
import { cn } from "@/lib/utils";

const STAGE_IMAGES = [
  {
    src: "/images/delivery/01-understand.jpg",
    alt: "Consultants understanding enterprise infrastructure requirements",
  },
  {
    src: "/images/delivery/02-architect.jpg",
    alt: "Engineers architecting scalable enterprise technology platforms",
  },
  {
    src: "/images/delivery/03-build.jpg",
    alt: "Engineer building and deploying precision infrastructure systems",
  },
  {
    src: "/images/delivery/04-manage.jpg",
    alt: "Infrastructure engineer managing blue-lit data center servers",
  },
  {
    src: "/images/delivery/05-optimize.jpg",
    alt: "Performance analytics dashboard optimizing infrastructure efficiency",
  },
] as const;

/**
 * Compact Stripe-inspired Delivery Model accordion carousel over a live
 * kinetic topographic contour-wave background that reacts to the active stage.
 */
export function DeliveryModelSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = DELIVERY_STEPS.length;
  const activeStep = DELIVERY_STEPS[activeIdx];
  const nextIdx = (activeIdx + 1) % total;
  const nextStep = DELIVERY_STEPS[nextIdx];
  const progressPct = ((activeIdx + 1) / total) * 100;

  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const getFlexStyle = (idx: number) => {
    if (idx === activeIdx) return { flexGrow: 6.2, flexBasis: 0 };
    const dist = Math.abs(idx - activeIdx);
    if (dist === 1) return { flexGrow: 1.45, flexBasis: 0 };
    if (dist === 2) return { flexGrow: 0.78, flexBasis: 0 };
    return { flexGrow: 0.44, flexBasis: 0 };
  };

  return (
    <section
      id="delivery-model"
      className="relative bg-white border-b border-[#E2E8F0] py-9 sm:py-10 md:py-11 overflow-hidden"
    >
      {/* Kinetic Topographic Contour Wave Background */}
      <DeliveryFlowCanvas activeIndex={activeIdx} />

      {/* Subtle white veil strictly behind header & footer text for crisp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.18) 28%, rgba(255,255,255,0.16) 72%, rgba(255,255,255,0.86) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        {/* Compact Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-2.5">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="text-[13px] font-semibold tracking-[0.04em] text-[#013163]">
                Delivery Model
              </span>
            </div>

            <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              From first conversation to sustained performance.
            </h2>
            <p className="mt-2 text-[15px] sm:text-[15.5px] leading-[1.52] text-[#475569]">
              A disciplined five-stage lifecycle engineered for clarity,
              execution speed and long-term operational resilience.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous stage"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white/90 backdrop-blur-sm text-[#013163] hover:border-[#0284C7] hover:bg-white transition-colors cursor-pointer shadow-sm"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next stage"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white/90 backdrop-blur-sm text-[#013163] hover:border-[#0284C7] hover:bg-white transition-colors cursor-pointer shadow-sm"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Desktop Expanding Accordion Strip — clean photography, no numbers */}
        <div className="hidden md:flex gap-2.5 h-[340px] lg:h-[385px] w-full">
          {DELIVERY_STEPS.map((item, idx) => {
            const isActive = idx === activeIdx;
            const img = STAGE_IMAGES[idx];
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={getFlexStyle(idx)}
                aria-label={`${item.step} ${item.title}`}
                aria-pressed={isActive}
                className={cn(
                  "group relative h-full min-w-[28px] overflow-hidden rounded-2xl bg-[#0A2540] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] transition-[flex-grow,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive
                    ? "shadow-[0_20px_48px_-14px_rgba(1,49,99,0.38)] ring-1 ring-[#00D4FF]/25"
                    : "hover:brightness-110"
                )}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={isActive ? "65vw" : "18vw"}
                  className={cn(
                    "object-cover object-center transition-transform duration-700 ease-out",
                    isActive ? "scale-100" : "scale-[1.06] group-hover:scale-[1.02]"
                  )}
                />

                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 transition-opacity duration-500",
                    isActive
                      ? "bg-gradient-to-t from-[#0A2540]/45 via-transparent to-transparent"
                      : "bg-[#0A2540]/32 group-hover:bg-[#0A2540]/14"
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Mobile Featured Card + Pill Stepper */}
        <div className="md:hidden space-y-3">
          <div className="relative h-[250px] w-full overflow-hidden rounded-2xl bg-[#0A2540]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.step}
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.3 }}
                className="relative h-full w-full"
              >
                <Image
                  src={STAGE_IMAGES[activeIdx].src}
                  alt={STAGE_IMAGES[activeIdx].alt}
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {DELIVERY_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "shrink-0 rounded-lg border px-3 py-1.5 font-mono text-[11.5px] font-semibold transition-colors cursor-pointer",
                  idx === activeIdx
                    ? "bg-[#013163] border-[#013163] text-white"
                    : "bg-white/90 border-[#E2E8F0] text-[#475569]"
                )}
              >
                {item.step} {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Modernized Editorial Stage Readout Bar — fixed height prevents any layout shift */}
        <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-5 pt-4 border-t border-[#E2E8F0]/80">
          <div className="flex items-start gap-4 max-w-3xl min-h-[104px] sm:min-h-0 sm:h-[78px] overflow-hidden">
            {/* Crisp Stage Counter + Hairline Progress */}
            <div className="hidden sm:flex flex-col items-start shrink-0 pt-0.5 w-16">
              <span className="font-mono text-[24px] font-semibold leading-none tracking-[-0.03em] text-[#013163]">
                {activeStep.step}
              </span>
              <div className="mt-2 h-[2px] w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#013163] to-[#00D4FF]"
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.step}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[16px] sm:text-[17px] font-semibold tracking-[-0.015em] text-[#0A2540] leading-snug">
                  {activeStep.title}
                  <span className="font-normal text-[#475569]">
                    {" "}
                    — {activeStep.lead}
                  </span>
                </p>
                <p className="mt-1 text-[14.5px] leading-[1.5] text-[#475569]">
                  {activeStep.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="group shrink-0 inline-flex items-center justify-between gap-2.5 sm:min-w-[196px] rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2.5 text-[13.5px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer self-start md:self-center whitespace-nowrap"
          >
            <span>
              Next: {nextStep.step} {nextStep.title}
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
