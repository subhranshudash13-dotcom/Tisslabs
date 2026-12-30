import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { RECENT_RESOURCES } from "@/data/homepage";

export function ResourcesSection() {
  return (
    <section id="resources" className="bg-white py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#0284C7]">
              Recent Resources
            </p>
            <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#013163]">
              Stay ahead of what&apos;s next.
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#475569]">
              Explore the latest insights, ideas and perspectives shaping the
              future of enterprise infrastructure.
            </p>
          </div>

          <Link
            href="#resources"
            className="group shrink-0 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F6F9FC] px-6 py-3 text-sm font-medium text-[#0A2540] hover:border-[#0284C7] hover:text-[#013163] transition-colors"
          >
            <span>Explore All Resources</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RECENT_RESOURCES.map((resource) => (
            <article
              key={resource.id}
              className="tis-card group overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Featured Image Placeholder (CMS / WordPress-ready) */}
                <div
                  className={`relative h-48 w-full bg-gradient-to-br ${resource.accent} p-6 flex flex-col justify-between overflow-hidden`}
                >
                  <div className="absolute inset-0 tis-grid-overlay opacity-70 pointer-events-none" />
                  <span className="relative z-10 inline-flex w-fit rounded-full border border-white/25 bg-white/10 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-white">
                    {resource.tag}
                  </span>
                  <span className="relative z-10 font-mono text-[11px] text-[#00D4FF]/90">
                    {resource.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#475569]">
                    <Calendar className="h-3.5 w-3.5 text-[#0284C7]" />
                    <span>{resource.date}</span>
                  </div>
                  <h3 className="text-[19px] font-semibold leading-snug text-[#0A2540] group-hover:text-[#013163] transition-colors">
                    {resource.title}
                  </h3>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <Link
                  href={resource.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0284C7] hover:text-[#013163] transition-colors"
                >
                  <span>Read Resource</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
