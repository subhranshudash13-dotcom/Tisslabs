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
  RefreshCw,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";

const LIFECYCLE_STAGES = [
  {
    step: "01",
    heading: "01 — Design",
    title: "Design",
    description:
      "Create and manage complex product designs using centralised computing and enterprise storage infrastructure.",
  },
  {
    step: "02",
    heading: "02 — Simulate",
    title: "Simulate",
    description:
      "Execute computational simulations to evaluate structural, thermal and aerodynamic performance.",
  },
  {
    step: "03",
    heading: "03 — Validate",
    title: "Validate",
    description:
      "Analyse simulation results, compare design alternatives and refine engineering models.",
  },
  {
    step: "04",
    heading: "04 — Develop",
    title: "Develop",
    description:
      "Support multidisciplinary engineering teams with shared computing and data environments.",
  },
  {
    step: "05",
    heading: "05 — Scale",
    title: "Scale",
    description:
      "Expand computing resources as simulation complexity and product development requirements grow.",
  },
] as const;

const WORKLOADS = [
  {
    index: "01",
    icon: Activity,
    title: "Computational Fluid Dynamics",
    description:
      "Deploy high-performance computing clusters for complex fluid flow, aerodynamics and thermal simulations.",
  },
  {
    index: "02",
    icon: Wrench,
    title: "Finite Element Analysis",
    description:
      "Build scalable computing environments for structural analysis, stress modelling and engineering simulations.",
  },
  {
    index: "03",
    icon: Cpu,
    title: "Computer-Aided Engineering",
    description:
      "Provide centralised computing and storage resources supporting CAE applications and engineering teams.",
  },
  {
    index: "04",
    icon: Layers,
    title: "AI & Accelerated Engineering",
    description:
      "Introduce GPU-accelerated computing infrastructure for AI-assisted engineering, advanced modelling and data-intensive workloads.",
  },
  {
    index: "05",
    icon: Database,
    title: "High-Performance Engineering Storage",
    description:
      "Enable fast access to large simulation datasets, engineering models and computational outputs through shared storage and parallel file systems.",
  },
  {
    index: "06",
    icon: Terminal,
    title: "Engineering Workload Management",
    description:
      "Manage computational resources across teams through Linux-based environments, workload scheduling and centralised infrastructure administration.",
  },
] as const;

const ECOSYSTEM_SECTORS = [
  {
    index: "01",
    title: "Automotive OEMs",
    description:
      "Infrastructure for vehicle development, engineering simulations and multidisciplinary product design.",
    image: "/images/industries/automotive.jpg",
    span: "md:col-span-2 lg:col-span-2",
  },
  {
    index: "02",
    title: "Electric Vehicle Manufacturers",
    description:
      "Computing environments for battery modelling, thermal simulations, powertrain engineering and advanced product development.",
    image: "/images/industries/energy.jpg",
    span: "",
  },
  {
    index: "03",
    title: "Automotive Component Manufacturers",
    description:
      "Scalable infrastructure supporting component design, structural analysis and engineering validation.",
    image: "/images/industries/manufacturing.jpg",
    span: "",
  },
  {
    index: "04",
    title: "Engineering Design & R&D Centres",
    description:
      "Shared HPC and storage environments supporting multiple engineering teams and computational workloads.",
    image: "/images/success-story/hpc-main.jpg",
    span: "",
  },
  {
    index: "05",
    title: "Engineering Consulting Organisations",
    description:
      "Flexible computing infrastructure for delivering complex simulations and computational engineering projects.",
    image: "/images/industries/aerospace.jpg",
    span: "",
  },
] as const;

const BLUEPRINT_LAYERS = [
  {
    step: "01",
    title: "Compute",
    description:
      "CPU-based HPC clusters, enterprise servers and GPU-accelerated computing.",
    icon: Cpu,
  },
  {
    step: "02",
    title: "Storage",
    description:
      "High-performance shared storage, parallel file systems and enterprise data management.",
    icon: Database,
  },
  {
    step: "03",
    title: "Platform",
    description:
      "Linux, workload scheduling, virtualisation and centralised infrastructure management.",
    icon: Layers,
  },
  {
    step: "04",
    title: "Operations",
    description:
      "Infrastructure monitoring, preventive maintenance, technical support and performance optimisation.",
    icon: ShieldCheck,
  },
] as const;

