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
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ACADEMIC_ECOSYSTEM = [
  {
    index: "01",
    title: "Universities & Higher Education",
    description:
      "Build shared computing environments that support academic departments, research centres and institutional IT operations.",
    image: "/images/industries/research.jpg",
  },
  {
    index: "02",
    title: "Scientific Research Laboratories",
    description:
      "Deploy advanced computing infrastructure for computational research, scientific modelling and data-intensive experimentation.",
    image: "/images/success-story/hpc-main.jpg",
  },
  {
    index: "03",
    title: "Engineering Institutions",
    description:
      "Enable students and faculty to work with engineering simulations, computational analysis and advanced design tools.",
    image: "/images/industries/manufacturing.jpg",
  },
  {
    index: "04",
    title: "Educational Technology Environments",
    description:
      "Modernise institutional IT infrastructure to support digital learning platforms, virtual environments and centralised technology management.",
    image: "/images/industries/datacenters.jpg",
  },
] as const;

const DISCIPLINES = [
  {
    index: "01",
    title: "Artificial Intelligence & Machine Learning",
    description:
      "GPU-accelerated infrastructure for model training, inference, deep learning and computational research.",
    image: "/images/industries/ai-tech.jpg",
  },
  {
    index: "02",
    title: "Computational Science",
    description:
      "High-performance computing environments for scientific simulations, numerical analysis and complex computational workloads.",
    image: "/images/success-story/hpc-compute.jpg",
  },
  {
    index: "03",
    title: "Engineering & Applied Research",
    description:
      "Scalable computing resources for CFD, FEA, computational modelling and multidisciplinary engineering research.",
    image: "/images/industries/aerospace.jpg",
  },
  {
    index: "04",
    title: "Genomics & Computational Biology",
    description:
      "High-performance computing and storage infrastructure for biological datasets, sequencing analysis and computational life sciences.",
    image: "/images/industries/healthcare-spotlight.jpg",
  },
  {
    index: "05",
    title: "Climate & Environmental Research",
    description:
      "Computing environments for climate modelling, environmental simulations, geospatial analysis and large-scale scientific datasets.",
    image: "/images/industries/energy.jpg",
  },
  {
    index: "06",
    title: "Data Science & Analytics",
    description:
      "Flexible computing platforms for statistical analysis, large-scale data processing and collaborative research.",
    image: "/images/industries/why-engineering-bg.jpg",
  },
] as const;

const MATURITY_STAGES = [
  {
    stage: "Stage 01",
    short: "01",
    title: "Departmental Computing",
    description:
      "Dedicated servers and workstations supporting individual academic departments and research groups.",
    heightClass: "lg:mt-16",
  },
  {
    stage: "Stage 02",
    short: "02",
    title: "Shared Computing Infrastructure",
    description:
      "Centralised computing and storage resources accessible across multiple departments and research teams.",
    heightClass: "lg:mt-10",
  },
  {
    stage: "Stage 03",
    short: "03",
    title: "High-Performance Computing Clusters",
    description:
      "Scalable CPU and GPU clusters capable of supporting parallel computing, advanced simulations and AI research.",
    heightClass: "lg:mt-5",
  },
  {
    stage: "Stage 04",
    short: "04",
    title: "Centralised Research Computing Platforms",
    description:
      "Integrated computing environments combining HPC, AI infrastructure, high-speed storage, resource scheduling and centralised management.",
    heightClass: "lg:mt-0",
  },
] as const;

