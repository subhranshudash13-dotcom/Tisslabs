"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type IndustryDetail = {
  id: string;
  index: string;
  title: string;
  tag: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
  spotlightImage: string;
  spotlightImageAlt: string;
  focusAreas: string[];
};

const INDUSTRIES: IndustryDetail[] = [
  {
    id: "research",
    index: "01",
    title: "Research & Academia",
    tag: "HPC · PARALLEL COMPUTE",
    description:
      "Computing infrastructure that accelerates discovery and scientific innovation.",
    detail:
      "Purpose-built supercomputing clusters, high-throughput parallel storage and workload orchestration engineered for universities, national laboratories and computational science teams.",
    image: "/images/industries/research.jpg",
    imageAlt: "Scientific research laboratory glassware in cool monochrome lighting",
    spotlightImage: "/images/industries/research-spotlight.jpg",
    spotlightImageAlt:
      "High-performance computing cleanroom data center floor and server cabinets",
    focusAreas: [
      "Petascale HPC & Slurm Cluster Design",
      "GPU & AI Research Acceleration Fabrics",
      "High-Throughput Parallel Storage (Ceph / Lustre)",
    ],
  },
  {
    id: "government",
    index: "02",
    title: "Government & Public Sector",
    tag: "DEFENCE · CRITICAL INFRA",
    description:
      "Reliable technology environments supporting critical public infrastructure.",
    detail:
      "Resilient, sovereign and compliance-ready IT foundations supporting defence organizations, public utilities and citizen-scale digital platforms with continuous operational continuity.",
    image: "/images/industries/government.jpg",
    imageAlt: "Illuminated legislative parliament building at dusk",
    spotlightImage: "/images/industries/government-spotlight.jpg",
    spotlightImageAlt: "Monumental national parliament headquarters exterior",
    focusAreas: [
      "Air-Gapped & Sovereign Data Center Builds",
      "Continuous Security Hardening & VAPT",
      "24×7 SLA-Backed Operations & DR Readiness",
    ],
  },
  {
    id: "enterprise",
    index: "03",
    title: "Enterprise & Technology",
    tag: "CLOUD · MODERNIZATION",
    description:
      "Scalable IT foundations for organizations navigating digital transformation.",
    detail:
      "Unified Linux, virtualization, container platforms and enterprise integration architectures built to eliminate operational bottlenecks and scale cleanly across regions.",
    image: "/images/industries/enterprise.jpg",
    imageAlt: "Software engineers collaborating at a multi-screen workstation",
    spotlightImage: "/images/industries/enterprise-spotlight.jpg",
    spotlightImageAlt: "Modern enterprise technology team in a collaborative session",
    focusAreas: [
      "Hybrid Cloud & KVM Virtualization Platforms",
      "Kubernetes & Cloud-Native Enablement",
      "Enterprise Application & API Integration",
    ],
  },
  {
    id: "manufacturing",
    index: "04",
    title: "Manufacturing",
    tag: "EDGE · OT/IT CONVERGENCE",
    description:
      "Infrastructure that supports intelligent operations, automation and industrial innovation.",
    detail:
      "Low-latency networks, resilient edge computing and automated monitoring architectures connecting shop-floor systems with enterprise ERP and analytics platforms.",
    image: "/images/industries/manufacturing.jpg",
    imageAlt: "Automated modern smart factory floor with industrial machinery",
    spotlightImage: "/images/industries/manufacturing-spotlight.jpg",
    spotlightImageAlt: "Robotic arms operating on an automated industrial assembly line",
    focusAreas: [
      "High-Availability Plant & Edge Infrastructure",
      "Secure OT/IT Network Segmentation",
      "Infrastructure Automation & Observability",
    ],
  },
  {
    id: "bfsi",
    index: "05",
    title: "Banking & Financial Services",
    tag: "ZERO-TRUST · HIGH AVAILABILITY",
    description:
      "Secure and dependable infrastructure for data-intensive financial operations.",
    detail:
      "Zero-trust security controls, clustered database platforms and immutable backup architectures designed for regulated, always-on financial environments.",
    image: "/images/industries/bfsi.jpg",
    imageAlt: "Modern dark glass financial architecture against a dusk sky",
    spotlightImage: "/images/industries/bfsi-spotlight.jpg",
    spotlightImageAlt: "Illuminated glass financial headquarters building at night",
    focusAreas: [
      "HA Database Mesh & Core System Resilience",
      "Proactive VAPT & Compliance Governance",
      "Immutable Backup & Rapid DR Failover",
    ],
  },
  {
    id: "healthcare",
    index: "06",
    title: "Healthcare & Life Sciences",
    tag: "GENOMICS · DATA PLATFORMS",
    description:
      "Technology foundations that support research, complex workloads and evolving digital healthcare requirements.",
    detail:
      "Scalable compute and protected data storage platforms tailored for bioinformatics, life sciences research institutions and mission-critical clinical environments.",
    image: "/images/industries/healthcare.jpg",
    imageAlt: "Life sciences researcher preparing samples with a precision pipette",
    spotlightImage: "/images/industries/healthcare-spotlight.jpg",
    spotlightImageAlt: "Biomedical scientist analyzing specimens under a microscope",
    focusAreas: [
      "Bioinformatics & Genomics Compute Clusters",
      "Protected High-Capacity Research Storage",
      "Managed Linux & 24×7 Infrastructure Support",
    ],
  },
];

