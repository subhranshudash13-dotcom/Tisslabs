"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Cpu,
  Database,
  Layers,
  Lock,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const VALUE_CHAIN = [
  {
    step: "01",
    title: "Generation",
    description:
      "Computing infrastructure supporting power generation facilities, engineering applications and operational data management.",
  },
  {
    step: "02",
    title: "Transmission",
    description:
      "Enterprise infrastructure for network monitoring, asset management and centralised operational applications.",
  },
  {
    step: "03",
    title: "Distribution",
    description:
      "Scalable computing and storage environments supporting utility management systems and distributed operational data.",
  },
  {
    step: "04",
    title: "Renewable Energy",
    description:
      "Infrastructure supporting weather modelling, renewable energy forecasting and computational analysis.",
  },
  {
    step: "05",
    title: "Energy Research",
    description:
      "High-performance computing environments for scientific research, simulation and energy technology development.",
  },
] as const;

const SOLUTIONS = [
  {
    index: "01",
    icon: Cpu,
    title: "High-Performance Computing",
    description:
      "Deploy advanced computing infrastructure for computationally intensive energy and engineering workloads.",
    listLabel: "Potential applications include:",
    items: [
      "Reservoir modelling and simulation",
      "Computational fluid dynamics",
      "Structural and thermal analysis",
      "Renewable energy modelling",
      "Geophysical data processing",
    ],
  },
  {
    index: "02",
    icon: Activity,
    title: "AI & Accelerated Computing",
    description:
      "Build GPU-accelerated environments capable of supporting artificial intelligence, advanced analytics and complex industrial datasets.",
    listLabel: "Potential applications include:",
    items: [
      "Energy demand forecasting",
      "Predictive maintenance",
      "Asset performance analysis",
      "Weather data processing",
      "Industrial computer vision",
    ],
  },
  {
    index: "03",
    icon: Database,
    title: "Enterprise Storage & Data Management",
    description:
      "Manage growing volumes of operational, engineering and historical data through scalable enterprise storage solutions.",
    listLabel: "",
    items: [
      "High-performance shared storage",
      "Parallel file systems",
      "Enterprise data consolidation",
      "Long-term data retention",
      "Scalable storage architecture",
    ],
  },
  {
    index: "04",
    icon: Layers,
    title: "Private Cloud & Virtualisation",
    description:
      "Modernise enterprise IT infrastructure through centralised computing environments that provide flexibility and greater control over organisational data.",
    listLabel: "",
    items: [
      "Server consolidation",
      "Private cloud infrastructure",
      "Virtualised workloads",
      "Centralised resource management",
      "Enterprise infrastructure migration",
    ],
  },
  {
    index: "05",
    icon: ShieldCheck,
    title: "Information Security & Infrastructure Audits",
    description:
      "Assess infrastructure environments, identify vulnerabilities and strengthen security controls supporting critical enterprise systems.",
    listLabel: "",
    items: [],
  },
  {
    index: "06",
    icon: RefreshCw,
    title: "Managed Infrastructure & Support",
    description:
      "Maintain critical infrastructure through proactive monitoring, preventive maintenance, performance optimisation and technical support.",
    listLabel: "",
    items: [],
  },
] as const;

const ENVIRONMENTS_MOSAIC = [
  {
    index: "01",
    title: "Oil & Gas",
    description:
      "HPC and storage infrastructure for geophysical analysis, reservoir simulation and engineering workloads.",
    image: "/images/industries/energy.jpg",
    span: "md:col-span-2 lg:col-span-2",
  },
  {
    index: "02",
    title: "Power Generation",
    description:
      "Enterprise computing environments supporting plant management applications, operational analytics and infrastructure management.",
    image: "/images/industries/manufacturing.jpg",
    span: "",
  },
  {
    index: "03",
    title: "Renewable Energy",
    description:
      "Computing infrastructure for weather analysis, energy forecasting and renewable asset performance modelling.",
    image: "/images/industries/cta-horizon.jpg",
    span: "",
  },
  {
    index: "04",
    title: "Electricity Transmission & Distribution",
    description:
      "Reliable infrastructure for utility applications, network monitoring platforms and centralised data management.",
    image: "/images/industries/datacenters.jpg",
    span: "md:col-span-2 lg:col-span-2",
  },
  {
    index: "05",
    title: "Water & Utility Services",
    description:
      "Scalable IT infrastructure supporting utility management, operational data and enterprise applications.",
    image: "/images/industries/government-spotlight.jpg",
    span: "",
  },
  {
    index: "06",
    title: "Energy Research & Development",
    description:
      "Advanced computing environments for scientific simulations, materials research and energy innovation.",
    image: "/images/industries/research.jpg",
    span: "md:col-span-2 lg:col-span-2",
  },
] as const;