const RESEARCH_TECH = [
  {
    index: "01",
    icon: Cpu,
    title: "High-Performance Computing",
    description:
      "Deploy CPU-based computing clusters designed for parallel processing and computational research.",
  },
  {
    index: "02",
    icon: Activity,
    title: "GPU & AI Infrastructure",
    description:
      "Build accelerated computing environments for artificial intelligence, deep learning and data-intensive research.",
  },
  {
    index: "03",
    icon: Database,
    title: "Parallel File Systems",
    description:
      "Provide high-throughput shared storage capable of supporting multiple researchers and demanding computational workloads.",
  },
  {
    index: "04",
    icon: Terminal,
    title: "Linux & Open-Source Infrastructure",
    description:
      "Create flexible research environments using enterprise Linux distributions, open-source technologies and workload management tools.",
  },
  {
    index: "05",
    icon: Layers,
    title: "Private Cloud & Virtualisation",
    description:
      "Enable centralised virtual computing environments for academic applications, departmental workloads and institutional IT services.",
  },
  {
    index: "06",
    icon: Activity,
    title: "Managed Infrastructure & Support",
    description:
      "Maintain research infrastructure through monitoring, preventive maintenance, performance optimisation and technical support.",
  },
] as const;

const NO_BARRIERS = [
  {
    index: "01",
    title: "Shared Access",
    description:
      "Enable multiple researchers, departments and students to utilise common computing resources through centralised management.",
  },
  {
    index: "02",
    title: "Scalable Architecture",
    description:
      "Expand computing and storage resources as research requirements evolve, without redesigning the entire infrastructure.",
  },
  {
    index: "03",
    title: "Optimised Resource Utilisation",
    description:
      "Manage computational resources more efficiently through workload scheduling, resource allocation and centralised administration.",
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

export function ResearchEducationContent() {
  const [activeStage, setActiveStage] = useState(3);

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[480px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]"
        >
          <Image
            src="/images/industries/research.jpg"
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
            <SectionEyebrow label="Research & Education" dark />
            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-medium leading-[1.07] tracking-[-0.035em] text-white text-balance">
              Give Discovery the Computing Power It Deserves
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-2xl">
              From the classroom to the supercomputer, build infrastructure that
              empowers researchers, educators and institutions to solve complex
              problems and explore new possibilities.
            </p>
            <p className="mt-3 text-[15px] leading-[1.6] text-slate-300/85 max-w-2xl">
              TIS Labs enables universities, research laboratories and
              educational institutions to create scalable computing environments
              for research, artificial intelligence and digital learning.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#research-infrastructure"
                className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
              >
                <span>Explore Research Infrastructure</span>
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

      {/* 2. EMPOWERING THE NEXT GENERATION OF DISCOVERY */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionEyebrow label="Overview" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Empowering the Next Generation of Discovery
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.68] text-[#334155]">
                <p>
                  Research is no longer limited by the questions we can ask, but
                  increasingly by the computing resources available to answer
                  them.
                </p>
                <p>
                  Universities and research institutions require infrastructure
                  capable of supporting complex simulations, massive datasets,
                  collaborative research and emerging AI workloads.
                </p>
                <p className="text-[#475569]">
                  TIS Labs helps academic institutions build accessible,
                  high-performance and scalable technology environments that
                  bring together researchers, students and computational
                  resources.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#E2E8F0] bg-[#0A2540]">
                <Image
                  src="/images/industries/research-spotlight.jpg"
                  alt="Scientific research computing environment"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INFRASTRUCTURE FOR THE ENTIRE ACADEMIC ECOSYSTEM — 4 Large Visual Cards */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Academic Ecosystem" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Infrastructure for the Entire Academic Ecosystem
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ACADEMIC_ECOSYSTEM.map((card) => (
              <article
                key={card.index}
                className="group relative overflow-hidden rounded-sm border border-[#E2E8F0] bg-white hover:border-[#0284C7]/50 transition-all"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#061527]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#040D19]/60 via-transparent to-transparent"
                  />
                  <span className="absolute top-3.5 left-3.5 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-white bg-[#040D19]/80 backdrop-blur-sm border border-white/15 px-2.5 py-0.5">
                    {card.index}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-[20px] font-medium tracking-[-0.015em] text-[#0A2540]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.58] text-[#475569]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. POWERING RESEARCH ACROSS DISCIPLINES — Visual Research Imagery Grid */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Research Domains" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Powering Research Across Disciplines
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DISCIPLINES.map((item) => (
              <article
                key={item.index}
                className="group relative overflow-hidden rounded-sm border border-[#E2E8F0] min-h-[260px] flex items-end bg-[#040D19]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-center opacity-50 transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#040D19]/95 via-[#040D19]/62 to-transparent"
                />
                <div className="relative z-10 p-6">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#00D4FF]">
                    {item.index}
                  </span>
                  <h3 className="mt-1.5 text-[19px] font-medium leading-snug tracking-[-0.015em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.58] text-slate-200/90">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROGRESSIVE 4-STAGE COMPUTING MATURITY DIAGRAM */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Computing Maturity" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              From a Single Workstation to a Shared Supercomputer
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-end">
            {MATURITY_STAGES.map((item, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={item.stage}
                  type="button"
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  className={cn(
                    "relative text-left rounded-sm border p-6 sm:p-7 flex flex-col justify-between transition-all cursor-pointer",
                    item.heightClass,
                    isActive
                      ? "border-[#0284C7] bg-[#061527] text-white shadow-[0_18px_40px_-16px_rgba(1,49,99,0.28)]"
                      : "border-[#E2E8F0] bg-white hover:border-[#0284C7]/50"
                  )}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={cn(
                        "font-mono text-[11px] font-semibold uppercase tracking-[0.08em]",
                        isActive ? "text-[#00D4FF]" : "text-[#0284C7]"
                      )}
                    >
                      {item.stage}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-2 w-2 rounded-full",
                        isActive ? "bg-[#00D4FF]" : "bg-[#CBD5E1]"
                      )}
                    />
                  </div>
                  {/* Ascending progress bar */}
                  <div className="w-full h-1 bg-slate-200/40 mb-5 overflow-hidden">
                    <div
                      className={cn(
                        "h-full transition-all duration-300",
                        isActive
                          ? "bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                          : "bg-[#013163]/60"
                      )}
                      style={{ width: `${(idx + 1) * 25}%` }}
                    />
                  </div>
                  <div>
                    <h3
                      className={cn(
                        "text-[18.5px] font-medium leading-snug tracking-[-0.015em]",
                        isActive ? "text-white" : "text-[#0A2540]"
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-[13.5px] leading-[1.58]",
                        isActive ? "text-slate-300" : "text-[#475569]"
                      )}
                    >
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY THAT MAKES RESEARCH POSSIBLE */}
      <section
        id="research-infrastructure"
        className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Technology Stack" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Technology That Makes Research Possible
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0]">
            {RESEARCH_TECH.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.index}
                  className="group border-r border-b border-[#E2E8F0] p-7 sm:p-8 flex flex-col justify-between hover:bg-[#F6F9FC] transition-colors"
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
                    <h3 className="text-[19px] font-medium tracking-[-0.015em] text-[#0A2540]">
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

      {/* 7. RESEARCH WITHOUT INFRASTRUCTURE BARRIERS — Full-Width Contrasting 3-Column Band */}
      <section className="bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Key Advantages" dark />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
              Research Without Infrastructure Barriers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/15">
            {NO_BARRIERS.map((col) => (
              <div
                key={col.index}
                className="pt-8 pb-4 md:pr-8 md:border-r md:last:border-r-0 md:px-8 md:first:pl-0 border-white/12"
              >
                <span className="font-mono text-[11px] font-semibold text-[#00D4FF]">
                  {col.index}
                </span>
                <h3 className="mt-3 text-[21px] font-medium tracking-[-0.015em] text-white">
                  {col.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.62] text-slate-300">
                  {col.description}
                </p>
              </div>
            ))}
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
            Build an Environment Where Ideas Can Scale
          </h2>
          <p className="mt-3 text-[17px] font-medium text-[#7DD3FC]">
            Every major discovery begins with the ability to explore.
          </p>
          <p className="mt-3 text-[16px] leading-[1.62] text-slate-200 max-w-2xl mx-auto">
            Whether you are establishing your institution&rsquo;s first HPC
            cluster, expanding AI research capabilities or modernising academic
            IT infrastructure, TIS Labs can help you create the technology
            foundation for meaningful discovery.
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
              <span>Speak to Our Research Infrastructure Team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