export function IndustriesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = INDUSTRIES[activeIdx];

  const handleStep = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + INDUSTRIES.length) % INDUSTRIES.length);
  };

  return (
    <section id="industries" className="bg-white border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
        {/* Consistent Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="text-[13px] font-semibold tracking-[0.04em] text-[#013163]">
                Industries
              </span>
            </div>

            <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Built for industries that cannot afford to stand still.
            </h2>

            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-[#475569]">
              Different industries face different challenges. We bring the
              engineering expertise needed to solve them.
            </p>
          </div>

          <Link
            href="/contact-us#contact-form"
            className="group shrink-0 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] hover:shadow-[0_10px_22px_-8px_rgba(1,49,99,0.55)] transition-all"
          >
            <span>Explore Industries</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </div>

        {/* Interactive Featured Industry Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-md overflow-hidden border border-[#E2E8F0] bg-[#061527] text-white shadow-[0_24px_56px_-18px_rgba(10,37,64,0.28)] mb-6">
          {/* Left: Full-bleed crossfading photography */}
          <div className="relative lg:col-span-7 min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] overflow-hidden bg-[#0A2540]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={active.spotlightImage}
                  alt={active.spotlightImageAlt}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061527]/75 via-[#061527]/15 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#061527]/15 lg:to-[#061527]/95"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Pure typographic specification panel */}
          <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#00D4FF]">
                    {active.index}{" "}
                    <span className="text-slate-500">
                      / {String(INDUSTRIES.length).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-slate-400">
                    {active.tag}
                  </span>
                </div>

                <h3 className="mt-6 text-[26px] sm:text-[29px] font-medium leading-[1.15] tracking-[-0.025em] text-white">
                  {active.title}
                </h3>

                <p className="mt-3.5 text-[15px] leading-[1.65] text-slate-300/95">
                  {active.detail}
                </p>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400 mb-2">
                    Key Infrastructure Focus
                  </p>
                  <ol className="divide-y divide-white/[0.08]">
                    {active.focusAreas.map((area, i) => (
                      <li
                        key={area}
                        className="flex items-baseline gap-4 py-2.5 text-[14px] text-slate-100/90"
                      >
                        <span className="font-mono text-[11px] text-[#00D4FF]/75 tabular-nums shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
              <Link
                href="/contact-us#contact-form"
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#00D4FF] hover:text-white transition-colors"
              >
                <span>Discuss Your Sector</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous industry"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-white/[0.03] text-slate-300 hover:border-[#00D4FF]/55 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next industry"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-white/[0.03] text-slate-300 hover:border-[#00D4FF]/55 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 6-Card Interactive Photographic Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INDUSTRIES.map((industry, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={industry.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                aria-pressed={isActive}
                className={cn(
                  "group relative text-left rounded-md overflow-hidden border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]",
                  isActive
                    ? "border-[#0284C7] shadow-[0_14px_34px_-12px_rgba(2,132,199,0.3)]"
                    : "border-[#E2E8F0] hover:border-[#0284C7]/55"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="industry-active-bar"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute top-0 inset-x-0 z-20 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
                  />
                )}

                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A2540]">
                  <Image
                    src={industry.image}
                    alt={industry.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={cn(
                      "object-cover object-center transition-transform duration-500",
                      isActive ? "scale-105" : "group-hover:scale-105"
                    )}
                  />
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 transition-opacity duration-300",
                      isActive
                        ? "bg-gradient-to-t from-[#061527]/90 via-[#061527]/45 to-[#061527]/15"
                        : "bg-gradient-to-t from-[#061527]/88 via-[#061527]/50 to-[#061527]/25 group-hover:via-[#061527]/40"
                    )}
                  />

                  <div className="absolute inset-0 flex flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "font-mono text-[11px] font-semibold tracking-[0.08em]",
                          isActive ? "text-[#00D4FF]" : "text-white/75"
                        )}
                      >
                        {industry.index}
                      </span>
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition-colors",
                          isActive ? "bg-[#00D4FF]" : "bg-white/35"
                        )}
                      />
                    </div>

                    <div>
                      <h3 className="text-[18px] font-medium leading-snug text-white">
                        {industry.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-[1.45] text-slate-200/85 line-clamp-2">
                        {industry.description}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
