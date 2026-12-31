"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  ChevronDown,
  Clock,
  Cpu,
  Database,
  FlaskConical,
  FolderOpen,
  Gauge,
  HardDrive,
  History,
  Layers,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { StorageHeroVisual } from "./StorageHeroVisual";
import { cn } from "@/lib/utils";

const CAPABILITIES: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: HardDrive,
    title: "Enterprise Storage Infrastructure",
    description:
      "Design and deploy storage environments for critical enterprise applications and workloads.",
  },
  {
    icon: Gauge,
    title: "High-Performance Storage",
    description:
      "Build storage infrastructure capable of supporting demanding computing and data-intensive applications.",
  },
  {
    icon: Layers,
    title: "Parallel File Systems",
    description:
      "Enable scalable, high-throughput data access across distributed computing environments.",
  },
  {
    icon: History,
    title: "Backup & Recovery",
    description:
      "Protect critical data through structured backup and recovery architectures.",
  },
  {
    icon: RefreshCw,
    title: "Disaster Recovery",
    description:
      "Develop recovery environments that help restore business operations following infrastructure disruptions.",
  },
  {
    icon: ShieldCheck,
    title: "Business Continuity",
    description:
      "Strengthen infrastructure resilience and support continuity of critical business operations.",
  },
  {
    icon: Database,
    title: "Storage Migration",
    description:
      "Transition data and storage environments with careful planning and validation.",
  },
  {
    icon: TrendingUp,
    title: "Storage Optimization",
    description:
      "Improve storage performance, capacity utilization and operational efficiency.",
  },
] as const;

const SERVICES_LIST: readonly {
  icon: LucideIcon;
  name: string;
  description: string;
}[] = [
  {
    icon: FlaskConical,
    name: "Enterprise Storage Consulting",
    description: "Assess storage capacity, performance and architecture requirements.",
  },
  {
    icon: HardDrive,
    name: "Storage Infrastructure Deployment",
    description: "Deploy enterprise storage systems and environments.",
  },
  {
    icon: Network,
    name: "SAN Deployment",
    description: "Implement storage area network environments.",
  },
  {
    icon: FolderOpen,
    name: "NAS Deployment",
    description: "Deploy network-attached storage infrastructure.",
  },
  {
    icon: Layers,
    name: "Parallel File System Deployment",
    description: "Build distributed, high-performance file systems.",
  },
  {
    icon: Server,
    name: "Software-Defined Storage",
    description: "Implement software-driven storage architectures.",
  },
  {
    icon: Database,
    name: "Storage Migration",
    description: "Transition data between storage platforms.",
  },
  {
    icon: Gauge,
    name: "Storage Performance Optimization",
    description: "Improve storage throughput and resource utilization.",
  },
  {
    icon: History,
    name: "Backup Infrastructure Deployment",
    description: "Build structured data protection environments.",
  },
  {
    icon: ShieldCheck,
    name: "Disaster Recovery Deployment",
    description: "Implement infrastructure recovery environments.",
  },
  {
    icon: RefreshCw,
    name: "Data Replication Configuration",
    description: "Configure replication between storage environments.",
  },
  {
    icon: Wrench,
    name: "Storage Management & Support",
    description: "Maintain and support enterprise storage systems.",
  },
] as const;

const LANDSCAPE_CARDS: readonly {
  title: string;
  description: string;
  detail: string;
  icon: LucideIcon;
  gradient: string;
}[] = [
  {
    title: "Block Storage",
    description:
      "High-performance storage for databases, virtual machines and enterprise applications.",
    detail: "Databases · Virtual machines · Enterprise applications",
    icon: Database,
    gradient: "from-[#0284C7] via-[#0EA5E9] to-[#00D4FF]",
  },
  {
    title: "File Storage",
    description:
      "Shared file access for users, applications and enterprise environments.",
    detail: "Shared access · Users · Enterprise applications",
    icon: FolderOpen,
    gradient: "from-[#0F766E] via-[#0891B2] to-[#2DD4BF]",
  },
  {
    title: "Parallel File Systems",
    description:
      "Distributed data access for HPC, AI and computational workloads.",
    detail: "HPC · AI · Computational workloads",
    icon: Layers,
    gradient: "from-[#1B1C5E] via-[#4F46E5] to-[#0284C7]",
  },
  {
    title: "Backup & Archive",
    description:
      "Long-term data protection, retention and recovery environments.",
    detail: "Protection · Retention · Recovery",
    icon: History,
    gradient: "from-[#041223] via-[#013163] to-[#0284C7]",
  },
] as const;

