import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HpcClusterCanvas } from "@/components/sections/HpcClusterCanvas";
import { LazyMount } from "@/components/ui/lazy-section";

const HPC_SPECS = [
  {
    index: "01",
    label: "Sector",
    value: "Indian government defence organization",
  },
  {
    index: "02",
    label: "Workload Profile",
    value: "Demanding research, engineering & mission-critical compute",
  },
  {
    index: "03",
    label: "Architecture",
    value: "Large-scale cluster, high-speed fabric & parallel storage",
  },
  {
    index: "04",
    label: "Delivery",
    value: "Engineered, deployed & supported by TIS Labs",
  },
] as const;

/**
 * Flagship Featured Customer Success Story — HPC Showcase.
 * Designed in a restrained Vercel × Stripe architectural register:
 * full-bleed dark canvas, live interactive node-matrix visualization,
 * hairline-divided monumental tabular figures, zero decorative icons.
 */
export function SuccessStorySection() {
  return (
    <section
      id="success-story"
      className="relative overflow-hidden bg-[#040D19] text-white border-y border-white/10"
    >
      {/* Live interactive HPC micro-node matrix background (lazy-mounted near viewport) */}
      <LazyMount className="absolute inset-0 pointer-events-none">
        <HpcClusterCanvas />
      </LazyMount>

      {/* Subtle directional gradient so left editorial text stays ultra-legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 80% at 18% 48%, rgba(4, 13, 25, 0.92) 0%, rgba(4, 13, 25, 0.55) 55%, rgba(4, 13, 25, 0.1) 100%), radial-gradient(ellipse 46% 52% at 86% 24%, rgba(2, 132, 199, 0.2) 0%, transparent 65%)",
        }}
      />

      {/* Main Architectural Frame */}
      <div className="relative z-10 mx-auto max-w-7xl border-x border-white/[0.08]">
        {/* Upper Editorial + Monumental Metrics Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-7 px-6 sm:px-10 lg:px-14 py-16 sm:py-20 lg:py-24 lg:border-r border-white/[0.08] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-7 bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF]">
                  Featured Project — High Performance Computing
                </span>
              </div>

              <h2 className="text-[34px] sm:text-[44px] lg:text-[52px] font-medium leading-[1.05] tracking-[-0.035em] text-white max-w-[16ch]">
                When complex challenges demand extraordinary computing.
              </h2>

              <p className="mt-7 text-[15px] sm:text-[16px] leading-[1.6] text-slate-300/95 max-w-[540px]">
                Discover how large-scale computing infrastructure can enable
                demanding research, engineering and mission-critical workloads.
              </p>

              <p className="mt-4 text-[15px] leading-[1.65] text-slate-400 max-w-[520px]">
                TIS Labs has publicly reported delivering a large-scale HPC
                infrastructure project for an Indian government defence
                organization.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/contact-us#contact-form"
                className="group inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-[14px] font-medium text-[#040D19] hover:bg-[#E2E8F0] transition-colors"
              >
                <span>Explore the Success Story</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>

              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate-400">
                Publicly Reported Deployment
              </span>
            </div>
          </div>

          {/* Right Column: Monumental Hairline-Divided Tabular Figures */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 divide-y sm:divide-y-0 sm:divide-x lg:divide-x-0 lg:divide-y divide-white/[0.08] border-t lg:border-t-0 border-white/[0.08] bg-[#061527]/45 backdrop-blur-[2px]">
            {/* Metric 01: 1,300 Nodes */}
            <div className="px-6 sm:px-10 lg:px-12 py-12 lg:py-14 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF]">
                  Compute Scale
                </span>
                <span className="font-mono text-[10px] text-slate-500">
                  NODES
                </span>
              </div>

              <div className="mt-8">
                <p
                  className="text-[64px] sm:text-[74px] lg:text-[84px] font-medium leading-[0.94] tracking-[-0.045em] tabular-nums bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, #FFFFFF 28%, #93C5FD 100%)",
                  }}
                >
                  1,300
                </p>
                <p className="mt-4 text-[14.5px] text-slate-300/90">
                  HPC nodes in a reported deployment
                </p>
              </div>
            </div>

            {/* Metric 02: 11 PF */}
            <div className="px-6 sm:px-10 lg:px-12 py-12 lg:py-14 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF]">
                  Peak Performance
                </span>
                <span className="font-mono text-[10px] text-slate-500">
                  FLOPS
                </span>
              </div>

              <div className="mt-8">
                <p
                  className="text-[64px] sm:text-[74px] lg:text-[84px] font-medium leading-[0.94] tracking-[-0.045em] tabular-nums bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, #FFFFFF 20%, #00D4FF 100%)",
                  }}
                >
                  11 PF
                </p>
                <p className="mt-4 text-[14.5px] text-slate-300/90">
                  11 petaflops of reported computing capacity
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Vercel-Style 4-Column Architectural Spec Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] bg-[#030A14]/75">
          {HPC_SPECS.map((spec) => (
            <div
              key={spec.index}
              className="px-6 sm:px-8 lg:px-9 py-7 hover:bg-white/[0.025] transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="font-mono text-[10px] text-[#00D4FF]/80">
                  {spec.index}
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                  {spec.label}
                </span>
              </div>
              <p className="text-[13.5px] leading-[1.5] text-slate-200/90">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
