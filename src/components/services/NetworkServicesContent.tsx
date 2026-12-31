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
  Cable,
  ChevronDown,
  Cloud,
  Compass,
  Cpu,
  Gauge,
  Globe2,
  HardDrive,
  Layers,
  Network,
  Radio,
  Router,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { NetworkHeroVisual } from "./NetworkHeroVisual";
import { cn } from "@/lib/utils";

const CAPABILITIES: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Network,
    title: "Enterprise Network Infrastructure",
    description:
      "Design and deploy scalable networking environments for enterprise operations.",
  },
  {
    icon: Server,
    title: "Data Center Networking",
    description:
      "Build reliable, high-bandwidth connectivity across data center infrastructure.",
  },
  {
    icon: Cable,
    title: "High-Speed Interconnects",
    description:
      "Enable low-latency communication between computing, storage and cluster resources.",
  },
  {
    icon: Compass,
    title: "Network Architecture & Design",
    description:
      "Develop network topologies aligned with infrastructure and workload requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Network Security",
    description: "Implement appropriate controls to protect enterprise connectivity.",
  },
  {
    icon: Gauge,
    title: "Network Optimization",
    description:
      "Improve throughput, latency, availability and resource utilization.",
  },
  {
    icon: TrendingUp,
    title: "Network Modernization",
    description:
      "Upgrade existing network environments to support evolving infrastructure requirements.",
  },
  {
    icon: Activity,
    title: "Network Management",
    description:
      "Maintain visibility and control across enterprise networking environments.",
  },
] as const;

const SERVICES_LIST: readonly {
  icon: LucideIcon;
  name: string;
  description: string;
}[] = [
  {
    icon: Compass,
    name: "Enterprise Network Consulting",
    description: "Assess existing network architecture and requirements.",
  },
  {
    icon: Network,
    name: "Network Design & Architecture",
    description: "Develop enterprise network topologies.",
  },
  {
    icon: Router,
    name: "LAN Infrastructure Deployment",
    description: "Build local area network environments.",
  },
  {
    icon: Globe2,
    name: "WAN Infrastructure Configuration",
    description: "Connect distributed enterprise locations.",
  },
  {
    icon: Server,
    name: "Data Center Network Deployment",
    description: "Implement high-performance data center connectivity.",
  },
  {
    icon: Layers,
    name: "Network Switching & Routing",
    description: "Configure enterprise switches and routers.",
  },
  {
    icon: ShieldCheck,
    name: "Network Segmentation",
    description:
      "Separate network traffic according to security and operational requirements.",
  },
  {
    icon: Cable,
    name: "High-Speed Network Deployment",
    description: "Enable high-bandwidth infrastructure connectivity.",
  },
  {
    icon: Cpu,
    name: "InfiniBand Infrastructure",
    description: "Configure high-speed interconnects for compatible HPC workloads.",
  },
  {
    icon: Gauge,
    name: "Network Performance Optimization",
    description: "Improve throughput and reduce bottlenecks.",
  },
  {
    icon: TrendingUp,
    name: "Network Infrastructure Upgrades",
    description: "Modernize existing networking environments.",
  },
  {
    icon: Wrench,
    name: "Network Troubleshooting & Support",
    description: "Diagnose and resolve network-level issues.",
  },
] as const;

const TOPOLOGY_NODES: readonly {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    id: "core",
    label: "Core & Spine-Leaf Fabric",
    description:
      "High-bandwidth switching backbone connecting every layer of enterprise infrastructure.",
    icon: Network,
  },
  {
    id: "compute",
    label: "Compute & Clusters",
    description:
      "Low-latency communication across servers, virtualized hosts and HPC/AI nodes.",
    icon: Cpu,
  },
  {
    id: "storage",
    label: "Storage Environments",
    description:
      "Reliable, high-throughput paths to enterprise SAN, NAS and parallel storage.",
    icon: HardDrive,
  },
  {
    id: "security",
    label: "Security & Segmentation",
    description:
      "Structured traffic isolation and access controls across connected zones.",
    icon: ShieldCheck,
  },
  {
    id: "cloud",
    label: "Cloud & Distributed Sites",
    description:
      "Unified connectivity bridging on-premises infrastructure, branch offices and cloud.",
    icon: Cloud,
  },
] as const;

