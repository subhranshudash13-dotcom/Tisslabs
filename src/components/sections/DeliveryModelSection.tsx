"use client";

import { useState } from "react";
import { DELIVERY_STEPS } from "@/data/homepage";
import { cn } from "@/lib/utils";

export function DeliveryModelSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStep = DELIVERY_STEPS[activeIdx];

  return (
    <section id="delivery-model" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="max-w-3xl space-y-4 mb-14">
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#0284C7]">
            Delivery Model
          </p>
          <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#013163]">
            From the first conversation to long-term performance.
          </h2>
          <p className="text-[17px] leading-[1.6] text-[#475569]">
            Great infrastructure is not built in isolation. It begins with
            understanding your challenges and continues long after deployment.
          </p>
        </div>

        {/* 5-Stage Connected Desktop Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[34px] left-10 right-10 h-[2px] bg-[#E2E8F0]"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[34px] left-10 h-[2px] bg-gradient-to-r from-[#013163] to-[#0284C7] transition-all duration-500"
            style={{
              width: `calc(${(activeIdx / (DELIVERY_STEPS.length - 1)) * 100}% - 40px)`,
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DELIVERY_STEPS.map((item, idx) => {
              const isActive = idx === activeIdx;
              const isCompleted = idx < activeIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "relative text-left rounded-2xl border p-6 transition-all cursor-pointer flex flex-col justify-between",
                    isActive
                      ? "bg-[#F6F9FC] border-[#0284C7] shadow-[0_12px_30px_-12px_rgba(2,132,199,0.22)]"
                      : "bg-white border-[#E2E8F0] hover:border-[#0284C7]/45 hover:bg-[#F6F9FC]/60"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={cn(
                          "relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs font-bold border transition-colors",
                          isActive
                            ? "bg-[#0284C7] border-[#0284C7] text-white"
                            : isCompleted
                              ? "bg-[#013163] border-[#013163] text-white"
                              : "bg-white border-[#E2E8F0] text-[#013163]"
                        )}
                      >
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-[19px] font-semibold text-[#0A2540]">
                      {item.step}. {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#013163] leading-snug">
                      {item.lead}
                    </p>
                    <p className="mt-2.5 text-sm leading-[1.6] text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Callout Strip */}
        <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#F6F9FC] px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start md:items-center gap-4">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full bg-[#013163] text-white shrink-0">
              Phase {activeStep.step}
            </span>
            <p className="text-sm md:text-[15px] text-[#0A2540] font-medium">
              {activeStep.title}:{" "}
              <span className="font-normal text-[#475569]">
                {activeStep.description}
              </span>
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#0284C7] shrink-0">
            Consult · Create · Commit
          </span>
        </div>
      </div>
    </section>
  );
}
