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
  Factory,
  Layers,
  RefreshCw,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";

const FACTORY_FLOOR_AREAS = [
  {
    index: "01",
    title: "Product Design & Engineering",
    description:
      "Accelerate product development with high-performance computing infrastructure capable of supporting CAD, CAE, computational simulations and advanced engineering workloads.",
  },
  {
    index: "02",
    title: "Smart Manufacturing",
    description:
      "Create the infrastructure foundation for connected production environments, industrial data processing, automation and intelligent manufacturing applications.",
  },
  {
    index: "03",
    title: "Supply Chain & Operations",
    description:
      "Support enterprise applications, analytics platforms and data management systems that enable better visibility across industrial operations.",
  },
  {
    index: "04",
    title: "Enterprise IT Infrastructure",
    description:
      "Modernise existing servers, storage, virtualisation and data centre environments to support growing organisational requirements.",
  },
] as const;

const WORKLOAD_BLOCKS = [
  {
    index: "01",
    eyebrow: "01 — Simulate Before You Manufacture",
    title: "High-Performance Computing for Engineering",
    description:
      "Reduce dependency on physical prototyping by enabling computational simulations and engineering analysis through scalable HPC infrastructure.",
    listLabel: "Support workloads such as:",
    items: [
      "Computational Fluid Dynamics (CFD)",
      "Finite Element Analysis (FEA)",
      "Computer-Aided Engineering (CAE)",
      "Product design and simulation",
      "Computational modelling",
    ],
    cta: "Explore HPC Solutions",
    href: "/services#explore-services",
    image: "/images/success-story/hpc-main.jpg",
    alt: "High-performance computing cluster supporting manufacturing simulation",
  },
  {
    index: "02",
    eyebrow: "02 — Turn Industrial Data Into Intelligence",
    title: "AI & Data Infrastructure",
    description:
      "Build the computing and storage infrastructure required to process industrial datasets and support artificial intelligence applications.",
    listLabel: "Potential applications include:",
    items: [
      "Predictive maintenance",
      "Automated quality inspection",
      "Production forecasting",
      "Industrial analytics",
      "Computer vision",
    ],
    cta: "Explore AI Infrastructure",
    href: "/services#explore-services",
    image: "/images/industries/ai-tech.jpg",
    alt: "AI and industrial data analytics infrastructure",
  },
  {
    index: "03",
    eyebrow: "03 — Modernise Without Interrupting Operations",
    title: "Private Cloud & Infrastructure Modernisation",
    description:
      "Transform fragmented and ageing IT environments into centralised, scalable and easier-to-manage infrastructure platforms.",
    listLabel: "Our solutions support:",
    items: [
      "Server consolidation",
      "Private cloud deployment",
      "Enterprise virtualisation",
      "Infrastructure migration",
      "Centralised IT management",
    ],
    cta: "Explore Private Cloud",
    href: "/services#explore-services",
    image: "/images/industries/datacenters.jpg",
    alt: "Modernised private cloud data centre racks",
  },
  {
    index: "04",
    eyebrow: "04 — Keep Critical Systems Running",
    title: "Managed Infrastructure & Support",
    description:
      "Maintain the performance and availability of enterprise infrastructure through proactive monitoring, maintenance and technical support.",
    listLabel: "Our services include:",
    items: [
      "24×7 infrastructure monitoring",
      "Preventive maintenance",
      "Incident management",
      "Performance optimisation",
      "Technical support",
    ],
    cta: "Explore Managed Services",
    href: "/services#explore-services",
    image: "/images/success-story/hpc-compute.jpg",
    alt: "Continuous infrastructure operations and compute hardware",
  },
] as const;

const LIFECYCLE_STAGES = [
  {
    step: "01",
    title: "Design",
    description:
      "HPC infrastructure for engineering design, modelling and simulation.",
  },
  {
    step: "02",
    title: "Develop",
    description:
      "Computing and storage environments for product development and testing.",
  },
  {
    step: "03",
    title: "Produce",
    description:
      "Technology infrastructure supporting connected factories and industrial applications.",
  },
  {
    step: "04",
    title: "Optimise",
    description:
      "AI and analytics infrastructure for operational insights and efficiency.",
  },
  {
    step: "05",
    title: "Scale",
    description:
      "Flexible enterprise infrastructure that grows alongside manufacturing operations.",
  },
] as const;

const INDUSTRIAL_ENVIRONMENTS = [
  {
    index: "01",
    title: "Automotive Manufacturing",
    description:
      "Support vehicle engineering, computational simulations, product development and connected manufacturing environments.",
    image: "/images/industries/automotive.jpg",
  },
  {
    index: "02",
    title: "Heavy Engineering",
    description:
      "Deploy computing infrastructure for complex structural analysis, industrial design and engineering workloads.",
    image: "/images/industries/manufacturing.jpg",
  },
  {
    index: "03",
    title: "Electronics Manufacturing",
    description:
      "Enable data-intensive manufacturing applications, quality analytics and production monitoring.",
    image: "/images/industries/why-engineering-bg.jpg",
  },
  {
    index: "04",
    title: "Industrial Equipment Manufacturers",
    description:
      "Build infrastructure for product engineering, simulation, enterprise applications and industrial data management.",
    image: "/images/industries/aerospace.jpg",
  },
  {
    index: "05",
    title: "Chemical & Process Industries",
    description:
      "Support computational modelling, process simulation, operational analytics and enterprise infrastructure.",
    image: "/images/industries/energy.jpg",
  },
] as const;

