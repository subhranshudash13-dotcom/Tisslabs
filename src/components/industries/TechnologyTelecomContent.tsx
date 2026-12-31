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

const TECH_ECOSYSTEM = [
  {
    index: "01",
    title: "Enterprise IT",
    description:
      "Modernise internal IT infrastructure, consolidate resources and simplify enterprise infrastructure management.",
    image: "/images/industries/enterprise.jpg",
    span: "md:col-span-7",
  },
  {
    index: "02",
    title: "IT & Managed Service Providers",
    description:
      "Build scalable infrastructure platforms capable of supporting multiple customers, applications and service environments.",
    image: "/images/industries/datacenters.jpg",
    span: "md:col-span-5",
  },
  {
    index: "03",
    title: "Telecommunications",
    description:
      "Deploy reliable computing and storage infrastructure for network management, operational analytics and enterprise telecom applications.",
    image: "/images/industries/telecom.jpg",
    span: "md:col-span-5",
  },
  {
    index: "04",
    title: "Software & Technology Companies",
    description:
      "Create flexible computing environments for application development, testing, deployment and production workloads.",
    image: "/images/industries/ai-tech.jpg",
    span: "md:col-span-7",
  },
] as const;

const CHALLENGE_SOLUTION = [
  {
    challenge: "Fragmented infrastructure",
    approach: "Centralised computing and management",
  },
  {
    challenge: "Growing infrastructure costs",
    approach: "Resource consolidation and optimisation",
  },
  {
    challenge: "Increasing application workloads",
    approach: "Scalable computing architectures",
  },
  {
    challenge: "Vendor and platform complexity",
    approach: "Multi-vendor infrastructure integration",
  },
  {
    challenge: "Security and operational risks",
    approach: "Infrastructure audits and security assessments",
  },
  {
    challenge: "Limited internal IT resources",
    approach: "Managed infrastructure and technical support",
  },
] as const;

const SOLUTIONS = [
  {
    index: "01",
    title: "01 — Modernise Your Enterprise Infrastructure",
    description:
      "Replace fragmented and ageing infrastructure with scalable enterprise computing, storage and virtualisation platforms.",
    items: [
      "Server consolidation",
      "Infrastructure migration",
      "Enterprise computing",
      "Data centre modernisation",
      "Centralised management",
    ],
  },
  {
    index: "02",
    title: "02 — Create Your Own Private Cloud",
    description:
      "Build flexible private cloud environments that provide greater control over infrastructure, data and application workloads.",
    items: [
      "Private cloud deployment",
      "Virtual machine management",
      "Resource allocation",
      "Infrastructure consolidation",
      "Centralised administration",
    ],
  },
  {
    index: "03",
    title: "03 — Build AI-Ready Infrastructure",
    description:
      "Deploy accelerated computing environments capable of supporting artificial intelligence, machine learning and data-intensive technology workloads.",
    items: [
      "GPU computing",
      "AI model development infrastructure",
      "Data processing environments",
      "High-performance computing",
      "High-speed shared storage",
    ],
  },
  {
    index: "04",
    title: "04 — Simplify Infrastructure with Open Source",
    description:
      "Leverage enterprise-grade Linux and open-source technologies to create flexible, reliable and cost-efficient infrastructure environments.",
    items: [
      "Linux deployment and management",
      "Open-source infrastructure platforms",
      "Virtualisation technologies",
      "Workload management",
      "Infrastructure automation",
    ],
  },
  {
    index: "05",
    title: "05 — Strengthen Infrastructure Security",
    description:
      "Identify risks, assess existing infrastructure and improve the security posture of enterprise technology environments.",
    items: [
      "Information security audits",
      "Infrastructure assessments",
      "Access control reviews",
      "Security architecture",
      "Operational risk identification",
    ],
  },
  {
    index: "06",
    title: "06 — Extend Your Infrastructure Team",
    description:
      "Leverage managed infrastructure services and technical support to maintain critical systems without increasing internal operational complexity.",
    items: [
      "24×7 monitoring",
      "Incident management",
      "Preventive maintenance",
      "Performance optimisation",
      "Technical support",
    ],
  },
] as const;