const HPC_STORAGE_USES: readonly {
  icon: LucideIcon;
  title: string;
}[] = [
  { icon: Server, title: "HPC clusters" },
  { icon: Cpu, title: "AI and GPU infrastructure" },
  { icon: FlaskConical, title: "Scientific research" },
  { icon: Activity, title: "Engineering simulations" },
  { icon: BrainCircuit, title: "Machine learning workloads" },
  { icon: Database, title: "Large-scale data processing" },
] as const;

const BC_PILLARS: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
  wide?: boolean;
}[] = [
  {
    icon: History,
    title: "Backup & Data Protection",
    description:
      "Establish structured backup policies, retention requirements and recovery processes.",
  },
  {
    icon: RefreshCw,
    title: "Data Replication",
    description:
      "Maintain copies of critical data across appropriate infrastructure environments.",
  },
  {
    icon: Server,
    title: "Disaster Recovery Infrastructure",
    description: "Build recovery environments aligned with business priorities.",
  },
  {
    icon: Clock,
    title: "Recovery Planning",
    description:
      "Define recovery objectives, responsibilities and restoration procedures.",
    wide: true,
  },
  {
    icon: ShieldCheck,
    title: "Recovery Testing",
    description:
      "Validate recovery procedures through planned testing and infrastructure exercises.",
    wide: true,
  },
] as const;

const APPROACH_STEPS = [
  {
    step: "01",
    title: "01 — Assess",
    description:
      "Understand data growth, workload requirements and existing storage infrastructure.",
  },
  {
    step: "02",
    title: "02 — Architect",
    description:
      "Design the right combination of storage, backup and recovery technologies.",
  },
  {
    step: "03",
    title: "03 — Implement",
    description: "Deploy and integrate storage infrastructure with enterprise systems.",
  },
  {
    step: "04",
    title: "04 — Validate",
    description: "Evaluate performance, data accessibility and recovery procedures.",
  },
  {
    step: "05",
    title: "05 — Optimize",
    description:
      "Improve capacity planning, performance and operational resilience.",
  },
] as const;

const TECH_ECOSYSTEM: readonly {
  name: string;
  logo?: string;
  color: string;
  icon: LucideIcon;
}[] = [
  {
    name: "Dell Technologies Storage",
    logo: "/images/partners/dell-emc.svg",
    color: "bg-[#0284C7]",
    icon: HardDrive,
  },
  {
    name: "HPE Storage",
    logo: "/images/partners/hpe.svg",
    color: "bg-[#059669]",
    icon: Server,
  },
  {
    name: "NetApp",
    logo: "/images/tech/netapp.svg",
    color: "bg-[#0284C7]",
    icon: Database,
  },
  {
    name: "IBM Storage",
    logo: "/images/tech/ibm.svg",
    color: "bg-[#054ADA]",
    icon: HardDrive,
  },
  { name: "Pure Storage", color: "bg-[#EA580C]", icon: Sparkles },
  {
    name: "Veeam",
    logo: "/images/tech/veeam.svg",
    color: "bg-[#059669]",
    icon: ShieldCheck,
  },
  { name: "Veritas", color: "bg-[#DC2626]", icon: History },
  { name: "Lustre", color: "bg-[#00527A]", icon: Layers },
  { name: "BeeGFS", color: "bg-[#0F766E]", icon: Database },
  { name: "IBM Storage Scale", color: "bg-[#1B1C5E]", icon: HardDrive },
] as const;

