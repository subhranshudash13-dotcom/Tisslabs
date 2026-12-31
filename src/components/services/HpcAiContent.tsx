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
  BarChart3,
  BrainCircuit,
  ChevronDown,
  CloudLightning,
  Cpu,
  Database,
  Dna,
  Factory,
  FlaskConical,
  Gauge,
  Globe2,
  HardDrive,
  Layers,
  Network,
  RefreshCw,
  Server,
  Sparkles,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { HpcHeroVisual } from "./HpcHeroVisual";
import { cn } from "@/lib/utils";

const CAPABILITIES: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Server,
    title: "High-Performance Computing",
    description:
      "Build computing clusters designed for scientific research, simulations and computationally intensive applications.",
  },
  {
    icon: BrainCircuit,
    title: "AI & GPU Infrastructure",
    description:
      "Deploy accelerated computing environments for AI model training, inference and data processing.",
  },
  {
    icon: Layers,
    title: "HPC Cluster Deployment",
    description:
      "Design and implement integrated compute, networking and storage environments.",
  },
  {
    icon: Workflow,
    title: "Workload Management & Scheduling",
    description:
      "Optimize computing resource allocation across users, applications and workloads.",
  },
  {
    icon: Network,
    title: "High-Speed Networking",
    description:
      "Build low-latency connectivity environments for distributed computing.",
  },
  {
    icon: HardDrive,
    title: "High-Performance Storage",
    description:
      "Enable fast, scalable data access through enterprise and parallel file system technologies.",
  },
  {
    icon: Gauge,
    title: "HPC Performance Optimization",
    description:
      "Improve infrastructure efficiency, workload execution and resource utilization.",
  },
  {
    icon: Activity,
    title: "Cluster Management",
    description:
      "Maintain and manage complex computing environments throughout their lifecycle.",
  },
] as const;

const SERVICES_LIST: readonly {
  icon: LucideIcon;
  name: string;
  description: string;
}[] = [
  {
    icon: FlaskConical,
    name: "HPC Infrastructure Consulting",
    description: "Assess workload and computational requirements.",
  },
  {
    icon: Layers,
    name: "HPC Cluster Design & Deployment",
    description: "Architect and deploy integrated computing clusters.",
  },
  {
    icon: Cpu,
    name: "GPU Infrastructure Deployment",
    description: "Build accelerated computing environments.",
  },
  {
    icon: BrainCircuit,
    name: "AI Infrastructure Deployment",
    description: "Implement infrastructure for AI workloads.",
  },
  {
    icon: Server,
    name: "Compute Node Configuration",
    description: "Configure CPU and GPU computing resources.",
  },
  {
    icon: Workflow,
    name: "HPC Workload Management",
    description: "Implement workload scheduling and resource management.",
  },
  {
    icon: Network,
    name: "High-Speed Network Configuration",
    description: "Configure low-latency cluster connectivity.",
  },
  {
    icon: HardDrive,
    name: "Parallel File System Deployment",
    description: "Enable scalable, high-performance data access.",
  },
  {
    icon: RefreshCw,
    name: "HPC Cluster Migration",
    description: "Transition existing HPC environments.",
  },
  {
    icon: Gauge,
    name: "Cluster Performance Optimization",
    description: "Improve computing efficiency and performance.",
  },
  {
    icon: TrendingUp,
    name: "HPC Cluster Upgrades",
    description: "Modernize existing computing infrastructure.",
  },
  {
    icon: Activity,
    name: "HPC Cluster Management",
    description: "Support ongoing cluster operations.",
  },
] as const;

const ANATOMY_LAYERS: readonly {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}[] = [
  {
    title: "Compute",
    description: "CPU and GPU resources designed around computational workloads.",
    icon: Cpu,
    accent: "from-[#00D4FF] to-[#0284C7]",
  },
  {
    title: "Networking",
    description:
      "High-bandwidth, low-latency communication between computing resources.",
    icon: Network,
    accent: "from-[#38BDF8] to-[#2563EB]",
  },
  {
    title: "Storage",
    description: "Fast and scalable storage for data-intensive applications.",
    icon: HardDrive,
    accent: "from-[#6366F1] to-[#4F46E5]",
  },
  {
    title: "Software",
    description: "Operating systems, workload schedulers and management platforms.",
    icon: Layers,
    accent: "from-[#4F46E5] to-[#31337C]",
  },
] as const;