const WORKLOAD_TILES = [
  {
    index: "01",
    title: "Application Development & Testing",
    description:
      "Flexible computing environments for development, testing and deployment.",
  },
  {
    index: "02",
    title: "Enterprise Virtualisation",
    description:
      "Centralised virtual infrastructure for applications and enterprise workloads.",
  },
  {
    index: "03",
    title: "AI & Data Processing",
    description:
      "Accelerated computing and storage for artificial intelligence and analytics.",
  },
  {
    index: "04",
    title: "Network Operations",
    description:
      "Infrastructure supporting network management and operational monitoring platforms.",
  },
  {
    index: "05",
    title: "Disaster Recovery",
    description:
      "Resilient infrastructure architectures for business continuity and data recovery.",
  },
  {
    index: "06",
    title: "Enterprise Data Management",
    description:
      "Scalable storage solutions for structured and unstructured organisational data.",
  },
] as const;

const TECH_CAPABILITIES = [
  { index: "01", label: "Enterprise Servers", icon: Server },
  { index: "02", label: "GPU & Accelerated Computing", icon: Activity },
  { index: "03", label: "High-Performance Computing", icon: Cpu },
  { index: "04", label: "Private Cloud Platforms", icon: Layers },
  { index: "05", label: "Enterprise Virtualisation", icon: Wrench },
  { index: "06", label: "Enterprise Storage", icon: Database },
  { index: "07", label: "Parallel File Systems", icon: RefreshCw },
  { index: "08", label: "Linux & Open-Source Technologies", icon: Terminal },
  { index: "09", label: "Infrastructure Monitoring", icon: ShieldCheck },
  { index: "10", label: "Information Security", icon: Lock },
] as const;

