import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const HPC_SPECS = [
  {
    label: "Sector",
    value: "Indian government defence organization",
  },
  {
    label: "Workload Profile",
    value: "Demanding research, engineering & mission-critical compute",
  },
  {
    label: "Architecture",
    value: "Large-scale cluster, high-speed fabric & parallel storage",
  },
  {
    label: "Delivery",
    value: "Engineered, deployed & supported by TIS Labs",
  },
] as const;

/**
 * Featured Customer Success Story — High Performance Computing.
 * Photo-rich, editorial single-fold layout using Plus Jakarta Sans typography
 * and understated inline metrics with three unique HPC photographs.
 */
export function SuccessStorySection() {
  return (
    <section
      id="success-story"
      className="relative overflow-hidden bg-[#061527] text-white border-y border-white/10 py-10 sm:py-12 lg:min-h-[calc(100svh-4rem)] lg:max-h-[680px] flex items-center"
    >
      {/* Subtle full-bleed atmospheric photo wash & brand glow */}
      <Image
        src="/images/success-story/hpc-main.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-[0.14] blur-[2px] scale-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(125deg, rgba(6,21,39,0.96) 0%, rgba(1,49,99,0.84) 55%, rgba(6,21,39,0.96) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] h-[360px] w-[420px] rounded-full bg-[#00D4FF]/14 blur-[110px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
        {/* Main Editorial Split: Copy Left + Asymmetric 3-Photo Mosaic Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Clean Narrative + Understated Inline Metrics */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex items-center gap-2.5 mb-4">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="font-display text-[13px] font-semibold tracking-[0.02em] text-[#00D4FF]">
                Featured Project
              </span>
            </div>

            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
              When complex challenges demand extraordinary computing.
            </h2>

            <p className="mt-4 text-[15px] leading-[1.6] text-slate-200/95">
              Discover how large-scale computing infrastructure can enable
              demanding research, engineering and mission-critical workloads.
            </p>

            <p className="mt-2.5 text-[14.5px] leading-[1.6] text-slate-300/85">
              TIS Labs has publicly reported delivering a large-scale HPC
              infrastructure project for an Indian government defence
              organization.
            </p>

            {/* Understated, compact metric strip (no giant shouting numbers) */}
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 py-3.5 border-y border-white/12">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[20px] font-bold text-white tabular-nums">
                  1,300
                </span>
                <span className="text-[13px] text-slate-300">HPC nodes</span>
              </div>
              <span
                aria-hidden="true"
                className="hidden sm:block h-4 w-px bg-white/20"
              />
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[20px] font-bold text-[#00D4FF] tabular-nums">
                  11 PF
                </span>
                <span className="text-[13px] text-slate-300">
                  computing capacity
                </span>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/resources?tab=case-studies"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/20 shadow-[0_8px_22px_-6px_rgba(2,132,199,0.5)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
              >
                <span>Explore the Success Story</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>

          {/* Right: Full-Height 3-Photo Editorial Collage */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-3.5">
            {/* Primary wide cluster photograph */}
            <div className="group col-span-12 relative aspect-[16/8.6] overflow-hidden rounded-2xl border border-white/15 bg-[#0A2540] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
              <Image
                src="/images/success-story/hpc-main.jpg"
                alt="High-performance computing server racks and systems engineer"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061527]/45 via-transparent to-transparent"
              />
            </div>

            {/* Paired detail photographs */}
            <div className="group col-span-6 relative aspect-[16/9] overflow-hidden rounded-xl border border-white/15 bg-[#0A2540]">
              <Image
                src="/images/success-story/hpc-compute.jpg"
                alt="High-density compute processor and motherboard architecture"
                fill
                sizes="(min-width: 1024px) 28vw, 50vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061527]/40 via-transparent to-transparent"
              />
            </div>

            <div className="group col-span-6 relative aspect-[16/9] overflow-hidden rounded-xl border border-white/15 bg-[#0A2540]">
              <Image
                src="/images/success-story/hpc-fabric.jpg"
                alt="High-speed enterprise network patch panel interconnect"
                fill
                sizes="(min-width: 1024px) 28vw, 50vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061527]/40 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Clean Minimal 4-Column Spec Footer (zero monospace / zero index numbers) */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5 border-t border-white/12">
          {HPC_SPECS.map((spec) => (
            <div key={spec.label} className="space-y-1">
              <p className="font-display text-[12.5px] font-semibold text-[#00D4FF]">
                {spec.label}
              </p>
              <p className="text-[13.5px] leading-[1.45] text-slate-200/90">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
