"use client";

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
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CHALLENGE_BLOCKS = [
  {
    number: "01",
    heading: "01 — Simulate",
    lead: "Move from physical experimentation to computational discovery.",
    description:
      "High-performance computing infrastructure enables engineers and researchers to execute complex simulations, evaluate designs and analyse engineering performance.",
    listLabel: "Relevant workloads include:",
    items: [
      "Computational Fluid Dynamics (CFD)",
      "Finite Element Analysis (FEA)",
      "Aerodynamic simulations",
      "Structural and thermal analysis",
      "Computational engineering",
    ],
    image: "/images/success-story/hpc-main.jpg",
    alt: "High-performance computing cluster for aerospace simulation",
  },
  {
    number: "02",
    heading: "02 — Accelerate",
    lead: "Give advanced research the computational resources it needs.",
    description:
      "GPU and CPU-based computing environments provide scalable infrastructure for scientific research, numerical modelling and data-intensive engineering applications.",
    listLabel: "Relevant workloads include:",
    items: [
      "Accelerated scientific computing",
      "Advanced materials research",
      "Computational modelling",
      "AI-assisted engineering",
      "Large-scale data analysis",
    ],
    image: "/images/success-story/hpc-compute.jpg",
    alt: "Accelerated GPU and CPU compute infrastructure for defence research",
  },
  {
    number: "03",
    heading: "03 — Protect",
    lead: "Maintain control over critical infrastructure and sensitive information.",
    description:
      "Private infrastructure environments, enterprise storage and structured security assessments help organisations strengthen their technology foundations.",
    listLabel: "Relevant capabilities include:",
    items: [
      "On-premises computing",
      "Private cloud environments",
      "Infrastructure security assessments",
      "Enterprise data management",
      "Access control architecture",
    ],
    image: "/images/industries/datacenters.jpg",
    alt: "Secure on-premises enterprise data centre infrastructure",
  },
] as const;

const ECOSYSTEM_CARDS = [
  {
    index: "01",
    title: "Aerospace Manufacturers",
    description:
      "Computing infrastructure for aircraft engineering, component design, computational simulations and enterprise operations.",
  },
  {
    index: "02",
    title: "Defence Research Institutions",
    description:
      "High-performance computing and storage environments supporting scientific research, engineering analysis and advanced computational workloads.",
  },
  {
    index: "03",
    title: "Space & Satellite Organisations",
    description:
      "Scalable computing infrastructure for satellite data processing, scientific modelling and large-scale data analysis.",
  },
  {
    index: "04",
    title: "Defence Public Sector Organisations",
    description:
      "Secure enterprise infrastructure for organisational applications, centralised data management and critical IT environments.",
  },
  {
    index: "05",
    title: "Engineering & Technology Partners",
    description:
      "Flexible computing environments supporting multidisciplinary engineering, design and computational research.",
  },
] as const;

const ARCH_LAYERS = [
  {
    step: "01",
    title: "Compute Infrastructure",
    description:
      "Enterprise servers, HPC clusters and accelerated computing platforms for complex workloads.",
    icon: Cpu,
  },
  {
    step: "02",
    title: "High-Performance Storage",
    description:
      "Enterprise storage and parallel file systems for large engineering datasets, simulation outputs and shared research environments.",
    icon: Database,
  },
  {
    step: "03",
    title: "Private Computing Environments",
    description:
      "On-premises and private cloud infrastructure designed around organisational security, access and data control requirements.",
    icon: Lock,
  },
  {
    step: "04",
    title: "Infrastructure Management",
    description:
      "Linux administration, workload management, monitoring and technical support for enterprise computing environments.",
    icon: Terminal,
  },
] as const;

const CONTROL_PILLARS = [
  {
    index: "01",
    title: "Data Control",
    description:
      "Deploy infrastructure within organisational environments where sensitive data and computing resources can be managed according to applicable requirements.",
  },
  {
    index: "02",
    title: "Computational Performance",
    description:
      "Scale CPU, GPU and storage resources according to the demands of engineering and scientific workloads.",
  },
  {
    index: "03",
    title: "Infrastructure Resilience",
    description:
      "Design reliable infrastructure architectures with appropriate redundancy, data protection and recovery capabilities.",
  },
  {
    index: "04",
    title: "Operational Visibility",
    description:
      "Centralise infrastructure monitoring and management to maintain performance across complex computing environments.",
  },
  {
    index: "05",
    title: "Technology Flexibility",
    description:
      "Combine enterprise and open-source technologies based on technical, operational and procurement requirements.",
  },
] as const;