const RESILIENCE_PILLARS = [
  {
    icon: RefreshCw,
    title: "Infrastructure Availability",
    description:
      "Design enterprise environments with redundancy and availability requirements aligned with critical workloads.",
  },
  {
    icon: Database,
    title: "Data Protection",
    description:
      "Implement storage, backup and recovery architectures to protect important organisational data.",
  },
  {
    icon: Lock,
    title: "Security by Design",
    description:
      "Incorporate infrastructure security, access controls and risk assessments into technology planning.",
  },
  {
    icon: Activity,
    title: "Operational Continuity",
    description:
      "Maintain infrastructure performance through proactive monitoring, maintenance and ongoing technical support.",
  },
] as const;

const DATA_FLOW = [
  "Industrial Assets",
  "Data Collection",
  "Computing & Storage",
  "Analytics & AI",
  "Operational Insights",
] as const;

function SectionEyebrow({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span
        aria-hidden="true"
        className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
      />
      <span
        className={
          dark
            ? "text-[13px] font-semibold tracking-[0.04em] text-[#00D4FF]"
            : "text-[13px] font-semibold tracking-[0.04em] text-[#013163]"
        }
      >
        {label}
      </span>
    </div>
  );
}

export function EnergyUtilitiesContent() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[480px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]"
        >
          <Image
            src="/images/industries/energy.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover object-center opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #040D19 0%, rgba(4,13,25,0.88) 38%, rgba(1,49,99,0.28) 100%)",
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-35"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-300 hover:text-[#00D4FF] transition-colors mb-7"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Back to Industries</span>
          </Link>

          <div className="max-w-3xl">
            <SectionEyebrow label="Energy & Utilities" dark />
            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-medium leading-[1.07] tracking-[-0.035em] text-white text-balance">
              Powering the Infrastructure Behind a Changing Energy Landscape
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-2xl">
              Build resilient computing and data infrastructure that supports
              smarter energy operations, complex engineering workloads and
              critical utility services.
            </p>
            <p className="mt-3 text-[15px] leading-[1.6] text-slate-300/85 max-w-2xl">
              TIS Labs helps energy producers, utility providers and industrial
              energy organisations modernise their technology environments and
              prepare for increasingly data-driven operations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#energy-solutions"
                className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
              >
                <span>Explore Energy Solutions</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>
              <Link
                href="/contact-us#contact-form"
                className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/[0.06] px-6 py-3 text-[14.5px] font-medium text-white hover:bg-white/[0.12] transition-colors"
              >
                <span>Talk to Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FULL-WIDTH EDITORIAL — The Energy Transition Is Also a Technology Transition */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-12 border-b border-[#E2E8F0]">
            <div className="lg:col-span-7">
              <SectionEyebrow label="The Energy Transition" />
              <h2 className="text-[32px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0A2540]">
                The Energy Transition Is Also a Technology Transition
              </h2>
              <p className="mt-5 text-[19px] sm:text-[21px] font-medium leading-[1.4] tracking-[-0.015em] text-[#0284C7]">
                More connected assets. More operational data. More demanding
                infrastructure.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E2E8F0] bg-[#061527]">
                <Image
                  src="/images/industries/datacenters.jpg"
                  alt="High-availability energy computing and grid data infrastructure"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-[15px] leading-[1.65] text-[#475569]">
            <p>
              Energy and utility organisations operate across geographically
              distributed facilities, complex engineering environments and
              critical operational systems.
            </p>
            <p>
              As energy networks become increasingly connected and
              data-intensive, the underlying IT infrastructure must support
              greater visibility, computational performance, security and
              reliability.
            </p>
            <p>
              TIS Labs provides the computing, storage and enterprise
              infrastructure foundations that help energy organisations manage
              this complexity.
            </p>
          </div>
        </div>
      </section>

      {/* 3. HORIZONTAL VALUE CHAIN — 5 Connected Stages */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Value Chain" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Infrastructure Across the Energy Value Chain
            </h2>
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-[22px] left-6 right-6 h-px bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {VALUE_CHAIN.map((stage, idx) => {
                const isActive = idx === activeStage;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onMouseEnter={() => setActiveStage(idx)}
                    onClick={() => setActiveStage(idx)}
                    className={cn(
                      "relative text-left rounded-sm border p-6 flex flex-col justify-between transition-all cursor-pointer",
                      isActive
                        ? "border-[#0284C7] bg-[#061527] text-white"
                        : "border-[#E2E8F0] bg-white hover:border-[#0284C7]/50"
                    )}
                  >
                    <div className="relative z-10 flex items-center gap-3 mb-6">
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold border",
                          isActive
                            ? "border-[#00D4FF] bg-[#00D4FF] text-[#040D19]"
                            : "border-[#CBD5E1] bg-white text-[#013163]"
                        )}
                      >
                        {stage.step}
                      </span>
                    </div>
                    <div>
                      <h3
                        className={cn(
                          "text-[19px] font-medium tracking-[-0.015em]",
                          isActive ? "text-white" : "text-[#0A2540]"
                        )}
                      >
                        {stage.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-2 text-[13.5px] leading-[1.58]",
                          isActive ? "text-slate-300" : "text-[#475569]"
                        )}
                      >
                        {stage.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ENGINEERING SOLUTIONS */}
      <section
        id="energy-solutions"
        className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Solutions" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Engineering the Technology Behind Energy Operations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E2E8F0]">
            {SOLUTIONS.map((sol) => {
              const Icon = sol.icon;
              return (
                <article
                  key={sol.index}
                  className="group border-r border-b border-[#E2E8F0] p-7 sm:p-8 flex flex-col hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#E2E8F0] bg-[#F6F9FC] text-[#013163] group-hover:border-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                      {sol.index}
                    </span>
                  </div>
                  <h3 className="text-[20px] font-medium tracking-[-0.015em] text-[#0A2540]">
                    {sol.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                    {sol.description}
                  </p>
                  {sol.items.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                      {sol.listLabel && (
                        <p className="text-[12px] font-semibold text-[#0A2540] mb-2.5">
                          {sol.listLabel}
                        </p>
                      )}
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                        {sol.items.map((item, i) => (
                          <li
                            key={item}
                            className="flex items-baseline gap-2 text-[13.5px] text-[#334155]"
                          >
                            <span className="font-mono text-[10px] font-semibold text-[#0284C7] shrink-0">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MOSAIC OF 6 PHOTOGRAPHIC TILES */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Environments" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Built for Different Energy Environments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ENVIRONMENTS_MOSAIC.map((tile) => (
              <article
                key={tile.index}
                className={cn(
                  "group relative overflow-hidden rounded-sm border border-[#E2E8F0] min-h-[250px] flex items-end bg-[#040D19]",
                  tile.span
                )}
              >
                <Image
                  src={tile.image}
                  alt={tile.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center opacity-50 transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#040D19]/95 via-[#040D19]/60 to-transparent"
                />
                <div className="relative z-10 p-6 sm:p-7 max-w-xl">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#00D4FF]">
                    {tile.index}
                  </span>
                  <h3 className="mt-1.5 text-[22px] font-medium tracking-[-0.015em] text-white">
                    {tile.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-slate-200/90">
                    {tile.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESILIENCE IS NOT OPTIONAL — Contrasting Full-Width Band */}
      <section className="bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Resilience" dark />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
              Resilience Is Not Optional
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
            {RESILIENCE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="border-r border-b border-white/12 p-7 flex flex-col justify-between min-h-[190px] hover:bg-white/[0.04] transition-colors"
                >
                  <Icon className="h-5 w-5 text-[#00D4FF]" strokeWidth={1.75} />
                  <div className="mt-6">
                    <h3 className="text-[19px] font-medium text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.58] text-slate-300">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FROM DATA GENERATION TO BETTER DECISIONS — Horizontal Data-Flow Diagram */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-10">
            <SectionEyebrow label="Data Pipeline" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              From Data Generation to Better Decisions
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 mb-10">
            {DATA_FLOW.map((step, idx) => (
              <div
                key={step}
                className="flex flex-col lg:flex-row items-center gap-3 flex-1"
              >
                <div className="w-full rounded-sm border border-[#E2E8F0] bg-[#F6F9FC] px-4 py-5 text-center">
                  <span className="font-mono text-[10px] font-semibold text-[#0284C7] block mb-1">
                    0{idx + 1}
                  </span>
                  <span className="text-[14px] font-semibold text-[#0A2540]">
                    {step}
                  </span>
                </div>
                {idx < DATA_FLOW.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 text-[#0284C7] shrink-0 rotate-90 lg:rotate-0"
                    strokeWidth={2}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[15.5px] leading-[1.65] text-[#475569] max-w-4xl">
            <p>
              Modern energy organisations require more than isolated servers and
              storage systems. They require an integrated technology foundation
              capable of managing data from multiple sources and supporting
              increasingly sophisticated analytical workloads.
            </p>
            <p>
              TIS Labs brings together enterprise computing, storage,
              accelerated infrastructure and management technologies to support
              this transformation.
            </p>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[380px] flex items-center">
        <Image
          src="/images/industries/cta-horizon.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, rgba(4,13,25,0.92) 0%, rgba(1,49,99,0.78) 55%, rgba(27,28,94,0.88) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6 md:px-8 text-center py-16">
          <h2 className="text-[30px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.03em] text-white text-balance">
            Build the Infrastructure That Keeps Energy Moving
          </h2>
          <p className="mt-3 text-[17px] font-medium text-[#7DD3FC]">
            The systems powering our world deserve infrastructure built for the
            demands of tomorrow.
          </p>
          <p className="mt-3 text-[16px] leading-[1.62] text-slate-200 max-w-2xl mx-auto">
            Whether you are deploying computing infrastructure for energy
            research, modernising utility IT systems or strengthening enterprise
            data management, TIS Labs can help you build a reliable and scalable
            technology foundation.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact-us#contact-form"
              className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
            >
              <span>Request a Proposal</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/10 backdrop-blur-sm px-6 py-3 text-[14.5px] font-medium text-white hover:bg-white/20 transition-colors"
            >
              <span>Speak to an Infrastructure Expert</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