const TECH_STACK = [
  { index: "01", label: "HPC Clusters", icon: Cpu },
  { index: "02", label: "GPU-Accelerated Computing", icon: Activity },
  { index: "03", label: "Enterprise Servers", icon: Server },
  { index: "04", label: "Private Cloud", icon: Layers },
  { index: "05", label: "Virtualisation", icon: Wrench },
  { index: "06", label: "Enterprise Storage", icon: Database },
  { index: "07", label: "Parallel File Systems", icon: RefreshCw },
  { index: "08", label: "Linux Platforms", icon: Terminal },
  { index: "09", label: "Infrastructure Monitoring", icon: Factory },
] as const;

const WHY_MANUFACTURERS = [
  {
    index: "01",
    title: "Engineering-Led Approach",
    description:
      "We design infrastructure around actual engineering and enterprise workloads rather than a one-size-fits-all technology stack.",
  },
  {
    index: "02",
    title: "Flexible Deployment Models",
    description:
      "Choose infrastructure deployed on-premises, within private cloud environments or through managed infrastructure models, depending on your operational requirements.",
  },
  {
    index: "03",
    title: "Technology That Scales with Production",
    description:
      "Expand computing, storage and infrastructure resources as engineering workloads and business requirements grow.",
  },
  {
    index: "04",
    title: "Support Beyond Deployment",
    description:
      "From infrastructure planning and implementation to ongoing maintenance and optimisation, we support the complete infrastructure lifecycle.",
  },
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

export function ManufacturingContent() {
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
            src="/images/industries/manufacturing.jpg"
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
            <SectionEyebrow label="Manufacturing" dark />
            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-medium leading-[1.07] tracking-[-0.035em] text-white text-balance">
              Engineering the Infrastructure Behind Modern Manufacturing
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-2xl">
              From the factory floor to the data centre, build technology
              infrastructure that powers smarter production, faster engineering
              and more connected industrial operations.
            </p>
            <p className="mt-3 text-[15px] leading-[1.6] text-slate-300/85 max-w-2xl">
              TIS Labs enables manufacturers to bring computing, data and
              enterprise infrastructure together to accelerate innovation and
              improve operational efficiency.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#manufacturing-workloads"
                className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
              >
                <span>Explore Industrial Solutions</span>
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

      {/* 2. INDUSTRY INTRODUCTION */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionEyebrow label="Industry Introduction" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Manufacturing is becoming as much a computing challenge as an
                engineering challenge.
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.68] text-[#334155]">
                <p>
                  Modern manufacturers generate enormous amounts of data across
                  production facilities, engineering departments, supply chains
                  and enterprise applications.
                </p>
                <p>
                  Whether it is running complex engineering simulations,
                  managing industrial data or modernising existing IT
                  environments, manufacturers need infrastructure that can keep
                  pace with their operations.
                </p>
                <p className="text-[#475569]">
                  TIS Labs helps industrial organisations build the technology
                  foundations required to support these evolving workloads.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#E2E8F0] bg-[#0A2540]">
                <Image
                  src="/images/industries/manufacturing-spotlight.jpg"
                  alt="Modern connected manufacturing environment"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHERE TECHNOLOGY MEETS THE FACTORY FLOOR */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Industrial Foundations" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Where Technology Meets the Factory Floor
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E8F0] bg-white">
            {FACTORY_FLOOR_AREAS.map((area) => (
              <article
                key={area.index}
                className="group relative border-r border-b border-[#E2E8F0] p-7 flex flex-col justify-between hover:bg-[#F8FAFC] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#013163] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />
                <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0284C7]">
                  {area.index}
                </span>
                <div className="mt-6">
                  <h3 className="text-[19px] font-medium tracking-[-0.015em] text-[#0A2540]">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                    {area.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BUILT FOR THE WORKLOADS — Alternating Horizontal Image & Text Blocks */}
      <section
        id="manufacturing-workloads"
        className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <SectionEyebrow label="Industrial Workloads" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Built for the Workloads That Drive Manufacturing
            </h2>
          </div>

          <div className="space-y-10 sm:space-y-14">
            {WORKLOAD_BLOCKS.map((block, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={block.index}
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
                      className="absolute inset-0 bg-gradient-to-t from-[#040D19]/50 via-transparent to-transparent"
                    />
                    <span className="absolute top-4 left-4 font-mono text-[11px] font-semibold tracking-[0.08em] text-white bg-[#040D19]/80 backdrop-blur-sm border border-white/15 px-2.5 py-1">
                      {block.index} / 04
                    </span>
                  </div>

                  <div
                    className={cn(
                      "lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#FAFBFD]",
                      reversed && "lg:order-1"
                    )}
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0284C7]">
                      {block.eyebrow}
                    </p>
                    <h3 className="mt-2.5 text-[24px] sm:text-[28px] font-medium leading-[1.18] tracking-[-0.02em] text-[#0A2540]">
                      {block.title}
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

                    <div className="mt-7">
                      <Link
                        href={block.href}
                        className="group inline-flex items-center gap-2 rounded-sm bg-[#0A2540] px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#0284C7] transition-colors"
                      >
                        <span>{block.cta}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MANUFACTURING LIFECYCLE — Connected Horizontal 5-Stage Timeline */}
      <section className="bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Lifecycle" dark />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
              Infrastructure Across the Manufacturing Lifecycle
            </h2>
          </div>

          <div className="relative">
            {/* Horizontal connecting line on desktop */}
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-[23px] left-6 right-6 h-px bg-gradient-to-r from-[#00D4FF]/60 via-[#0284C7]/50 to-white/20"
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
                        : "border-white/12 bg-[#0A1D33]/70 hover:border-white/30 hover:bg-white/[0.05]"
                    )}
                  >
                    <div className="relative z-10 flex items-center gap-3 mb-6">
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold border transition-colors",
                          isActive
                            ? "border-[#00D4FF] bg-[#00D4FF] text-[#040D19]"
                            : "border-white/25 bg-[#061527] text-[#00D4FF]"
                        )}
                      >
                        {stage.step}
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate-400">
                        Stage {stage.step}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-[20px] font-medium tracking-[-0.015em] text-white">
                        {stage.title}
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

      {/* 6. DESIGNED FOR DIFFERENT INDUSTRIAL ENVIRONMENTS */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Sectors" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Designed for Different Industrial Environments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIAL_ENVIRONMENTS.map((env, idx) => (
              <article
                key={env.index}
                className={cn(
                  "group relative overflow-hidden rounded-sm border border-[#E2E8F0] min-h-[250px] flex items-end bg-[#040D19]",
                  idx === 0 && "md:col-span-2 lg:col-span-2"
                )}
              >
                <Image
                  src={env.image}
                  alt={env.title}
                  fill
                  sizes={
                    idx === 0
                      ? "(min-width: 1024px) 66vw, 100vw"
                      : "(min-width: 1024px) 33vw, 100vw"
                  }
                  className="object-cover object-center opacity-50 transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#040D19]/95 via-[#040D19]/60 to-transparent"
                />
                <div className="relative z-10 p-6 sm:p-7 max-w-xl">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#00D4FF]">
                    {env.index}
                  </span>
                  <h3 className="mt-1.5 text-[21px] font-medium tracking-[-0.015em] text-white">
                    {env.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.58] text-slate-200/90">
                    {env.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. THE TECHNOLOGY BEHIND THE TRANSFORMATION */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Foundation" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                The Technology Behind the Transformation
              </h2>
              <p className="mt-2 text-[16px] font-medium text-[#013163]">
                One infrastructure foundation. Multiple industrial possibilities.
              </p>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#475569]">
                TIS Labs brings together enterprise technologies across
                computing, storage, cloud and open-source infrastructure to
                build solutions aligned with manufacturing requirements.
              </p>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0] bg-white">
            {TECH_STACK.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.index}
                  className="border-r border-b border-[#E2E8F0] p-6 flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-[10.5px] font-semibold text-[#0284C7]">
                      {tech.index}
                    </span>
                    <span className="text-[15px] font-medium text-[#0A2540]">
                      {tech.label}
                    </span>
                  </div>
                  <Icon className="h-4 w-4 text-[#013163] shrink-0" strokeWidth={1.75} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. WHY MANUFACTURERS WORK WITH TIS LABS */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Why TIS Labs?" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Why Manufacturers Work with TIS Labs
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E8F0]">
            {WHY_MANUFACTURERS.map((item) => (
              <div
                key={item.index}
                className="border-r border-b border-[#E2E8F0] p-7 flex flex-col justify-between hover:bg-[#F6F9FC] transition-colors"
              >
                <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                  {item.index}
                </span>
                <div className="mt-6">
                  <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#0A2540] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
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
            Build What&rsquo;s Next
          </h2>
          <p className="mt-3 text-[17px] font-medium text-[#7DD3FC]">
            The next generation of manufacturing needs the next generation of
            infrastructure.
          </p>
          <p className="mt-3 text-[16px] leading-[1.62] text-slate-200 max-w-2xl mx-auto">
            Whether you are accelerating engineering simulations, modernising
            enterprise IT or preparing your manufacturing operations for AI, TIS
            Labs can help you build the right foundation.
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