const AI_FOUNDATIONS: readonly {
  icon: LucideIcon;
  title: string;
}[] = [
  { icon: BrainCircuit, title: "AI model training" },
  { icon: Cpu, title: "AI inference" },
  { icon: Workflow, title: "Machine learning workloads" },
  { icon: Layers, title: "Deep learning environments" },
  { icon: Database, title: "Data processing and analytics" },
  { icon: Sparkles, title: "Generative AI infrastructure" },
] as const;

const WORKLOADS: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: FlaskConical,
    title: "Scientific Research",
    description: "Computational research, simulations and scientific modeling.",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description: "AI training, inference and accelerated computing.",
  },
  {
    icon: Factory,
    title: "Engineering & Manufacturing",
    description: "Computational engineering and product simulations.",
  },
  {
    icon: BarChart3,
    title: "Financial Computing",
    description: "Quantitative analysis and computational modeling.",
  },
  {
    icon: Dna,
    title: "Life Sciences",
    description: "Bioinformatics, genomic analysis and computational research.",
  },
  {
    icon: CloudLightning,
    title: "Environmental Research",
    description: "Climate modeling and large-scale environmental simulations.",
  },
] as const;

const APPROACH_STEPS = [
  {
    step: "01",
    title: "01 — Understand the workload",
    description:
      "Evaluate applications, computational requirements and data dependencies.",
  },
  {
    step: "02",
    title: "02 — Architect the infrastructure",
    description:
      "Design the right balance of compute, GPU, networking and storage resources.",
  },
  {
    step: "03",
    title: "03 — Build the cluster",
    description: "Deploy and integrate the complete computing environment.",
  },
  {
    step: "04",
    title: "04 — Validate performance",
    description: "Evaluate infrastructure behavior against workload requirements.",
  },
  {
    step: "05",
    title: "05 — Manage and optimize",
    description: "Maintain and improve infrastructure efficiency as demands grow.",
  },
] as const;

const TECH_ECOSYSTEM: readonly {
  name: string;
  logo?: string;
  color: string;
  icon: LucideIcon;
}[] = [
  {
    name: "NVIDIA",
    logo: "/images/tech/nvidia.svg",
    color: "bg-[#76B900]",
    icon: Cpu,
  },
  { name: "AMD", color: "bg-[#0A2540]", icon: Cpu },
  { name: "Intel", color: "bg-[#0071C5]", icon: Server },
  { name: "Slurm", color: "bg-[#013163]", icon: Workflow },
  { name: "OpenPBS", color: "bg-[#0284C7]", icon: Layers },
  {
    name: "Kubernetes",
    logo: "/images/tech/kubernetes.svg",
    color: "bg-[#326CE5]",
    icon: Layers,
  },
  { name: "InfiniBand", color: "bg-[#1B1C5E]", icon: Network },
  { name: "Lustre", color: "bg-[#00527A]", icon: HardDrive },
  { name: "BeeGFS", color: "bg-[#0F766E]", icon: Database },
  {
    name: "IBM Storage Scale",
    logo: "/images/tech/ibm.svg",
    color: "bg-[#054ADA]",
    icon: HardDrive,
  },
] as const;

