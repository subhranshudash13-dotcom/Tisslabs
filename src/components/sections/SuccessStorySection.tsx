import Link from "next/link";
import { ArrowRight, Cpu, Gauge, ShieldCheck } from "lucide-react";

export function SuccessStorySection() {
  return (
    <section
      id="success-story"
      className="bg-[#F6F9FC] border-y border-[#E2E8F0] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl tis-cta-mesh border border-white/10 p-8 md:p-12 lg:p-14 text-white shadow-[0_24px_60px_-16px_rgba(1,49,99,0.38)]">
          <div className="absolute inset-0 tis-grid-overlay opacity-50 pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/35 bg-white/8 px-3.5 py-1">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#00D4FF]">
                  Featured Project — High Performance Computing
                </span>
              </div>

              <h2 className="text-[30px] md:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
                When complex challenges demand extraordinary computing.
              </h2>

              <p className="text-[16px] md:text-[17px] leading-[1.65] text-slate-200/90">
                Discover how large-scale computing infrastructure can enable
                demanding research, engineering and mission-critical workloads.
              </p>

              <p className="text-[15px] leading-[1.65] text-slate-300/90">
                TIS Labs has publicly reported delivering a large-scale HPC
                infrastructure project for an Indian government defence
                organization.
              </p>

              <div className="pt-3">
                <Link
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#0A2540] hover:bg-[#F6F9FC] transition-colors"
                >
                  <span>Explore the Success Story</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-white/15 bg-[#0A2540]/70 backdrop-blur-md p-6">
                <div className="flex items-center gap-2.5 text-[#00D4FF] mb-2">
                  <Cpu className="h-4 w-4" strokeWidth={1.75} />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em]">
                    Compute Scale
                  </span>
                </div>
                <p className="text-[44px] font-bold leading-none tracking-[-0.03em] text-white">
                  1,300
                </p>
                <p className="mt-2 text-sm text-slate-300">HPC nodes</p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#0A2540]/70 backdrop-blur-md p-6">
                <div className="flex items-center gap-2.5 text-[#00D4FF] mb-2">
                  <Gauge className="h-4 w-4" strokeWidth={1.75} />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em]">
                    Peak Performance
                  </span>
                </div>
                <p className="text-[44px] font-bold leading-none tracking-[-0.03em] text-white">
                  11 PF
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  11 petaflops of reported computing capacity
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-[#059669]/35 bg-[#059669]/15 px-4 py-3 text-xs text-emerald-200 font-medium">
                <ShieldCheck className="h-4 w-4 text-[#059669] shrink-0" />
                <span>
                  Mission-critical Indian government defence organization
                  deployment
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