const NUMBERED_PILLARS = [
  {
    number: "01.",
    title: "Design for Your Workloads",
    description:
      "Infrastructure architectures based on performance, capacity, security and operational requirements.",
  },
  {
    number: "02.",
    title: "Integrate Across Technologies",
    description:
      "Bring together multiple hardware and software platforms into a cohesive enterprise environment.",
  },
  {
    number: "03.",
    title: "Support What Comes Next",
    description:
      "Maintain, optimise and expand your infrastructure as your business and technology requirements evolve.",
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

export function TechnologyTelecomContent() {
  return (
    <div className="overflow-x-clip">
      {/* 1. HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[480px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]"
        >
          <Image
            src="/images/industries/telecom.jpg"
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
            <SectionEyebrow label="Technology, IT & Telecommunications" dark />
            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-medium leading-[1.07] tracking-[-0.035em] text-white text-balance">
              Build the Infrastructure That Keeps the Digital World Running.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-2xl">
              From enterprise IT environments to data-intensive technology
              platforms, build infrastructure that delivers performance,
              flexibility and operational reliability at scale.
            </p>
            <p className="mt-3 text-[15px] leading-[1.6] text-slate-300/85 max-w-2xl">
              TIS Labs helps technology companies, IT service providers and
              telecommunications organisations modernise, deploy and manage the
              infrastructure behind their digital operations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#tech-solutions"
                className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
              >
                <span>Explore Technology Solutions</span>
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

      {/* 2. BUILT FOR AN INDUSTRY THAT NEVER STANDS STILL */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionEyebrow label="Overview" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Built for an Industry That Never Stands Still
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.68] text-[#334155]">
                <p>
                  Technology organisations are constantly balancing growing
                  workloads, infrastructure costs, security requirements and the
                  need to deliver services faster.
                </p>
                <p>
                  Traditional infrastructure approaches can limit agility,
                  create operational complexity and make it difficult to scale
                  efficiently.
                </p>
                <p className="text-[#475569]">
                  TIS Labs helps organisations bring together computing,
                  storage, virtualisation, networking and open-source
                  technologies into cohesive infrastructure environments
                  designed for continuous growth.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#E2E8F0] bg-[#0A2540]">
                <Image
                  src="/images/industries/enterprise-spotlight.jpg"
                  alt="Enterprise technology and telecom infrastructure"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INFRASTRUCTURE ACROSS THE TECHNOLOGY ECOSYSTEM — 4 Asymmetrical Cards */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Technology Ecosystem" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Infrastructure Across the Technology Ecosystem
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {TECH_ECOSYSTEM.map((card) => (
              <article
                key={card.index}
                className={cn(
                  "group relative overflow-hidden rounded-sm border border-[#E2E8F0] min-h-[270px] flex items-end bg-[#040D19]",
                  card.span
                )}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(min-width: 768px) 55vw, 100vw"
                  className="object-cover object-center opacity-50 transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#040D19]/95 via-[#040D19]/58 to-transparent"
                />
                <div className="relative z-10 p-7 sm:p-8 max-w-lg">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#00D4FF]">
                    {card.index}
                  </span>
                  <h3 className="mt-1.5 text-[23px] font-bold tracking-[-0.02em] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.58] text-slate-200/90">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CHALLENGE VS SOLUTION — Two-Column Matrix */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Operational Clarity" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              From Infrastructure Complexity to Operational Clarity
            </h2>
          </div>

          <div className="border border-[#E2E8F0] overflow-hidden">
            {/* Header row */}
            <div className="grid grid-cols-1 md:grid-cols-2 bg-[#061527] text-white">
              <div className="px-6 sm:px-8 py-4 border-b md:border-b-0 md:border-r border-white/12">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-300">
                  The Challenge
                </span>
              </div>
              <div className="px-6 sm:px-8 py-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#00D4FF]">
                  The TIS Labs Approach
                </span>
              </div>
            </div>

            {/* Paired rows */}
            <div className="divide-y divide-[#E2E8F0]">
              {CHALLENGE_SOLUTION.map((row, idx) => (
                <div
                  key={row.challenge}
                  className="grid grid-cols-1 md:grid-cols-2 hover:bg-[#F6F9FC] transition-colors"
                >
                  <div className="px-6 sm:px-8 py-5 flex items-center gap-4 md:border-r border-[#E2E8F0]">
                    <span className="font-mono text-[11px] font-semibold text-slate-400 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-[15px] text-[#475569]">
                      {row.challenge}
                    </span>
                  </div>
                  <div className="px-6 sm:px-8 py-5 flex items-center gap-3 bg-[#FAFBFD] md:bg-transparent">
                    <ArrowRight
                      className="h-4 w-4 text-[#0284C7] shrink-0"
                      strokeWidth={2}
                    />
                    <span className="text-[15px] font-medium text-[#0A2540]">
                      {row.approach}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY THAT ADAPTS TO YOUR BUSINESS — 01–06 */}
      <section
        id="tech-solutions"
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Solutions" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Technology That Adapts to Your Business
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SOLUTIONS.map((sol) => (
              <article
                key={sol.index}
                className="group relative rounded-sm border border-[#E2E8F0] bg-white p-7 sm:p-8 hover:border-[#0284C7]/50 transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#013163] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />
                <h3 className="text-[20px] sm:text-[21px] font-medium tracking-[-0.015em] text-[#0A2540]">
                  {sol.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                  {sol.description}
                </p>
                <ul className="mt-5 pt-4 border-t border-[#F1F5F9] grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DESIGNED FOR MODERN TECHNOLOGY WORKLOADS — Dark 6-Tile Band */}
      <section className="bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Modern Workloads" dark />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
              Designed for Modern Technology Workloads
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/12">
            {WORKLOAD_TILES.map((tile) => (
              <div
                key={tile.index}
                className="group border-r border-b border-white/12 p-7 hover:bg-white/[0.05] transition-colors flex flex-col justify-between min-h-[164px]"
              >
                <span className="font-mono text-[11px] font-semibold text-[#00D4FF]">
                  {tile.index}
                </span>
                <div className="mt-6">
                  <h3 className="text-[19px] font-medium text-white">
                    {tile.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.58] text-slate-300">
                    {tile.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. THE TIS LABS TECHNOLOGY APPROACH */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Approach" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                The TIS Labs Technology Approach
              </h2>
              <p className="mt-2.5 text-[16px] font-medium text-[#013163]">
                The right infrastructure is rarely built around a single
                technology.
              </p>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#475569]">
                We combine enterprise hardware, open-source platforms and
                infrastructure management technologies to create solutions
                aligned with your operational requirements.
              </p>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E2E8F0]">
            {TECH_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.index}
                  className="border-r border-b border-[#E2E8F0] p-5 flex flex-col justify-between min-h-[116px] hover:bg-[#F6F9FC] transition-colors"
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

      {/* 8. MORE THAN AN INFRASTRUCTURE DEPLOYMENT — 3 Large Numbered Pillars */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Partnership" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              More Than an Infrastructure Deployment
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#CBD5E1] gap-8 pt-10">
            {NUMBERED_PILLARS.map((pillar) => (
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

      {/* 9. FINAL CTA */}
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
            Make Infrastructure Your Competitive Advantage
          </h2>
          <p className="mt-3 text-[17px] font-medium text-[#7DD3FC]">
            Move faster. Operate smarter. Scale without unnecessary complexity.
          </p>
          <p className="mt-3 text-[16px] leading-[1.62] text-slate-200 max-w-2xl mx-auto">
            Whether you are modernising enterprise IT, building a private cloud,
            deploying AI infrastructure or extending your managed service
            capabilities, TIS Labs can help you create an infrastructure
            foundation built for what comes next.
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