const HPC_NET_USES: readonly { icon: LucideIcon; title: string }[] = [
  { icon: Cable, title: "HPC cluster interconnects" },
  { icon: Cpu, title: "GPU-to-GPU communication" },
  { icon: Workflow, title: "Distributed computing" },
  { icon: HardDrive, title: "Parallel storage connectivity" },
  { icon: Sparkles, title: "AI training infrastructure" },
  { icon: Activity, title: "Data-intensive applications" },
] as const;

const ARCH_MODELS: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
  wide?: boolean;
}[] = [
  {
    icon: Router,
    title: "Traditional Enterprise Networks",
    description:
      "Structured connectivity for business applications, users and enterprise systems.",
  },
  {
    icon: Server,
    title: "Data Center Fabric",
    description:
      "High-bandwidth networking between servers, storage and infrastructure resources.",
  },
  {
    icon: Layers,
    title: "Spine-Leaf Architecture",
    description:
      "Scalable network architecture designed for consistent connectivity across data center environments.",
  },
  {
    icon: Cpu,
    title: "High-Performance Cluster Networks",
    description:
      "Low-latency interconnects designed for distributed computing environments.",
    wide: true,
  },
  {
    icon: Cloud,
    title: "Hybrid Infrastructure Connectivity",
    description:
      "Connectivity between on-premises infrastructure, private cloud and other enterprise environments.",
    wide: true,
  },
] as const;

const APPROACH_STEPS = [
  {
    step: "01",
    title: "01 — Discover",
    description:
      "Evaluate existing network infrastructure, traffic patterns and operational requirements.",
  },
  {
    step: "02",
    title: "02 — Design",
    description:
      "Develop the appropriate architecture, topology and connectivity strategy.",
  },
  {
    step: "03",
    title: "03 — Deploy",
    description:
      "Implement networking infrastructure, configurations and integrations.",
  },
  {
    step: "04",
    title: "04 — Validate",
    description: "Evaluate connectivity, performance and availability.",
  },
  {
    step: "05",
    title: "05 — Optimize",
    description:
      "Improve network efficiency and maintainability as infrastructure evolves.",
  },
] as const;

const TECH_ECOSYSTEM: readonly {
  name: string;
  logo?: string;
  color: string;
  icon: LucideIcon;
}[] = [
  { name: "Cisco", logo: "/images/tech/cisco.svg", color: "bg-[#0284C7]", icon: Network },
  {
    name: "HPE Aruba Networking",
    logo: "/images/partners/hpe.svg",
    color: "bg-[#059669]",
    icon: Radio,
  },
  {
    name: "NVIDIA Networking",
    logo: "/images/tech/nvidia.svg",
    color: "bg-[#76B900]",
    icon: Cpu,
  },
  { name: "Juniper Networks", color: "bg-[#0A2540]", icon: Router },
  { name: "Arista Networks", color: "bg-[#013163]", icon: Layers },
  { name: "Mellanox", color: "bg-[#0891B2]", icon: Cable },
  { name: "Ethernet", color: "bg-[#0284C7]", icon: Network },
  { name: "InfiniBand", color: "bg-[#4F46E5]", icon: Sparkles },
  { name: "Fibre Channel", color: "bg-[#0F766E]", icon: HardDrive },
] as const;