const WHY_TIS: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
  wide?: boolean;
}[] = [
  {
    icon: Gauge,
    title: "Performance-driven architecture",
    description:
      "We design storage around actual workload and application requirements.",
  },
  {
    icon: Network,
    title: "Integrated infrastructure knowledge",
    description:
      "We understand how storage interacts with compute, networking, cloud and application environments.",
  },
  {
    icon: Cpu,
    title: "High-performance computing expertise",
    description:
      "We consider the unique storage demands of HPC and AI workloads.",
  },
  {
    icon: ShieldCheck,
    title: "Resilience by design",
    description:
      "Availability, data protection and recovery are considered throughout the architecture.",
    wide: true,
  },
  {
    icon: TrendingUp,
    title: "Scalable technology choices",
    description:
      "We help organizations build environments that can evolve with data growth.",
    wide: true,
  },
] as const;

const INDUSTRIES: readonly {
  name: string;
  href: string;
  image: string;
}[] = [
  {
    name: "Government & Public Sector",
    href: "/industries/government-public-sector",
    image: "/images/industries/government.jpg",
  },
  {
    name: "Banking & Financial Services",
    href: "/industries#banking-financial-services",
    image: "/images/industries/bfsi.jpg",
  },
  {
    name: "Manufacturing & Industrial",
    href: "/industries/manufacturing",
    image: "/images/industries/manufacturing.jpg",
  },
  {
    name: "Research & Education",
    href: "/industries/research-education",
    image: "/images/industries/research.jpg",
  },
  {
    name: "Healthcare & Life Sciences",
    href: "/industries/healthcare-life-sciences",
    image: "/images/industries/healthcare.jpg",
  },
  {
    name: "Technology, IT & Telecommunications",
    href: "/industries/technology-it-telecom",
    image: "/images/industries/telecom.jpg",
  },
  {
    name: "Energy & Utilities",
    href: "/industries/energy-utilities",
    image: "/images/industries/energy.jpg",
  },
  {
    name: "Data Centers & Cloud Service Providers",
    href: "/industries/data-centers-cloud-providers",
    image: "/images/industries/datacenters.jpg",
  },
] as const;

const FAQS = [
  {
    q: "Does TIS Labs provide enterprise storage deployment?",
    a: "Yes. TIS Labs supports the design, deployment, integration and management of enterprise storage infrastructure.",
  },
  {
    q: "Can TIS Labs deploy parallel file systems?",
    a: "Yes. Parallel file systems can be designed for HPC, AI and other compatible high-performance workloads.",
  },
  {
    q: "Can existing storage infrastructure be migrated?",
    a: "Yes. Storage migration can be planned around data dependencies, workload requirements and operational constraints.",
  },
  {
    q: "Does TIS Labs provide disaster recovery solutions?",
    a: "Yes. We help organizations design recovery environments, replication strategies and recovery procedures.",
  },
  {
    q: "Can TIS Labs optimize existing storage infrastructure?",
    a: "Yes. We can evaluate storage performance, capacity utilization and infrastructure configurations to identify improvements.",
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
    <div className="flex items-center gap-2.5 mb-3">
      <span
        aria-hidden="true"
        className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
      />
      <span
        className={cn(
          "font-sans text-[12.5px] font-semibold tracking-[0.02em]",
          dark ? "text-[#00D4FF]" : "text-[#0284C7]"
        )}
      >
        {label}
      </span>
    </div>
  );
}

const APPROACH_MS = 3800;