const TECH_CAPABILITIES = [
  { index: "01", label: "High-Performance Computing", icon: Cpu },
  { index: "02", label: "GPU & Accelerated Computing", icon: Activity },
  { index: "03", label: "Enterprise Servers", icon: Server },
  { index: "04", label: "Parallel File Systems", icon: RefreshCw },
  { index: "05", label: "Enterprise Storage", icon: Database },
  { index: "06", label: "Private Cloud", icon: Layers },
  { index: "07", label: "Virtualisation", icon: Wrench },
  { index: "08", label: "Linux & Open-Source Infrastructure", icon: Terminal },
  { index: "09", label: "Information Security Audits", icon: ShieldCheck },
  { index: "10", label: "Infrastructure Monitoring & Support", icon: Lock },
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

export function AerospaceContent() {
  return (
    <div className="overflow-x-clip">
      {/* 1. HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[480px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]"
        >
          <Image
            src="/images/industries/aerospace.jpg"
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
            <SectionEyebrow label="Aerospace & Defence" dark />
            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-medium leading-[1.07] tracking-[-0.035em] text-white text-balance">
              Engineered for the Most Demanding Environments.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-2xl">
              Build secure, high-performance computing infrastructure for complex
              engineering, advanced research and mission-critical enterprise
              operations.
            </p>
            <p className="mt-3 text-[15px] leading-[1.6] text-slate-300/85 max-w-2xl">
              TIS Labs helps aerospace organisations, defence research
              institutions and engineering enterprises deploy technology
              environments designed for computational performance, data control
              and operational resilience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#engineering-challenges"
                className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
              >
                <span>Explore Infrastructure Capabilities</span>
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

      {/* 2. CINEMATIC EDITORIAL — Precision Begins with Computing */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionEyebrow label="Precision Engineering" />
              <h2 className="text-[32px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0A2540]">
                Precision Begins with Computing
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.68] text-[#334155]">
                <p>
                  Aerospace and defence engineering demands exceptional
                  precision, extensive computational analysis and reliable
                  infrastructure.
                </p>
                <p>
                  From complex aerodynamic simulations to advanced materials
                  research, organisations require computing environments capable
                  of processing demanding workloads while maintaining
                  appropriate control over sensitive information.
                </p>
                <p className="text-[#475569]">
                  TIS Labs brings together high-performance computing,
                  accelerated infrastructure, enterprise storage and secure
                  computing environments to support these requirements.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E2E8F0] bg-[#040D19]">
                <Image
                  src="/images/industries/cta-horizon.jpg"
                  alt="High-altitude orbital and aerospace horizon"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OVERSIZED HORIZONTAL SECTIONS — 01 Simulate, 02 Accelerate, 03 Protect */}
      <section
        id="engineering-challenges"
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <SectionEyebrow label="Mission Workloads" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Infrastructure for Complex Engineering Challenges
            </h2>
          </div>

          <div className="space-y-10 sm:space-y-14">
            {CHALLENGE_BLOCKS.map((block, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={block.number}
                  className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E8F0] bg-white overflow-hidden"
                >
                  <div
                    className={cn(
                      "relative lg:col-span-6 min-h-[280px] sm:min-h-[340px] bg-[#061527]",
                      reversed && "lg:order-2"
                    )}
                  >
                    <Image
                      src={block.image}
                      alt={block.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#040D19]/70 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-4 left-6 font-display text-[64px] font-bold leading-none text-white/30 select-none">
                      {block.number}
                    </span>
                  </div>

                  <div
                    className={cn(
                      "lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center",
                      reversed && "lg:order-1"
                    )}
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0284C7]">
                      {block.heading}
                    </p>
                    <h3 className="mt-2.5 text-[24px] sm:text-[28px] font-medium leading-[1.18] tracking-[-0.02em] text-[#0A2540]">
                      {block.lead}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.62] text-[#475569]">
                      {block.description}
                    </p>
                    <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
                      <p className="text-[12.5px] font-semibold text-[#0A2540] mb-3">
                        {block.listLabel}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                        {block.items.map((item, i) => (
                          <li
                            key={item}
                            className="flex items-baseline gap-2.5 text-[13.5px] text-[#334155]"
                          >
                            <span className="font-mono text-[10px] font-semibold text-[#0284C7] shrink-0">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SUPPORTING THE AEROSPACE & DEFENCE ECOSYSTEM */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Ecosystem" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Supporting the Aerospace &amp; Defence Ecosystem
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0]">
            {ECOSYSTEM_CARDS.map((card) => (
              <article
                key={card.index}
                className="border-r border-b border-[#E2E8F0] p-7 flex flex-col justify-between min-h-[175px] hover:bg-[#F6F9FC] transition-colors"
              >
                <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                  {card.index}
                </span>
                <div className="mt-6">
                  <h3 className="text-[19px] font-medium text-[#0A2540]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}

            <Link
              href="/contact-us#contact-form"
              className="group border-r border-b border-[#E2E8F0] p-7 flex flex-col justify-between bg-[#061527] text-white hover:bg-[#0A2540] transition-colors"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#00D4FF]">
                Advisory
              </span>
              <div className="mt-6">
                <h3 className="text-[19px] font-medium text-white">
                  Planning a mission-critical compute deployment?
                </h3>
                <span className="mt-2 inline-flex items-center gap-2 text-[13.5px] font-medium text-[#7DD3FC]">
                  <span>Talk to Our Team</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TECHNICAL ARCHITECTURE DIAGRAM — 4 Connected Layers */}
      <section className="bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Reference Architecture" dark />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
              The Infrastructure Behind Advanced Engineering
            </h2>
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-[24px] left-6 right-6 h-px bg-gradient-to-r from-[#00D4FF]/60 via-[#0284C7]/60 to-white/25"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ARCH_LAYERS.map((layer) => {
                const Icon = layer.icon;
                return (
                  <div
                    key={layer.step}
                    className="relative rounded-sm border border-white/15 bg-[#0A1D33]/85 p-7 flex flex-col justify-between min-h-[210px]"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-sm border border-[#00D4FF]/40 bg-[#061527] text-[#00D4FF]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-400">
                        Layer {layer.step}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-[19px] font-medium text-white">
                        {layer.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.58] text-slate-300">
                        {layer.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. BUILT AROUND CONTROL, PERFORMANCE AND RESILIENCE */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Design Pillars" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Built Around Control, Performance and Resilience
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E2E8F0]">
            {CONTROL_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border-r border-b border-[#E2E8F0] p-6 flex flex-col justify-between min-h-[195px] hover:bg-[#F6F9FC] transition-colors"
              >
                <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                  {pillar.index}
                </span>
                <div className="mt-5">
                  <h3 className="text-[17.5px] font-medium text-[#0A2540] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.58] text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGY CAPABILITIES */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Capabilities" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Technology Capabilities
              </h2>
            </div>
            <Link
              href="/ecosystem"
              className="group shrink-0 inline-flex items-center gap-2 rounded-sm bg-[#0A2540] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#0284C7] transition-colors"
            >
              <span>Explore Our Technology Ecosystem</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E2E8F0] bg-white">
            {TECH_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.index}
                  className="border-r border-b border-[#E2E8F0] p-5 flex flex-col justify-between min-h-[116px] hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold text-[#0284C7]">
                      {cap.index}
                    </span>
                    <Icon className="h-4 w-4 text-[#013163]" strokeWidth={1.75} />
                  </div>
                  <p className="mt-4 text-[14px] font-medium text-[#0A2540] leading-snug">
                    {cap.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[380px] flex items-center">
        <Image
          src="/images/industries/why-engineering-bg.jpg"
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
            Built for the Challenges Beyond Today
          </h2>
          <p className="mt-3 text-[17px] font-medium text-[#7DD3FC]">
            Complex problems require more than powerful hardware. They require
            the right infrastructure architecture.
          </p>
          <p className="mt-3 text-[16px] leading-[1.62] text-slate-200 max-w-2xl mx-auto">
            Whether you are expanding computational engineering capabilities,
            establishing a research computing environment or modernising secure
            enterprise infrastructure, TIS Labs can help you design a technology
            foundation aligned with your requirements.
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