const WHY_TIS: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
  wide?: boolean;
}[] = [
  {
    icon: Layers,
    title: "Integrated infrastructure expertise",
    description:
      "We bring compute, networking, storage and system infrastructure together.",
  },
  {
    icon: Gauge,
    title: "Workload-driven architecture",
    description: "Infrastructure is designed around computational requirements.",
  },
  {
    icon: Globe2,
    title: "Open technology ecosystem",
    description: "We focus on interoperability and flexibility.",
  },
  {
    icon: FlaskConical,
    title: "Research-to-enterprise perspective",
    description:
      "Our approach addresses both scientific and commercial computing requirements.",
    wide: true,
  },
  {
    icon: TrendingUp,
    title: "Long-term operational focus",
    description:
      "We consider deployment, performance, management and future expansion.",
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
    name: "Manufacturing & Industrial",
    href: "/industries/manufacturing",
    image: "/images/industries/manufacturing.jpg",
  },
  {
    name: "Banking & Financial Services",
    href: "/industries#banking-financial-services",
    image: "/images/industries/bfsi.jpg",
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
    q: "Does TIS Labs provide end-to-end HPC cluster deployment?",
    a: "Yes. TIS Labs supports HPC cluster architecture, deployment, integration and management.",
  },
  {
    q: "Can TIS Labs build GPU infrastructure for AI workloads?",
    a: "Yes. We help organizations design accelerated computing environments for compatible AI and machine learning workloads.",
  },
  {
    q: "Does TIS Labs support parallel file systems?",
    a: "Yes. Parallel file system deployment and integration can be scoped according to storage performance and capacity requirements.",
  },
  {
    q: "Can existing HPC clusters be upgraded?",
    a: "Yes. We can help evaluate and modernize existing compute, networking and storage infrastructure.",
  },
  {
    q: "Does TIS Labs provide HPC cluster management?",
    a: "Yes. Ongoing cluster management and support can be defined according to operational requirements.",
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
        className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1]"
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

export function HpcAiContent() {
  const [activeLayer, setActiveLayer] = useState(0);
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
      {/* 1. HERO — Full-Width Dark GPU Cluster Showcase (Stripe Billing polish) */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[calc(100svh-4rem)] lg:max-h-[700px] flex items-center">
        {/* Unique liquid-cooled AI compute cluster backdrop with Ken Burns breath */}
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { scale: [1.02, 1.07, 1.02] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/industries/ai-tech.jpg"
            alt="Illuminated GPU clusters and high-speed compute infrastructure"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right opacity-55"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(4,13,25,0.95) 0%, rgba(4,19,38,0.84) 44%, rgba(1,49,99,0.46) 78%, rgba(4,13,25,0.72) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_78%_28%,rgba(0,212,255,0.20)_0%,transparent_65%)]"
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
                label="HIGH-PERFORMANCE COMPUTING & AI INFRASTRUCTURE"
                dark
              />
              <h1 className="font-display text-[38px] sm:text-[50px] lg:text-[58px] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                Compute without compromise.
              </h1>
              <p className="mt-5 font-sans text-[16px] sm:text-[18px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                From scientific research to artificial intelligence, TIS Labs
                builds high-performance infrastructure for organizations solving
                their most demanding computational challenges.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact-us#contact-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.48)] hover:bg-[#E0F2FE] transition-all"
                >
                  <span>Talk to an Expert</span>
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
              <HpcHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION — Crisp White Split + Dual HPC Photography */}
      <section className="relative bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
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
                  Extraordinary workloads demand extraordinary infrastructure.
                </h2>
              </div>
              <div className="space-y-4 font-sans text-[15.5px] leading-[1.68] text-[#334155]">
                <p>
                  Artificial intelligence, scientific simulations, engineering
                  applications and data-intensive workloads are redefining what
                  enterprise infrastructure needs to deliver.
                </p>
                <p>
                  Traditional computing environments are not always designed to
                  handle these demands efficiently.
                </p>
                <p>
                  TIS Labs brings together high-performance computing,
                  accelerated infrastructure, high-speed networking and advanced
                  storage to build integrated computing environments designed
                  around complex workloads.
                </p>
                <p className="text-[#475569]">
                  Whether you are expanding research capabilities or building
                  infrastructure for AI adoption, we help create the foundation
                  for high-performance innovation.
                </p>
              </div>
            </motion.div>

            {/* Dual High-Res HPC Photo Collage */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, scale: 0.97 }}
              whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 grid grid-cols-12 gap-3.5 h-[280px] sm:h-[340px]"
            >
              <div className="col-span-7 relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#041223] shadow-[0_22px_50px_-24px_rgba(1,49,99,0.22)]">
                <Image
                  src="/images/success-story/hpc-main.jpg"
                  alt="High-performance computing data center aisle"
                  fill
                  sizes="(min-width: 1024px) 28vw, 60vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.05]"
                />
              </div>
              <div className="col-span-5 grid grid-rows-2 gap-3.5">
                <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#041223]">
                  <Image
                    src="/images/success-story/hpc-compute.jpg"
                    alt="GPU and CPU compute nodes"
                    fill
                    sizes="(min-width: 1024px) 20vw, 40vw"
                    className="object-cover object-center transition-transform duration-700 hover:scale-[1.05]"
                  />
                </div>
                <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#041223]">
                  <Image
                    src="/images/success-story/hpc-fabric.jpg"
                    alt="High-speed cluster interconnect cabling"
                    fill
                    sizes="(min-width: 1024px) 20vw, 40vw"
                    className="object-cover object-center transition-transform duration-700 hover:scale-[1.05]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. OUR HPC & AI CAPABILITIES — Balanced 4×2 Bento Grid */}
      <section className="relative overflow-hidden bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[10%] h-[300px] w-[420px] rounded-full bg-[#00D4FF]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Our HPC & AI Capabilities" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Engineering the infrastructure behind intelligence.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.article
                  key={cap.title}
                  initial={reduced ? undefined : { opacity: 0, y: 18 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: idx * 0.04 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_12px_30px_-22px_rgba(10,37,64,0.14)] hover:border-[#0284C7]/45 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-22px_rgba(1,49,99,0.2)] transition-all duration-300"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EFF8FF] to-[#EEF2FF] text-[#0284C7] group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white transition-all duration-300">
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

      {/* 4. OUR SERVICES — Modular 3×4 HPC Directory */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Our Services" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              From compute nodes to complete HPC ecosystems.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {SERVICES_LIST.map((row, idx) => {
              const Icon = row.icon;
              return (
                <motion.div
                  key={row.name}
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.34, delay: (idx % 6) * 0.04 }}
                  className="group flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-5 hover:border-[#0284C7]/45 hover:bg-white hover:shadow-[0_14px_32px_-20px_rgba(1,49,99,0.18)] transition-all duration-300"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#013163] group-hover:border-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white transition-all">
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

      {/* 5. ANATOMY OF HIGH-PERFORMANCE INFRASTRUCTURE — Interactive Clickable Layers */}
      <section className="relative overflow-hidden bg-[#040D19] text-white border-b border-white/10 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[8%] h-[360px] w-[480px] rounded-full bg-[#0284C7]/24 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[8%] h-[340px] w-[440px] rounded-full bg-[#4F46E5]/26 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow
              label="The Anatomy of High-Performance Infrastructure"
              dark
            />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
              Performance is never built in isolation.
            </h2>
            <p className="mt-3.5 font-sans text-[15.5px] sm:text-[16.5px] leading-[1.6] text-slate-300">
              Every layer of an HPC or AI environment must work together to
              deliver consistent performance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Clickable 4-Layer Architecture Stack */}
            <div className="lg:col-span-6 space-y-3">
              {ANATOMY_LAYERS.map((layer, idx) => {
                const Icon = layer.icon;
                const isActive = idx === activeLayer;
                return (
                  <button
                    key={layer.title}
                    type="button"
                    onClick={() => setActiveLayer(idx)}
                    onMouseEnter={() => setActiveLayer(idx)}
                    className={cn(
                      "group relative w-full text-left overflow-hidden rounded-2xl border p-5 flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer",
                      isActive
                        ? "border-[#00D4FF]/60 bg-[#082240]/92 shadow-[0_20px_48px_-20px_rgba(0,212,255,0.42)]"
                        : "border-white/12 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b",
                        layer.accent,
                        isActive ? "opacity-100" : "opacity-30"
                      )}
                    />
                    <div className="flex items-center gap-4 pl-2 min-w-0">
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all",
                          isActive
                            ? cn("bg-gradient-to-br text-white shadow-md", layer.accent)
                            : "bg-white/[0.06] text-[#7DD3FC]"
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-[17.5px] font-semibold text-white">
                          {layer.title}
                        </h3>
                        <p className="font-sans text-[13.5px] text-slate-300 leading-snug">
                          {layer.description}
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "h-2.5 w-2.5 shrink-0 rounded-full transition-colors",
                        isActive
                          ? "bg-[#00D4FF] shadow-[0_0_12px_#00D4FF]"
                          : "bg-white/20"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Elevated Detail Panel */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#06182C]/82 backdrop-blur-xl p-8 sm:p-10 min-h-[290px] flex flex-col justify-between shadow-[0_32px_80px_-24px_rgba(0,0,0,0.7)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1]"
                />
                <p className="font-sans text-[12.5px] font-semibold text-[#7DD3FC]">
                  Conceptual HPC cluster architecture
                </p>

                <AnimatePresence mode="wait">
                  {(() => {
                    const ActiveIcon = ANATOMY_LAYERS[activeLayer].icon;
                    return (
                      <motion.div
                        key={ANATOMY_LAYERS[activeLayer].title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.24 }}
                        className="py-6"
                      >
                        <span
                          className={cn(
                            "mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-[0_14px_34px_-10px_rgba(0,212,255,0.42)]",
                            ANATOMY_LAYERS[activeLayer].accent
                          )}
                        >
                          <ActiveIcon className="h-6 w-6" strokeWidth={1.9} />
                        </span>
                        <h3 className="font-display text-[30px] font-bold tracking-[-0.025em] text-white">
                          {ANATOMY_LAYERS[activeLayer].title}
                        </h3>
                        <p className="mt-3 font-sans text-[16px] leading-[1.64] text-slate-200/92 max-w-[42ch]">
                          {ANATOMY_LAYERS[activeLayer].description}
                        </p>
                      </motion.div>
                    );
                  })()}
                </AnimatePresence>

                <div aria-hidden="true" className="grid grid-cols-4 gap-2">
                  {ANATOMY_LAYERS.map((seg, idx) => (
                    <span
                      key={seg.title}
                      className={cn(
                        "h-[3px] rounded-full transition-colors duration-300",
                        idx === activeLayer
                          ? "bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                          : "bg-white/15"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. AI INFRASTRUCTURE — Photographic Glass Split */}
      <section className="relative overflow-hidden bg-[#06182C] text-white border-b border-white/10 py-16 sm:py-20">
        <Image
          src="/images/services/hpc-datacenter.webp"
          alt="AI and high-performance computing data center"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(102deg, rgba(4,13,25,0.94) 0%, rgba(4,19,38,0.82) 52%, rgba(4,13,25,0.86) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <SectionEyebrow label="AI Infrastructure" dark />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                AI starts long before the model.
              </h2>
              <p className="font-sans text-[15.5px] sm:text-[16.5px] leading-[1.66] text-slate-200/92">
                Building an AI-enabled organization requires more than
                purchasing GPUs. It requires an infrastructure ecosystem capable
                of supporting data movement, accelerated computing, workload
                scheduling and scalable storage.
              </p>
              <p className="font-sans text-[14.5px] text-[#7DD3FC] font-medium pt-1">
                TIS Labs helps organizations establish the underlying
                infrastructure for:
              </p>
              <p className="font-sans text-[15px] leading-[1.64] text-slate-300 pt-1">
                Our focus is on creating the computing foundation that makes AI
                workloads practical, scalable and manageable.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {AI_FOUNDATIONS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={reduced ? undefined : { opacity: 0, y: 14 }}
                    whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.36, delay: idx * 0.05 }}
                    className="group flex items-center gap-3.5 rounded-2xl border border-white/15 bg-[#041326]/65 backdrop-blur-xl px-5 py-4.5 hover:border-[#00D4FF]/55 hover:bg-[#082240]/80 transition-all"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00D4FF]/14 text-[#00D4FF] group-hover:bg-[#00D4FF] group-hover:text-[#040D19] transition-colors">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                    </span>
                    <span className="font-display text-[15px] font-semibold text-white leading-snug">
                      {item.title}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WORKLOADS WE ENABLE — Crisp 3×2 Grid */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Workloads We Enable" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Built for the problems that ordinary infrastructure cannot solve.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WORKLOADS.map((w, idx) => {
              const Icon = w.icon;
              return (
                <motion.article
                  key={w.title}
                  initial={reduced ? undefined : { opacity: 0, y: 16 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6 hover:border-[#0284C7]/45 hover:bg-white hover:shadow-[0_18px_42px_-22px_rgba(1,49,99,0.18)] transition-all duration-300"
                >
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white group-hover:border-transparent transition-all">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-[18px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                    {w.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[#475569]">
                    {w.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. OUR APPROACH — Engineering 5-Stage Process Timeline */}
      <section
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20"
        onMouseEnter={() => setStagePaused(true)}
        onMouseLeave={() => setStagePaused(false)}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Our Approach" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Designed around the science, not just the hardware.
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
                className="h-full rounded-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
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
                        ? "bg-[#0284C7] scale-125 shadow-[0_0_12px_rgba(2,132,199,0.55)]"
                        : isPast
                          ? "bg-[#013163]"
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
                      ? "border-[#0284C7]/45 bg-white shadow-[0_22px_48px_-22px_rgba(1,49,99,0.22)] -translate-y-1"
                      : "border-[#E2E8F0] bg-white/80 hover:border-[#CBD5E1] hover:bg-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hpc-approach-top-beam"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
                    />
                  )}
                  <div>
                    <h3 className="font-display text-[16.5px] font-semibold tracking-[-0.015em] text-[#0A2540]">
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
                        className="block h-full w-full origin-left bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. TECHNOLOGY ECOSYSTEM — Balanced 5×2 Logo Grid */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                An ecosystem built for high-performance innovation.
              </h2>
              <p className="mt-3 font-sans text-[15.5px] leading-[1.6] text-[#475569]">
                Our approach accommodates a broad range of HPC and AI
                infrastructure technologies, including:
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
                      <span className="font-display text-[14.5px] font-semibold text-[#0A2540] whitespace-nowrap">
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

      {/* 10. WHY TIS LABS — Balanced 5-Card Bento (3 top + 2 wide bottom) */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Why TIS Labs" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Because performance depends on the bigger picture.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {WHY_TIS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={reduced ? undefined : { opacity: 0, y: 16 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={cn(
                    "group rounded-2xl border border-[#E2E8F0] bg-white p-7 hover:border-[#0284C7]/45 hover:shadow-[0_20px_46px_-22px_rgba(1,49,99,0.18)] transition-all duration-300",
                    item.wide ? "md:col-span-3" : "md:col-span-2"
                  )}
                >
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EFF8FF] to-[#EEF2FF] text-[#0284C7] group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white transition-all">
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

      {/* 11. INDUSTRIES WE SERVE — Full 4×2 Photo Grid */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Industries We Serve" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                Enabling the next generation of innovation.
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
                className="group relative overflow-hidden rounded-xl border border-[#CBD5E1]/70 bg-[#041223] h-[152px] flex items-end shadow-[0_12px_28px_-18px_rgba(10,37,64,0.34)] hover:border-[#0284C7]/70 transition-all duration-300"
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
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-transparent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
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

      {/* 12. FAQ — Smooth Animated Accordion */}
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

      {/* 13. FINAL CTA — High-Contrast Compute Backdrop + Frosted Action Panel */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[420px] sm:min-h-[460px] flex items-center">
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { scale: [1.02, 1.07, 1.02] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/success-story/hpc-fabric.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(4,13,25,0.94) 0%, rgba(4,19,38,0.80) 48%, rgba(27,28,94,0.72) 100%)",
          }}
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
              <SectionEyebrow label="THE FUTURE NEEDS MORE COMPUTE" dark />
              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Turn computational ambition into reality.
              </h2>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Let&apos;s build the infrastructure behind your next
                breakthrough.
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
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1]"
                />
                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact-us#contact-form"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)] hover:bg-[#E0F2FE] transition-all"
                  >
                    <span>Talk to an HPC Expert</span>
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