const SCALE_PILLARS = [
  {
    number: "01.",
    title: "More Computational Capacity",
    description:
      "Expand computing resources to accommodate increasingly complex simulations and larger engineering models.",
  },
  {
    number: "02.",
    title: "Better Resource Utilisation",
    description:
      "Centralise computational resources and enable multiple engineering teams to share infrastructure efficiently.",
  },
  {
    number: "03.",
    title: "Greater Operational Control",
    description:
      "Maintain visibility over infrastructure performance, resource allocation and engineering data.",
  },
] as const;

const TECH_CAPABILITIES = [
  { index: "01", label: "High-Performance Computing", icon: Cpu },
  { index: "02", label: "GPU & Accelerated Computing", icon: Activity },
  { index: "03", label: "Enterprise Servers", icon: Server },
  { index: "04", label: "High-Performance Storage", icon: Database },
  { index: "05", label: "Parallel File Systems", icon: RefreshCw },
  { index: "06", label: "Linux & Open-Source Platforms", icon: Terminal },
  { index: "07", label: "Private Cloud & Virtualisation", icon: Layers },
  { index: "08", label: "Workload Management", icon: Wrench },
  { index: "09", label: "Managed Infrastructure & Support", icon: ShieldCheck },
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

export function AutomotiveContent() {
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
            src="/images/industries/automotive.jpg"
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
            <SectionEyebrow label="Automotive & Engineering" dark />
            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-medium leading-[1.07] tracking-[-0.035em] text-white text-balance">
              From Design to Simulation. From Simulation to Reality.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-2xl">
              Build high-performance computing infrastructure that accelerates
              engineering innovation, product development and complex
              simulations.
            </p>
            <p className="mt-3 text-[15px] leading-[1.6] text-slate-300/85 max-w-2xl">
              TIS Labs helps automotive companies and engineering organisations
              deploy the computing, storage and enterprise infrastructure
              required to bring better products to life, faster.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#engineering-workloads"
                className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
              >
                <span>Explore Engineering Solutions</span>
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

      {/* 2. EDITORIAL — Great Engineering Starts Before the First Prototype */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionEyebrow label="Computational Engineering" />
              <h2 className="text-[32px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0A2540]">
                Great Engineering Starts Before the First Prototype
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.68] text-[#334155]">
                <p>
                  Designing a modern vehicle or complex engineering product
                  involves thousands of interconnected decisions, extensive
                  simulations and enormous volumes of technical data.
                </p>
                <p>
                  Physical prototypes are expensive and time-consuming.
                  Computational engineering enables organisations to explore
                  more design possibilities, identify issues earlier and
                  accelerate development cycles.
                </p>
                <p className="text-[#475569]">
                  TIS Labs builds the infrastructure foundation that makes these
                  computational engineering environments possible.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E2E8F0] bg-[#061527]">
                <Image
                  src="/images/industries/manufacturing-spotlight.jpg"
                  alt="Automotive engineering simulation and prototyping"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE HORIZONTAL 5-STAGE DIGITAL ENGINEERING LIFECYCLE */}
      <section className="bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Engineering Lifecycle" dark />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
              The Digital Engineering Lifecycle
            </h2>
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-[22px] left-6 right-6 h-px bg-gradient-to-r from-[#00D4FF]/60 via-[#0284C7]/60 to-white/25"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {LIFECYCLE_STAGES.map((stage, idx) => {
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
                        ? "border-[#00D4FF]/70 bg-[#0B2A4A]"
                        : "border-white/12 bg-[#0A1D33]/70 hover:border-white/30"
                    )}
                  >
                    <span
                      className={cn(
                        "relative z-10 flex h-9 w-9 items-center justify-center rounded-full font-mono text-[11px] font-semibold border mb-6",
                        isActive
                          ? "border-[#00D4FF] bg-[#00D4FF] text-[#040D19]"
                          : "border-white/25 bg-[#061527] text-[#00D4FF]"
                      )}
                    >
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="text-[18.5px] font-medium text-white">
                        {stage.heading}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.58] text-slate-300">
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

      {/* 4. COMPUTING FOR THE WAY ENGINEERS WORK */}
      <section
        id="engineering-workloads"
        className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Workloads" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Computing for the Way Engineers Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0]">
            {WORKLOADS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.index}
                  className="group border-r border-b border-[#E2E8F0] p-7 sm:p-8 hover:bg-[#F6F9FC] transition-colors flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#E2E8F0] bg-[#F8FAFC] text-[#013163] group-hover:border-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-slate-400">
                      {item.index}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[19px] font-medium text-[#0A2540]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SUPPORTING THE AUTOMOTIVE & ENGINEERING ECOSYSTEM — Image-Led Grid */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Ecosystem" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Supporting the Automotive &amp; Engineering Ecosystem
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ECOSYSTEM_SECTORS.map((sector) => (
              <article
                key={sector.index}
                className={cn(
                  "group relative overflow-hidden rounded-sm border border-[#E2E8F0] min-h-[250px] flex items-end bg-[#040D19]",
                  sector.span
                )}
              >
                <Image
                  src={sector.image}
                  alt={sector.title}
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
                    {sector.index}
                  </span>
                  <h3 className="mt-1.5 text-[22px] font-bold tracking-[-0.015em] text-white">
                    {sector.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.58] text-slate-200/90">
                    {sector.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECHNICAL BLUEPRINT — 4 Connected Infrastructure Layers */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Technical Blueprint" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Build Your Engineering Computing Environment
            </h2>
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-[24px] left-6 right-6 h-px bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {BLUEPRINT_LAYERS.map((layer) => {
                const Icon = layer.icon;
                return (
                  <div
                    key={layer.step}
                    className="relative rounded-sm border border-[#E2E8F0] bg-[#F6F9FC] p-7 flex flex-col justify-between min-h-[200px]"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-sm bg-[#061527] text-[#00D4FF]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                        Layer {layer.step}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-[20px] font-medium text-[#0A2540]">
                        {layer.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.58] text-[#475569]">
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

      {/* 7. SCALE ENGINEERING WITHOUT SCALING COMPLEXITY — 3 Large Typography Pillars */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Scale & Control" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Scale Engineering Without Scaling Complexity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#CBD5E1] gap-8 pt-10">
            {SCALE_PILLARS.map((pillar) => (
              <div key={pillar.number} className="space-y-3">
                <p className="font-display text-[48px] sm:text-[56px] font-bold leading-none tracking-[-0.04em] text-[#0284C7]/25">
                  {pillar.number}
                </p>
                <h3 className="text-[22px] font-medium tracking-[-0.02em] text-[#0A2540]">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-[1.62] text-[#475569]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR TECHNOLOGY CAPABILITIES */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Capabilities" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Our Technology Capabilities
              </h2>
            </div>
            <Link
              href="/ecosystem"
              className="group shrink-0 inline-flex items-center gap-2 rounded-sm bg-[#0A2540] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#0284C7] transition-colors"
            >
              <span>Explore Our Ecosystem</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0]">
            {TECH_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.index}
                  className="border-r border-b border-[#E2E8F0] p-6 flex items-center justify-between gap-4 hover:bg-[#F6F9FC] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-[10.5px] font-semibold text-[#0284C7]">
                      {cap.index}
                    </span>
                    <span className="text-[15px] font-medium text-[#0A2540]">
                      {cap.label}
                    </span>
                  </div>
                  <Icon className="h-4 w-4 text-[#013163] shrink-0" strokeWidth={1.75} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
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
            Engineer What Comes Next
          </h2>
          <p className="mt-3 text-[17px] font-medium text-[#7DD3FC]">
            Better products begin with better questions. Better questions need
            better computing.
          </p>
          <p className="mt-3 text-[16px] leading-[1.62] text-slate-200 max-w-2xl mx-auto">
            Whether you are establishing your first engineering HPC cluster,
            expanding computational simulation capabilities or modernising your
            engineering infrastructure, TIS Labs can help you build the right
            foundation.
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
              <span>Speak to an HPC Expert</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
