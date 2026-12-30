import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOMEPAGE_INDUSTRIES } from "@/data/homepage";
import { IndustryIcon } from "@/components/ui/domain-icon";

const INDUSTRY_WASHES = [
  "linear-gradient(135deg, #013163 0%, #0284C7 100%)",
  "linear-gradient(135deg, #00527A 0%, #00D4FF 100%)",
  "linear-gradient(135deg, #1B1C5E 0%, #31337C 100%)",
  "linear-gradient(135deg, #00527A 0%, #0284C7 100%)",
  "linear-gradient(135deg, #31337C 0%, #0284C7 100%)",
  "linear-gradient(135deg, #013163 0%, #1B1C5E 100%)",
];

export function IndustriesSection() {
  return (
    <section id="industries" className="bg-white border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-14 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#0284C7]">
              Industries
            </p>
            <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#013163]">
              Built for industries that cannot afford to stand still.
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#475569]">
              Different industries face different challenges. We bring the
              engineering expertise needed to solve them.
            </p>
          </div>

          <Link
            href="#contact"
            className="group shrink-0 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F6F9FC] px-6 py-3 text-sm font-medium text-[#0A2540] hover:border-[#0284C7] hover:text-[#013163] transition-colors"
          >
            <span>Explore Industries</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOMEPAGE_INDUSTRIES.map((industry, idx) => (
            <article
              key={industry.id}
              className="tis-card group p-7"
            >
              <div
                aria-hidden="true"
                className="h-1 w-full rounded-full mb-6 opacity-90"
                style={{ background: INDUSTRY_WASHES[idx] }}
              />
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl text-white mb-5 shadow-sm"
                style={{ background: INDUSTRY_WASHES[idx] }}
              >
                <IndustryIcon name={industry.icon} className="h-5 w-5" />
              </div>
              <h3 className="text-[20px] font-semibold text-[#0A2540] leading-[1.25] tracking-[-0.01em]">
                {industry.title}
              </h3>
              <p className="mt-2.5 text-[16px] leading-[1.6] text-[#475569]">
                {industry.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