const WHY_TIS: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
  wide?: boolean;
}[] = [
  {
    icon: Layers,
    title: "End-to-end infrastructure understanding",
    description:
      "We consider connectivity across compute, storage, cloud and application environments.",
  },
  {
    icon: Gauge,
    title: "Performance-driven architecture",
    description:
      "Network designs are aligned with workload and application requirements.",
  },
  {
    icon: Cpu,
    title: "High-performance computing expertise",
    description:
      "We understand the unique networking requirements of HPC and AI infrastructure.",
  },
  {
    icon: ShieldCheck,
    title: "Security-conscious design",
    description:
      "Security and segmentation are considered throughout the network architecture.",
    wide: true,
  },
  {
    icon: TrendingUp,
    title: "Scalable by design",
    description:
      "We help organizations build networks that can grow with infrastructure demands.",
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
    q: "Does TIS Labs provide enterprise network deployment?",
    a: "Yes. TIS Labs supports network architecture, deployment, configuration, optimization and management.",
  },
  {
    q: "Can TIS Labs build data center networks?",
    a: "Yes. We help organizations design and implement data center connectivity environments aligned with infrastructure requirements.",
  },
  {
    q: "Does TIS Labs support high-speed networking for HPC?",
    a: "Yes. High-performance interconnects and cluster networking can be scoped according to workload requirements.",
  },
  {
    q: "Can existing enterprise networks be upgraded?",
    a: "Yes. We can assess and modernize existing network environments to support new infrastructure and applications.",
  },
  {
    q: "Does TIS Labs provide network troubleshooting?",
    a: "Yes. Network troubleshooting and ongoing support can be defined according to operational requirements.",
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
        className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#4F46E5]"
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

/** Single central network node expanding outward into an ecosystem (Final CTA backdrop) */
function ExpandingNodeBackdrop({ reduced }: { reduced: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={
          reduced ? undefined : { scale: [1, 1.15, 1], opacity: [0.3, 0.55, 0.3] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[18%] top-1/2 -translate-y-1/2 h-[360px] w-[360px] rounded-full bg-[#00D4FF]/18 blur-[95px]"
      />

      <svg
        viewBox="0 0 1200 460"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        {[70, 130, 195, 265].map((r, idx) => (
          <motion.circle
            key={r}
            cx="900"
            cy="230"
            r={r}
            fill="none"
            stroke="#38BDF8"
            strokeWidth="0.9"
            strokeOpacity={0.32 - idx * 0.06}
            animate={
              reduced
                ? undefined
                : { scale: [0.96, 1.06, 0.96], opacity: [0.22, 0.5, 0.22] }
            }
            transition={{
              duration: 5 + idx * 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
        {[
          [900, 230, 720, 120],
          [900, 230, 1080, 110],
          [900, 230, 680, 310],
          [900, 230, 1090, 340],
          [900, 230, 900, 70],
          [900, 230, 900, 390],
        ].map(([x1, y1, x2, y2], idx) => (
          <g key={idx}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#0284C7"
              strokeWidth="0.9"
              strokeOpacity="0.4"
            />
            <circle cx={x2} cy={y2} r="4" fill="#67E8F9" opacity="0.8" />
          </g>
        ))}
        <circle cx="900" cy="230" r="8" fill="#00D4FF" />
      </svg>
    </div>
  );
}

const APPROACH_MS = 3800;

export function NetworkServicesContent() {
  const [selectedNode, setSelectedNode] = useState(0);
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
      {/* 1. HERO — Dark Interconnected Network Nodes & Data Pathways */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[calc(100svh-4rem)] lg:max-h-[700px] flex items-center">
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { scale: [1.02, 1.07, 1.02] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/services/network-fiber.jpg"
            alt="Illuminated fiber-optic enterprise network pathways"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(98deg, rgba(4,13,25,0.95) 0%, rgba(4,19,38,0.82) 48%, rgba(27,28,94,0.72) 100%)",
          }}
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
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <SectionEyebrow label="NETWORK & CONNECTIVITY SERVICES" dark />
              <h1 className="font-display text-[38px] sm:text-[50px] lg:text-[56px] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                Everything works better when it&rsquo;s connected.
              </h1>
              <p className="mt-5 font-sans text-[16px] sm:text-[18px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Build the network foundation behind your enterprise
                infrastructure with connectivity designed for performance,
                reliability and scale.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact-us#contact-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.48)] hover:bg-[#E0F2FE] transition-all"
                >
                  <span>Talk to a Network Expert</span>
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
              <NetworkHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION */}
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
                  The invisible infrastructure behind everything.
                </h2>
              </div>
              <div className="space-y-4 font-sans text-[15.5px] leading-[1.68] text-[#334155]">
                <p>
                  From enterprise applications and cloud environments to HPC
                  clusters and AI infrastructure, every technology ecosystem
                  depends on reliable connectivity.
                </p>
                <p>
                  As infrastructure becomes increasingly distributed,
                  traditional network architectures can introduce performance
                  bottlenecks, operational complexity and security challenges.
                </p>
                <p className="text-[#475569]">
                  TIS Labs helps organizations design, deploy and optimize
                  enterprise networks that connect infrastructure, applications,
                  data and users seamlessly.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#041223] shadow-[0_26px_60px_-24px_rgba(1,49,99,0.22)]">
                <Image
                  src="/images/services/network-fiber.jpg"
                  alt="High-speed enterprise network connectivity fiber optics"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#040D19]/35 via-transparent to-[#00D4FF]/14"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. OUR CAPABILITIES — Balanced 4×2 Card Grid */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Our Capabilities" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Connectivity engineered for the enterprise.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.article
                  key={cap.title}
                  initial={reduced ? undefined : { opacity: 0, y: 20, scale: 0.96 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ type: "spring", stiffness: 240, damping: 22, delay: idx * 0.04 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_12px_30px_-22px_rgba(10,37,64,0.14)] hover:border-[#0284C7]/45 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-22px_rgba(2,132,199,0.22)] transition-all duration-300"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#4F46E5] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EFF8FF] to-[#EEF2FF] text-[#0284C7] group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white transition-all">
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
              Every connection matters.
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

      {/* 5. THE NETWORK BEHIND MODERN INFRASTRUCTURE — Selectable Topology Diagram */}
      <section className="relative overflow-hidden bg-[#040D19] text-white border-b border-white/10 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[12%] h-[340px] w-[460px] rounded-full bg-[#0284C7]/24 blur-[120px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow
              label="The Network Behind Modern Infrastructure"
              dark
            />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
              One network. Multiple infrastructure layers.
            </h2>
            <p className="mt-3.5 font-sans text-[15.5px] sm:text-[16.5px] leading-[1.6] text-slate-300">
              A well-designed network connects every infrastructure component
              while maintaining the performance and availability required by
              business-critical workloads.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2.5">
              {TOPOLOGY_NODES.map((node, idx) => {
                const Icon = node.icon;
                const isActive = idx === selectedNode;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(idx)}
                    onMouseEnter={() => setSelectedNode(idx)}
                    className={cn(
                      "w-full text-left rounded-2xl border px-5 py-4 flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer",
                      isActive
                        ? "border-[#00D4FF]/60 bg-[#082240]/92 shadow-[0_18px_44px_-20px_rgba(0,212,255,0.4)]"
                        : "border-white/12 bg-white/[0.04] hover:border-white/25"
                    )}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                          isActive
                            ? "bg-gradient-to-br from-[#0284C7] to-[#00D4FF] text-[#040D19]"
                            : "bg-white/[0.06] text-[#7DD3FC]"
                        )}
                      >
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                      </span>
                      <span className="font-display text-[16px] font-semibold text-white truncate">
                        {node.label}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "h-2 w-2 shrink-0 rounded-full",
                        isActive ? "bg-[#00D4FF]" : "bg-white/20"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#06182C]/82 backdrop-blur-xl p-8 sm:p-10 min-h-[280px] flex flex-col justify-between shadow-[0_32px_80px_-24px_rgba(0,0,0,0.7)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#4F46E5]"
                />
                <p className="font-sans text-[12.5px] font-semibold text-[#7DD3FC]">
                  Conceptual enterprise connectivity architecture
                </p>

                <AnimatePresence mode="wait">
                  {(() => {
                    const ActiveIcon = TOPOLOGY_NODES[selectedNode].icon;
                    return (
                      <motion.div
                        key={TOPOLOGY_NODES[selectedNode].id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="py-6"
                      >
                        <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#00D4FF] text-[#040D19] shadow-[0_14px_34px_-10px_rgba(0,212,255,0.45)]">
                          <ActiveIcon className="h-6 w-6" strokeWidth={1.9} />
                        </span>
                        <h3 className="font-display text-[28px] font-bold tracking-[-0.025em] text-white">
                          {TOPOLOGY_NODES[selectedNode].label}
                        </h3>
                        <p className="mt-3 font-sans text-[15.5px] leading-[1.64] text-slate-200/92 max-w-[44ch]">
                          {TOPOLOGY_NODES[selectedNode].description}
                        </p>
                      </motion.div>
                    );
                  })()}
                </AnimatePresence>

                <div aria-hidden="true" className="grid grid-cols-5 gap-2">
                  {TOPOLOGY_NODES.map((seg, idx) => (
                    <span
                      key={seg.id}
                      className={cn(
                        "h-[3px] rounded-full transition-colors",
                        idx === selectedNode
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

      {/* 6. HIGH-PERFORMANCE NETWORKING FOR HPC & AI */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#041223] via-[#013163] to-[#1B1C5E] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <SectionEyebrow
                label="High-Performance Networking for HPC & AI"
                dark
              />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
                When milliseconds make a difference.
              </h2>
              <p className="font-sans text-[15.5px] sm:text-[16.5px] leading-[1.66] text-slate-200/92">
                High-performance computing and AI workloads require efficient
                communication between compute nodes, GPUs and storage
                environments. Network latency, bandwidth limitations and
                inefficient communication can significantly affect overall
                workload performance.
              </p>
              <p className="font-sans text-[14.5px] font-medium text-[#7DD3FC]">
                TIS Labs helps organizations design connectivity environments for:
              </p>
              <p className="font-sans text-[15px] leading-[1.62] text-slate-300">
                Our approach considers network performance as an integral part
                of the overall computing architecture.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {HPC_NET_USES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={reduced ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
                    whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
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

      {/* 7. NETWORK ARCHITECTURE MODELS — Balanced 5-Card Bento */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Network Architecture Models" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              The right topology changes everything.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {ARCH_MODELS.map((model, idx) => {
              const Icon = model.icon;
              return (
                <motion.article
                  key={model.title}
                  initial={reduced ? undefined : { opacity: 0, y: 18, scale: 0.96 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ type: "spring", stiffness: 240, damping: 22, delay: idx * 0.05 }}
                  className={cn(
                    "group rounded-2xl border border-[#E2E8F0] bg-white p-7 hover:border-[#0284C7]/45 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-22px_rgba(2,132,199,0.2)] transition-all duration-300",
                    model.wide ? "md:col-span-3" : "md:col-span-2"
                  )}
                >
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EFF8FF] to-[#EEF2FF] text-[#0284C7] group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white transition-all">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-[18.5px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                    {model.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-[#475569]">
                    {model.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. OUR APPROACH — Horizontal Connected Timeline */}
      <section
        className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20"
        onMouseEnter={() => setStagePaused(true)}
        onMouseLeave={() => setStagePaused(false)}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Our Approach" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              From network complexity to connected simplicity.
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
                      "h-3 w-3 rounded-full ring-4 ring-white transition-all cursor-pointer",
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
                      ? "border-[#0284C7]/45 bg-[#F8FBFF] shadow-[0_22px_48px_-22px_rgba(1,49,99,0.22)] -translate-y-1"
                      : "border-[#E2E8F0] bg-[#FAFBFD] hover:border-[#CBD5E1] hover:bg-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="net-approach-top-beam"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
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

      {/* 9. TECHNOLOGY ECOSYSTEM — Balanced 3×3 Grid */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                Connected through the right technologies.
              </h2>
              <p className="mt-3 font-sans text-[15.5px] leading-[1.6] text-[#475569]">
                Our approach accommodates enterprise networking and
                high-performance interconnect technologies, including:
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {TECH_ECOSYSTEM.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="flex h-[84px] items-center justify-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-5 hover:border-[#0284C7]/45 hover:shadow-[0_12px_28px_-18px_rgba(1,49,99,0.16)] transition-all"
                >
                  {tech.logo ? (
                    <Image
                      src={tech.logo}
                      alt={tech.name}
                      width={126}
                      height={34}
                      unoptimized
                      className="h-6.5 w-auto object-contain shrink-0"
                    />
                  ) : (
                    <>
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white",
                          tech.color
                        )}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <span className="font-display text-[15px] font-semibold text-[#0A2540]">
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

      {/* 10. WHY TIS LABS — Balanced 5-Card Bento */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Why TIS Labs" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Networking with the entire infrastructure in mind.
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
                    "group rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-7 hover:border-[#0284C7]/45 hover:bg-white hover:shadow-[0_20px_46px_-22px_rgba(1,49,99,0.18)] transition-all duration-300",
                    item.wide ? "md:col-span-3" : "md:col-span-2"
                  )}
                >
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white group-hover:border-transparent transition-all">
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
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Industries We Serve" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                Connecting the systems behind critical operations.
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

      {/* 12. FAQ */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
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
                      ? "border-[#0284C7]/45 bg-[#F8FBFF]"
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

      {/* 13. FINAL CTA — Single Network Node Expanding Into Connected Ecosystem */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[420px] sm:min-h-[460px] flex items-center">
        <ExpandingNodeBackdrop reduced={reduced} />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <SectionEyebrow label="BUILT TO KEEP EVERYTHING CONNECTED" dark />
              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Bring your infrastructure closer together.
              </h2>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Let&apos;s build a network that keeps your business connected
                and your technology moving forward.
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
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#4F46E5]"
                />
                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact-us#contact-form"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)] hover:bg-[#E0F2FE] transition-all"
                  >
                    <span>Talk to a Network Expert</span>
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
