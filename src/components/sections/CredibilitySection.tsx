import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CREDIBILITY_STATS } from "@/data/homepage";

const STAT_GRADIENTS = [
  "linear-gradient(135deg, rgba(1,49,99,0.08) 0%, rgba(0,212,255,0.14) 100%)",
  "linear-gradient(135deg, rgba(0,82,122,0.08) 0%, rgba(2,132,199,0.16) 100%)",
  "linear-gradient(135deg, rgba(27,28,94,0.08) 0%, rgba(49,51,124,0.16) 100%)",
  "linear-gradient(135deg, rgba(5,150,105,0.08) 0%, rgba(0,212,255,0.12) 100%)",
];

export function CredibilitySection() {
  return (
    <section id="credibility" className="bg-white border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1280px] border-x border-[#E2E8F0]/70 px-6 md:px-10 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0284C7]">
              Company Credibility
            </p>
            <h2 className="text-[30px] md:text-[38px] font-medium leading-[1.18] tracking-[-0.025em] text-[#0A2540]">
              Engineering the infrastructure behind meaningful progress.
            </h2>
            <p className="text-[16.5px] leading-[1.65] text-[#475569]">
              For more than a decade, TIS Labs has helped organizations solve
              complex infrastructure challenges through deep engineering
              expertise, proven technology and dependable service delivery.
            </p>
            <p className="text-[15.5px] leading-[1.65] text-[#334155]">
              From high-performance computing and artificial intelligence to
              cloud platforms, cybersecurity and managed infrastructure, we
              build environments that perform when it matters most.
            </p>

            <div className="pt-2">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-6 py-3 text-sm font-medium text-white hover:bg-[#013163] transition-colors"
              >
                <span>Discover TIS Labs</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right 2x2 Stripe-Inspired Brand-Wash Metric Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CREDIBILITY_STATS.map((stat, idx) => (
              <div
                key={stat.value}
                className="rounded-2xl border border-[#E2E8F0] p-7 flex flex-col justify-between min-h-[164px] hover:shadow-[0_14px_34px_-12px_rgba(10,37,64,0.12)] transition-shadow"
                style={{ background: STAT_GRADIENTS[idx] }}
              >
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#00527A]">
                  0{idx + 1} · Verified
                </span>
                <div className="mt-4">
                  <p className="text-[42px] font-bold tracking-[-0.03em] text-[#013163] leading-none">
                    {stat.value}
                  </p>
                  <p className="mt-2.5 text-[13.5px] leading-snug text-[#334155]">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