export function EnterpriseStorageContent() {
  const [activeLandscape, setActiveLandscape] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [stagePaused, setStagePaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    if (stagePaused || reduced) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % APPROACH_STEPS.length);
    }, APPROACH_MS);
    return () => window.clearInterval(timer);
  }, [stagePaused, reduced]);

  return (
    <div className="bg-white overflow-x-clip">
      {/* 1. HERO — Stripe Issuing-Inspired Popping Card Stack */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[calc(100svh-4rem)] lg:max-h-[700px] flex items-center">
        {/* Vibrant cool-spectrum ambient mesh */}
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { scale: [1, 1.1, 1], x: [0, 18, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-[8%] h-[440px] w-[540px] rounded-full bg-[#0284C7]/28 blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { scale: [1, 1.08, 1], x: [0, -18, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 left-[6%] h-[400px] w-[500px] rounded-full bg-[#0F766E]/28 blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { opacity: [0.22, 0.42, 0.22] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-[6%] right-[22%] h-[300px] w-[360px] rounded-full bg-[#4F46E5]/28 blur-[110px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-12 sm:py-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-sans text-[13px] font-medium text-slate-300 hover:text-[#00D4FF] transition-colors mb-7"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span>Back to Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <SectionEyebrow
                label="ENTERPRISE STORAGE & BUSINESS CONTINUITY"
                dark
              />
              <h1 className="font-display text-[38px] sm:text-[50px] lg:text-[56px] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                Your data. Always within reach.
              </h1>
              <p className="mt-5 font-sans text-[16px] sm:text-[18px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Build scalable storage infrastructure and resilient recovery
                environments that keep your critical data protected, accessible
                and ready for what comes next.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact-us#contact-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.48)] hover:bg-[#E0F2FE] transition-all"
                >
                  <span>Talk to a Storage Expert</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </Link>
                <Link
                  href="/contact-us#contact-form"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.08] backdrop-blur-md px-6 py-3 font-sans text-[14.5px] font-medium text-white hover:bg-white/[0.16] transition-colors"
                >
                  <span>Request a Proposal</span>
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <StorageHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION — Editorial Split + Storage Photo */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-5"
            >
              <div>
                <SectionEyebrow label="Introduction" />
                <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                  Data is only valuable when it is available.
                </h2>
              </div>
              <div className="space-y-4 font-sans text-[15.5px] leading-[1.68] text-[#334155]">
                <p>
                  Enterprise data continues to grow in volume, complexity and
                  importance. Traditional storage environments can struggle to
                  keep pace with demanding workloads, increasing capacity
                  requirements and evolving business expectations.
                </p>
                <p>
                  TIS Labs helps organizations build storage infrastructure that
                  balances performance, scalability, availability and
                  operational efficiency.
                </p>
                <p className="text-[#475569]">
                  From enterprise storage systems to high-performance parallel
                  file systems and disaster recovery environments, we design
                  solutions around how your organization creates, accesses and
                  protects data.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#041223] shadow-[0_26px_60px_-24px_rgba(1,49,99,0.22)]">
                <Image
                  src="/images/services/storage.jpg"
                  alt="Enterprise storage arrays and data center continuity systems"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#040D19]/42 via-transparent to-[#14B8A6]/12"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. OUR CAPABILITIES — Balanced 4×2 Popping Cards */}
      <section className="relative overflow-hidden bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Our Capabilities" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              More than a place to store data.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.article
                  key={cap.title}
                  initial={reduced ? undefined : { opacity: 0, y: 24, scale: 0.94 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 22,
                    delay: idx * 0.045,
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_12px_30px_-22px_rgba(10,37,64,0.14)] hover:border-[#0284C7]/45 hover:-translate-y-1 hover:shadow-[0_24px_50px_-22px_rgba(2,132,199,0.22)] transition-all duration-300"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EFF8FF] to-[#ECFDF5] text-[#0284C7] group-hover:from-[#013163] group-hover:to-[#0891B2] group-hover:text-white transition-all duration-300">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-[17.5px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 font-sans text-[13.5px] leading-[1.58] text-[#475569]">
                    {cap.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES — Modular 3×4 Directory */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Our Services" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Storage solutions for every enterprise workload.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {SERVICES_LIST.map((row, idx) => {
              const Icon = row.icon;
              return (
                <motion.div
                  key={row.name}
                  initial={reduced ? undefined : { opacity: 0, y: 14 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.34, delay: (idx % 6) * 0.04 }}
                  className="group flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-5 hover:border-[#0284C7]/45 hover:bg-white hover:shadow-[0_14px_32px_-20px_rgba(1,49,99,0.18)] transition-all duration-300"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#013163] group-hover:border-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0891B2] group-hover:text-white transition-all">
                    <Icon className="h-4 w-4" strokeWidth={1.85} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[15.5px] font-semibold tracking-[-0.01em] text-[#0A2540]">
                      {row.name}
                    </h3>
                    <p className="mt-1 font-sans text-[13.5px] leading-[1.52] text-[#475569]">
                      {row.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. THE ENTERPRISE STORAGE LANDSCAPE — 4 Interactive Popping Expanding Cards */}
      <section className="bg-[#040D19] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="The Enterprise Storage Landscape" dark />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
              Different workloads. Different storage needs.
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 min-h-[260px]">
            {LANDSCAPE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const isExpanded = activeLandscape === idx;
              return (
                <motion.button
                  key={card.title}
                  type="button"
                  layout
                  onClick={() => setActiveLandscape(idx)}
                  onMouseEnter={() => setActiveLandscape(idx)}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  className={cn(
                    "relative overflow-hidden rounded-2xl border p-6 text-left flex flex-col justify-between cursor-pointer transition-shadow duration-300",
                    isExpanded
                      ? "lg:flex-[2.2] border-white/40 shadow-[0_28px_64px_-22px_rgba(0,212,255,0.38)]"
                      : "lg:flex-1 border-white/15 bg-white/[0.04] hover:border-white/30"
                  )}
                >
                  {/* Full-color Stripe Issuing gradient surface when expanded */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 bg-gradient-to-br transition-opacity duration-300",
                      card.gradient,
                      isExpanded ? "opacity-100" : "opacity-0"
                    )}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl transition-colors",
                        isExpanded
                          ? "bg-white/20 text-white backdrop-blur-sm"
                          : "bg-white/[0.06] text-[#7DD3FC]"
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors",
                        isExpanded ? "bg-white" : "bg-white/25"
                      )}
                    />
                  </div>

                  <div className="relative z-10 mt-8">
                    <h3 className="font-display text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-white">
                      {card.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 font-sans text-[14px] leading-[1.58] transition-colors",
                        isExpanded ? "text-white/95" : "text-slate-300"
                      )}
                    >
                      {card.description}
                    </p>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.p
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="mt-4 pt-3 border-t border-white/25 font-sans text-[12.5px] font-semibold text-white"
                        >
                          {card.detail}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. HIGH-PERFORMANCE STORAGE FOR HPC & AI */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#041223] via-[#013163] to-[#1B1C5E] text-white border-b border-white/10 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[10%] h-[320px] w-[420px] rounded-full bg-[#00D4FF]/20 blur-[120px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <SectionEyebrow label="High-Performance Storage for HPC & AI" dark />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
                Because compute is only as fast as its access to data.
              </h2>
              <p className="font-sans text-[15.5px] sm:text-[16.5px] leading-[1.66] text-slate-200/92">
                High-performance computing and AI workloads place unique demands
                on storage infrastructure. Processing large datasets requires
                more than capacity — it requires throughput, low latency and
                efficient access across multiple computing nodes.
              </p>
              <p className="font-sans text-[14.5px] font-medium text-[#7DD3FC]">
                TIS Labs helps organizations build storage environments designed for:
              </p>
              <p className="font-sans text-[15px] leading-[1.62] text-slate-300">
                Our approach considers the entire data path, from storage
                architecture and networking to compute infrastructure.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {HPC_STORAGE_USES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={reduced ? undefined : { opacity: 0, scale: 0.94, y: 14 }}
                    whileInView={reduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ type: "spring", stiffness: 250, damping: 22, delay: idx * 0.05 }}
                    className="group flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md px-5 py-4 hover:border-[#00D4FF]/55 hover:bg-white/[0.10] transition-all"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00D4FF]/15 text-[#00D4FF] group-hover:bg-[#00D4FF] group-hover:text-[#040D19] transition-colors">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                    </span>
                    <span className="font-display text-[15px] font-semibold text-white">
                      {item.title}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. BUSINESS CONTINUITY & DISASTER RECOVERY — Balanced 5-Card Bento */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Business Continuity & Disaster Recovery" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Plan for disruption. Build for recovery.
            </h2>
            <p className="mt-3.5 font-sans text-[15.5px] leading-[1.64] text-[#475569]">
              Unexpected infrastructure failures, cyber incidents and operational
              disruptions can affect access to critical business data. A
              well-designed business continuity strategy helps organizations
              prepare for these events and restore essential operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {BC_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.title}
                  initial={reduced ? undefined : { opacity: 0, y: 20, scale: 0.96 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ type: "spring", stiffness: 240, damping: 22, delay: idx * 0.05 }}
                  className={cn(
                    "group rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-[0_12px_28px_-22px_rgba(10,37,64,0.14)] hover:border-[#0891B2]/45 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-22px_rgba(8,145,178,0.22)] transition-all duration-300",
                    pillar.wide ? "md:col-span-3" : "md:col-span-2"
                  )}
                >
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#ECFDF5] to-[#EFF8FF] text-[#0891B2] group-hover:from-[#0F766E] group-hover:to-[#0284C7] group-hover:text-white transition-all">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-[18.5px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-[#475569]">
                    {pillar.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. UNDERSTANDING RECOVERY OBJECTIVES — Contrasting RPO & RTO Cards + Timeline */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Understanding Recovery Objectives" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540] text-balance">
              How much can you afford to lose? How long can you afford to wait?
            </h2>
          </div>

          {/* Two Contrasting Popping Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, x: -16, scale: 0.96 }}
              whileInView={reduced ? undefined : { opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              className="relative overflow-hidden rounded-3xl border border-[#99DDFB] bg-gradient-to-br from-[#EAF6FE] via-[#F0F9FF] to-[#ECFEFF] p-8 sm:p-9 shadow-[0_24px_56px_-24px_rgba(2,132,199,0.28)]"
            >
              <span className="inline-flex rounded-full bg-[#0284C7] px-3.5 py-1 font-sans text-[12px] font-semibold text-white mb-5">
                RPO
              </span>
              <h3 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.025em] text-[#0A2540]">
                Recovery Point Objective
              </h3>
              <p className="mt-3 font-sans text-[15.5px] leading-[1.64] text-[#334155]">
                The maximum acceptable amount of data loss, measured in time.
              </p>
              <p className="mt-5 pt-4 border-t border-[#BAE6FD] font-sans text-[14px] font-medium text-[#013163]">
                Example: How much recent data could your organization afford to lose?
              </p>
            </motion.div>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, x: 16, scale: 0.96 }}
              whileInView={reduced ? undefined : { opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 240, damping: 24, delay: 0.08 }}
              className="relative overflow-hidden rounded-3xl border border-[#123D66] bg-gradient-to-br from-[#041223] via-[#013163] to-[#1B1C5E] p-8 sm:p-9 text-white shadow-[0_24px_56px_-24px_rgba(4,18,35,0.55)]"
            >
              <span className="inline-flex rounded-full bg-[#00D4FF] px-3.5 py-1 font-sans text-[12px] font-semibold text-[#041223] mb-5">
                RTO
              </span>
              <h3 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.025em] text-white">
                Recovery Time Objective
              </h3>
              <p className="mt-3 font-sans text-[15.5px] leading-[1.64] text-slate-200">
                The target time within which critical services should be restored.
              </p>
              <p className="mt-5 pt-4 border-t border-white/15 font-sans text-[14px] font-medium text-[#7DD3FC]">
                Example: How long can your business operate without a critical system?
              </p>
            </motion.div>
          </div>

          {/* Visual Recovery Timeline */}
          <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6 sm:p-8">
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-[#0284C7] shrink-0" />
                <div className="h-[3px] flex-1 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]" />
                <span className="rounded-full bg-[#EFF8FF] border border-[#BAE6FD] px-3 py-1 font-sans text-[12px] font-semibold text-[#0284C7] shrink-0">
                  RPO
                </span>
              </div>

              <div className="flex items-center justify-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0A2540]" />
                <span className="font-display text-[13.5px] font-bold text-[#0A2540]">
                  Disruption
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#041223] px-3 py-1 font-sans text-[12px] font-semibold text-[#00D4FF] shrink-0">
                  RTO
                </span>
                <div className="h-[3px] flex-1 rounded-full bg-gradient-to-r from-[#013163] to-[#14B8A6]" />
                <span className="h-3 w-3 rounded-full bg-[#14B8A6] shrink-0" />
              </div>
            </div>

            <p className="mt-6 text-center font-sans text-[14.5px] text-[#475569]">
              We help organizations align storage, backup and recovery
              architecture with appropriate recovery objectives.
            </p>
          </div>
        </div>
      </section>

      {/* 9. OUR APPROACH — Horizontal 5-Stage Journey */}
      <section
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20"
        onMouseEnter={() => setStagePaused(true)}
        onMouseLeave={() => setStagePaused(false)}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Our Approach" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Designed for performance. Prepared for disruption.
            </h2>
          </div>

          <div className="relative hidden lg:block mb-5 px-[10%]">
            <div className="h-[2px] w-full rounded-full bg-[#DCE6F0] overflow-hidden">
              <motion.div
                initial={false}
                animate={{
                  width: `${(activeStage / (APPROACH_STEPS.length - 1)) * 100}%`,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
              />
            </div>
            <div className="absolute inset-x-[10%] top-1/2 -translate-y-1/2 flex justify-between">
              {APPROACH_STEPS.map((stage, idx) => {
                const isActive = idx === activeStage;
                const isPast = idx < activeStage;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    aria-label={stage.title}
                    className={cn(
                      "h-3 w-3 rounded-full ring-4 ring-[#F6F9FC] transition-all cursor-pointer",
                      isActive
                        ? "bg-[#0891B2] scale-125 shadow-[0_0_12px_rgba(8,145,178,0.55)]"
                        : isPast
                          ? "bg-[#0284C7]"
                          : "bg-[#CBD5E1]"
                    )}
                  />
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {APPROACH_STEPS.map((stage, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border p-5 text-left flex flex-col justify-between transition-all duration-300 cursor-pointer",
                    isActive
                      ? "border-[#0891B2]/45 bg-white shadow-[0_22px_48px_-22px_rgba(8,145,178,0.22)] -translate-y-1"
                      : "border-[#E2E8F0] bg-white/80 hover:border-[#CBD5E1] hover:bg-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="storage-approach-top-beam"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
                    />
                  )}
                  <div>
                    <h3 className="font-display text-[17.5px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-[13.5px] leading-[1.58] text-[#475569]">
                      {stage.description}
                    </p>
                  </div>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#E8F3FB]"
                    >
                      <motion.span
                        key={`${activeStage}-${stagePaused ? "p" : "r"}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={
                          stagePaused || reduced
                            ? { duration: 0.2 }
                            : { duration: APPROACH_MS / 1000, ease: "linear" }
                        }
                        className="block h-full w-full origin-left bg-gradient-to-r from-[#0284C7] to-[#14B8A6]"
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. TECHNOLOGY ECOSYSTEM — Balanced 5×2 Logo Grid */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                The right storage technology for the right workload.
              </h2>
              <p className="mt-3 font-sans text-[15.5px] leading-[1.6] text-[#475569]">
                Our approach accommodates enterprise storage and data protection
                technologies, including:
              </p>
            </div>
            <Link
              href="/ecosystem"
              className="group shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 font-sans text-[14px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(2,132,199,0.55)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
            >
              <span>Explore Our Ecosystem</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.9}
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {TECH_ECOSYSTEM.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="flex h-[84px] items-center justify-center gap-2.5 rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 hover:border-[#0284C7]/45 hover:bg-white hover:shadow-[0_12px_28px_-18px_rgba(1,49,99,0.16)] transition-all"
                >
                  {tech.logo ? (
                    <Image
                      src={tech.logo}
                      alt={tech.name}
                      width={120}
                      height={34}
                      unoptimized
                      className="h-6.5 w-auto object-contain shrink-0"
                    />
                  ) : (
                    <>
                      <span
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white",
                          tech.color
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
                      </span>
                      <span className="font-display text-[13.5px] font-semibold text-[#0A2540] text-center leading-tight">
                        {tech.name}
                      </span>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-5 font-sans text-[12px] text-[#64748B]">
            Technology names are indicative and do not imply formal partnerships.
          </p>
        </div>
      </section>

      {/* 11. WHY TIS LABS — Balanced 5-Card Bento */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Why TIS Labs" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Storage expertise with an infrastructure-wide perspective.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {WHY_TIS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={reduced ? undefined : { opacity: 0, y: 18, scale: 0.96 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: "spring", stiffness: 240, damping: 22, delay: idx * 0.05 }}
                  className={cn(
                    "group rounded-2xl border border-[#E2E8F0] bg-white p-7 hover:border-[#0284C7]/45 hover:shadow-[0_20px_46px_-22px_rgba(1,49,99,0.18)] transition-all duration-300",
                    item.wide ? "md:col-span-3" : "md:col-span-2"
                  )}
                >
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EFF8FF] to-[#ECFDF5] text-[#0284C7] group-hover:from-[#013163] group-hover:to-[#0891B2] group-hover:text-white transition-all">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-[18.5px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-[#475569]">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. INDUSTRIES WE SERVE — Full 4×2 Photo Grid */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Industries We Serve" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                Protecting the data behind critical operations.
              </h2>
            </div>
            <Link
              href="/industries"
              className="group shrink-0 inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 font-sans text-[14px] font-medium text-[#0A2540] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
            >
              <span>Explore Industries</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.85}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.name}
                href={ind.href}
                className="group relative overflow-hidden rounded-xl border border-[#CBD5E1]/70 bg-[#041223] h-[152px] flex items-end shadow-[0_12px_28px_-18px_rgba(10,37,64,0.34)] hover:border-[#0891B2]/70 transition-all duration-300"
              >
                <Image
                  src={ind.image}
                  alt={ind.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.07]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#040D19]/92 via-[#041326]/42 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />
                <div className="relative z-10 flex w-full items-center justify-between gap-2 p-4">
                  <span className="font-display text-[14.5px] font-semibold text-white leading-snug">
                    {ind.name}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-white/70 group-hover:text-[#00D4FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    strokeWidth={1.9}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ — Smooth Accordion */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-8">
          <div className="mb-10 text-center">
            <div className="inline-flex justify-center">
              <SectionEyebrow label="FAQ" />
            </div>
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Frequently asked questions.
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-colors",
                    isOpen
                      ? "border-[#0284C7]/45 bg-white shadow-sm"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-[16px] font-semibold text-[#0A2540]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4.5 w-4.5 text-[#0284C7] shrink-0 transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                      strokeWidth={2}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 font-sans text-[15px] leading-[1.64] text-[#475569] pr-12">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. FINAL CTA — Vibrant Full-Color Mesh + Frosted Action Panel */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[420px] sm:min-h-[460px] flex items-center">
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, 30, -14, 0], y: [0, -18, 12, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-[10%] h-[380px] w-[520px] rounded-full bg-[#0284C7]/30 blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, -24, 16, 0], y: [0, 18, -14, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 left-[12%] h-[360px] w-[480px] rounded-full bg-[#14B8A6]/24 blur-[120px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <SectionEyebrow label="BUILT FOR WHAT MATTERS" dark />
              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Keep your business moving. No matter what.
              </h2>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Build storage infrastructure that performs when you need it and
                recovers when it matters.
              </p>
            </motion.div>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5 lg:flex lg:justify-end"
            >
              <div className="relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/18 bg-[#041326]/65 backdrop-blur-xl p-6 sm:p-7 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.72)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
                />
                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact-us#contact-form"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)] hover:bg-[#E0F2FE] transition-all"
                  >
                    <span>Talk to a Storage Expert</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </Link>
                  <Link
                    href="/contact-us#contact-form"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.08] px-6 py-3.5 font-sans text-[14.5px] font-medium text-white hover:bg-white/[0.16] transition-all"
                  >
                    <span>Request a Proposal</span>
                    <ArrowRight
                      className="h-4 w-4 opacity-80 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={1.9}
                    />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
