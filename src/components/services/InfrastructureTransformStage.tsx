"use client";

import { ArrowRight } from "lucide-react";

const COMPARISON_ROWS = [
  {
    traditional: "Hardware-dependent workloads",
    virtualized: "Hardware-independent workloads",
  },
  {
    traditional: "Lower resource utilization",
    virtualized: "Improved resource utilization",
  },
  {
    traditional: "Complex physical expansion",
    virtualized: "Flexible capacity expansion",
  },
  {
    traditional: "Manual provisioning",
    virtualized: "Faster provisioning",
  },
  {
    traditional: "Hardware sprawl",
    virtualized: "Consolidated infrastructure",
  },
  {
    traditional: "Limited workload mobility",
    virtualized: "Greater workload mobility",
  },
] as const;

/**
 * Clean, straightforward two-column comparison between
 * Traditional and Virtualized infrastructure.
 */
export function InfrastructureTransformStage() {
  return (
    <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span
              aria-hidden="true"
              className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
            />
            <span className="font-sans text-[12.5px] font-semibold tracking-[0.02em] text-[#0284C7]">
              Infrastructure Transformation
            </span>
          </div>
          <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
            From physical infrastructure to intelligent environments.
          </h2>
          <p className="mt-3 font-sans text-[15.5px] leading-[1.6] text-[#475569]">
            Transform the way your organization deploys, consumes and manages
            computing resources.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_12px_32px_-24px_rgba(10,37,64,0.14)]">
          {/* Column Headers */}
          <div className="grid grid-cols-1 md:grid-cols-2 bg-[#0A2540] text-white">
            <div className="px-6 sm:px-8 py-4 md:border-r md:border-white/12">
              <h3 className="font-display text-[14px] font-semibold text-slate-200">
                Traditional Infrastructure
              </h3>
            </div>
            <div className="px-6 sm:px-8 py-4 border-t border-white/10 md:border-t-0">
              <h3 className="font-display text-[14px] font-semibold text-[#7DD3FC]">
                Virtualized Infrastructure
              </h3>
            </div>
          </div>

          {/* Clean Paired Rows */}
          <div className="divide-y divide-[#E2E8F0]">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.traditional}
                className="grid grid-cols-1 md:grid-cols-2 transition-colors hover:bg-[#F8FBFF]"
              >
                <div className="px-6 sm:px-8 py-4.5 md:border-r md:border-[#E2E8F0] flex items-center">
                  <span className="font-sans text-[15px] text-[#475569]">
                    {row.traditional}
                  </span>
                </div>
                <div className="px-6 sm:px-8 py-4.5 flex items-center gap-3 bg-[#FAFBFD]/60 md:bg-transparent">
                  <ArrowRight
                    className="h-4 w-4 text-[#0284C7] shrink-0"
                    strokeWidth={2}
                  />
                  <span className="font-sans text-[15px] font-medium text-[#0A2540]">
                    {row.virtualized}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
