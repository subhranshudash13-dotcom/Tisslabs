"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ResourceFormat = "ALL" | "WHITE PAPER" | "TECHNICAL INSIGHT" | "ARTICLE";

const RESOURCES = [
  {
    id: "res-1",
    index: "01",
    format: "WHITE PAPER" as const,
    category: "HPC & AI Infrastructure",
    date: "December 2026",
    readTime: "8 min read",
    title:
      "Architecting Petascale HPC Clusters for Research & Mission-Critical Workloads",
    excerpt:
      "Key engineering trade-offs across high-speed interconnects, parallel storage tiers and Slurm scheduling at 1,000+ node scale.",
    href: "/customer-support#faqs",
    accent: "#0284C7",
  },
  {
    id: "res-2",
    index: "02",
    format: "TECHNICAL INSIGHT" as const,
    category: "Linux & Enterprise Systems",
    date: "November 2026",
    readTime: "6 min read",
    title:
      "Zero-Downtime Enterprise Linux Modernization & Lifecycle Governance",
    excerpt:
      "Practical migration blueprints, automated patch compliance and kernel lifecycle strategies for large enterprise Linux estates.",
    href: "/customer-support#faqs",
    accent: "#31337C",
  },
  {
    id: "res-3",
    index: "03",
    format: "ARTICLE" as const,
    category: "Security & Compliance",
    date: "October 2026",
    readTime: "5 min read",
    title:
      "Strengthening Hybrid Infrastructure Resilience Through Continuous VAPT",
    excerpt:
      "Moving past periodic audits toward proactive vulnerability testing across cloud, network and on-premises infrastructure.",
    href: "/customer-support#faqs",
    accent: "#00527A",
  },
];

const FILTERS: ReadonlyArray<{ id: ResourceFormat; label: string }> = [
  { id: "ALL", label: "All" },
  { id: "WHITE PAPER", label: "White Papers" },
  { id: "TECHNICAL INSIGHT", label: "Technical Insights" },
  { id: "ARTICLE", label: "Articles" },
];

/**
 * Pure Typographic Editorial Index — Recent Resources.
 * Intentionally image-free to break the photographic rhythm after Industries
 * and the dark HPC Success Story, bringing calm Stripe / Linear / Vercel
 * editorial precision with interactive format filtering.
 */
export function ResourcesSection() {
  const [activeFilter, setActiveFilter] = useState<ResourceFormat>("ALL");

  const visible =
    activeFilter === "ALL"
      ? RESOURCES
      : RESOURCES.filter((r) => r.format === activeFilter);

  return (
    <section id="resources" className="bg-white border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
        {/* Header + Unified CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="text-[13px] font-semibold tracking-[0.04em] text-[#013163]">
                Recent Resources
              </span>
            </div>

            <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Stay ahead of what&apos;s next.
            </h2>

            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-[#475569]">
              Explore the latest insights, ideas and perspectives shaping the
              future of enterprise infrastructure.
            </p>
          </div>

          <Link
            href="#resources"
            className="group shrink-0 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] hover:shadow-[0_10px_22px_-8px_rgba(1,49,99,0.55)] transition-all"
          >
            <span>Explore All Resources</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </div>

        {/* Interactive Format Filter Bar */}
        <div className="flex flex-wrap items-center gap-6 border-b border-[#E2E8F0] mb-2">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "relative pb-3.5 text-[13.5px] font-medium transition-colors cursor-pointer",
                  isActive
                    ? "text-[#0A2540]"
                    : "text-[#64748B] hover:text-[#013163]"
                )}
              >
                {filter.label}
                {isActive && (
                  <motion.span
                    layoutId="resources-filter-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute bottom-[-1px] inset-x-0 h-[2px] bg-gradient-to-r from-[#013163] to-[#0284C7]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Clean Hairline-Divided Editorial Rows */}
        <div className="divide-y divide-[#E2E8F0] border-b border-[#E2E8F0]">
          <AnimatePresence mode="popLayout">
            {visible.map((resource) => (
              <motion.article
                key={resource.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="group relative"
              >
                {/* Hover accent bar along left edge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 bottom-0 w-[3px] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300"
                  style={{ backgroundColor: resource.accent }}
                />

                <Link
                  href={resource.href}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center py-9 sm:py-11 px-2 lg:px-5 transition-colors hover:bg-[#F8FAFC]/80"
                >
                  {/* Left: Index + Format + Date */}
                  <div className="lg:col-span-3 flex flex-wrap lg:flex-col gap-x-4 gap-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[12px] font-semibold text-[#0284C7] tabular-nums">
                        {resource.index}
                      </span>
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                        {resource.format}
                      </span>
                    </div>
                    <p className="font-mono text-[11.5px] text-[#64748B]">
                      {resource.date} · {resource.readTime}
                    </p>
                  </div>

                  {/* Center: Category + Headline + Executive Excerpt */}
                  <div className="lg:col-span-7">
                    <p
                      className="text-[12px] font-semibold tracking-[0.02em] mb-2"
                      style={{ color: resource.accent }}
                    >
                      {resource.category}
                    </p>
                    <h3 className="text-[22px] sm:text-[26px] font-medium leading-[1.2] tracking-[-0.025em] text-[#0A2540] group-hover:text-[#013163] transition-colors">
                      {resource.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] max-w-[60ch]">
                      {resource.excerpt}
                    </p>
                  </div>

                  {/* Right: Quiet Arrow Action */}
                  <div className="lg:col-span-2 flex lg:justify-end items-center">
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0A2540] group-hover:text-[#0284C7] transition-colors">
                      <span>Read</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                      />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
