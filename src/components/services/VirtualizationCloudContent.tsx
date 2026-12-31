"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  Cloud,
  Compass,
  Cpu,
  Globe2,
  HardDrive,
  Layers,
  MoveRight,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { VirtualizationHeroVisual } from "./VirtualizationHeroVisual";
import { InfrastructureTransformStage } from "./InfrastructureTransformStage";
import { cn } from "@/lib/utils";

const CAPABILITIES: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Server,
    title: "Server Virtualization",
    description:
      "Consolidate physical servers and improve resource utilization through virtualized computing environments.",
  },
  {
    icon: Cloud,
    title: "Private Cloud Infrastructure",
    description:
      "Build dedicated cloud environments that provide flexibility while maintaining organizational control.",
  },
  {
    icon: Layers,
    title: "Hybrid Cloud Architecture",
    description:
      "Connect on-premises infrastructure with cloud environments to create unified technology ecosystems.",
  },
  {
    icon: Cpu,
    title: "Virtual Machine Management",
    description:
      "Deploy, configure and manage virtual machines across enterprise infrastructure.",
  },
  {
    icon: RefreshCw,
    title: "Infrastructure Consolidation",
    description:
      "Reduce hardware sprawl and operational complexity by consolidating infrastructure resources.",
  },
  {
    icon: Activity,
    title: "Virtual Infrastructure Optimization",
    description:
      "Improve performance, availability and resource allocation across virtualized environments.",
  },
] as const;

const SERVICES_LIST: readonly {
  icon: LucideIcon;
  name: string;
  description: string;
  image: string;
}[] = [
  {
    icon: Server,
    name: "Server Virtualization",
    description: "Virtualize physical servers and computing resources.",
    image: "/images/services/virt/server-virtualization.jpg",
  },
  {
    icon: Layers,
    name: "Virtual Infrastructure Deployment",
    description: "Design and deploy enterprise virtualization environments.",
    image: "/images/services/virt/infra-deployment.jpg",
  },
  {
    icon: Cloud,
    name: "Private Cloud Deployment",
    description: "Build dedicated cloud infrastructure.",
    image: "/images/services/virt/private-cloud.jpg",
  },
  {
    icon: Globe2,
    name: "Hybrid Cloud Integration",
    description: "Connect on-premises and cloud environments.",
    image: "/images/services/virt/hybrid-cloud.jpg",
  },
  {
    icon: ArrowLeftRight,
    name: "Virtual Machine Migration",
    description: "Transition workloads between physical and virtual environments.",
    image: "/images/services/virt/vm-migration.jpg",
  },
  {
    icon: MoveRight,
    name: "Physical-to-Virtual Migration",
    description:
      "Migrate existing physical systems into virtualized infrastructure.",
    image: "/images/services/virt/p2v-migration.jpg",
  },
  {
    icon: RefreshCw,
    name: "Virtual-to-Virtual Migration",
    description: "Move workloads between virtualization platforms.",
    image: "/images/services/virt/v2v-migration.jpg",
  },
  {
    icon: Cpu,
    name: "Virtual Infrastructure Management",
    description: "Manage hosts, clusters and virtual machines.",
    image: "/images/services/virt/vm-management.jpg",
  },
  {
    icon: Activity,
    name: "Resource Optimization",
    description: "Optimize CPU, memory, storage and computing allocation.",
    image: "/images/services/virt/resource-optimization.jpg",
  },
  {
    icon: TrendingUp,
    name: "Virtual Infrastructure Upgrades",
    description: "Modernize existing virtualization environments.",
    image: "/images/services/virt/infra-upgrades.jpg",
  },
  {
    icon: ShieldCheck,
    name: "High-Availability Configuration",
    description: "Improve availability across virtualized infrastructure.",
    image: "/images/services/virt/high-availability.jpg",
  },
  {
    icon: Wrench,
    name: "Virtual Infrastructure Troubleshooting",
    description: "Diagnose and resolve infrastructure-level issues.",
    image: "/images/services/virt/troubleshooting.jpg",
  },
] as const;

const DEPLOYMENT_MODELS: readonly {
  title: string;
  description: string;
  motif: "private" | "hybrid" | "datacenter" | "dedicated";
}[] = [
  {
    title: "Private Cloud",
    description:
      "Build a dedicated cloud environment that provides greater control, flexibility and alignment with organizational requirements.",
    motif: "private",
  },
  {
    title: "Hybrid Cloud",
    description:
      "Bring together on-premises and cloud infrastructure to support workloads across different environments.",
    motif: "hybrid",
  },
  {
    title: "Virtualized Data Centers",
    description:
      "Modernize traditional data centers through consolidated, software-driven infrastructure.",
    motif: "datacenter",
  },
  {
    title: "Dedicated Enterprise Cloud",
    description:
      "Develop cloud environments tailored to specific enterprise workloads and operational needs.",
    motif: "dedicated",
  },
] as const;

const APPROACH_STAGES = [
  {
    step: "01",
    title: "01 — Discover",
    description:
      "Understand your existing infrastructure, workloads, utilization and business requirements.",
  },
  {
    step: "02",
    title: "02 — Design",
    description: "Develop the right virtualization or cloud architecture.",
  },
  {
    step: "03",
    title: "03 — Transform",
    description:
      "Deploy new environments and migrate workloads with minimal operational disruption.",
  },
  {
    step: "04",
    title: "04 — Optimize",
    description:
      "Improve performance, resource allocation and infrastructure efficiency.",
  },
  {
    step: "05",
    title: "05 — Evolve",
    description:
      "Adapt your infrastructure as business and technology requirements change.",
  },
] as const;

const TECH_PLATFORMS: readonly {
  name: string;
  logo?: string;
  kind?: "microsoft" | "kvm";
  width?: number;
  height?: number;
  logoClass?: string;
}[] = [
  {
    name: "VMware",
    logo: "/images/tech/vmware.svg",
    width: 140,
    height: 36,
    logoClass: "h-6 w-auto",
  },
  {
    name: "Microsoft Hyper-V",
    kind: "microsoft",
  },
  {
    name: "KVM",
    kind: "kvm",
  },
  {
    name: "Proxmox VE",
    logo: "/images/tech/proxmox.svg",
    width: 150,
    height: 38,
    logoClass: "h-7 w-auto",
  },
  {
    name: "OpenStack",
    logo: "/images/tech/openstack.svg",
    width: 144,
    height: 38,
    logoClass: "h-7 w-auto",
  },
  {
    name: "Red Hat OpenShift Virtualization",
    logo: "/images/partners/redhat.svg",
    width: 144,
    height: 36,
    logoClass: "h-6 w-auto",
  },
] as const;

const WHY_TIS: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Building2,
    title: "Enterprise infrastructure expertise",
    description:
      "We understand the relationship between computing, storage, networking and virtualization.",
  },
  {
    icon: Compass,
    title: "Workload-first architecture",
    description:
      "We design environments around business applications rather than forcing workloads into predefined architectures.",
  },
  {
    icon: Sparkles,
    title: "Open and interoperable technologies",
    description:
      "We support flexible technology choices based on enterprise requirements.",
  },
  {
    icon: TrendingUp,
    title: "Built for long-term scalability",
    description:
      "Our focus extends beyond deployment to performance, manageability and future expansion.",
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
    q: "What virtualization services does TIS Labs offer?",
    a: "TIS Labs supports server virtualization, virtual infrastructure deployment, migration, optimization and management.",
  },
  {
    q: "Can TIS Labs help build a private cloud?",
    a: "Yes. We help organizations design and deploy dedicated cloud infrastructure based on their operational and workload requirements.",
  },
  {
    q: "Can existing physical servers be migrated to virtual environments?",
    a: "Yes. Physical-to-virtual migration can be planned and executed based on workload compatibility and infrastructure requirements.",
  },
  {
    q: "Does TIS Labs support open-source virtualization technologies?",
    a: "Yes. Our infrastructure approach accommodates both enterprise and open-source virtualization technologies.",
  },
  {
    q: "Can TIS Labs modernize existing virtualization infrastructure?",
    a: "Yes. We can help assess, upgrade, migrate and optimize existing virtualized environments.",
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
        className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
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

/** Minimal geometric visual motifs for the 4 cloud deployment models */
function DeploymentMotif({
  kind,
}: {
  kind: "private" | "hybrid" | "datacenter" | "dedicated";
}) {
  if (kind === "private") {
    return (
      <div className="relative h-20 w-full rounded-xl bg-gradient-to-br from-[#F0F9FF] to-[#E0F2FE] border border-[#BAE6FD]/80 flex items-center justify-center overflow-hidden">
        <div className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-xl bg-white border border-[#7DD3FC]/70 shadow-sm flex items-center justify-center text-[#0284C7]">
            <ShieldCheck className="h-4.5 w-4.5" strokeWidth={1.85} />
          </span>
          <span className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#013163] to-[#0284C7] text-white shadow-md flex items-center justify-center">
            <Cloud className="h-5 w-5" strokeWidth={1.85} />
          </span>
          <span className="h-9 w-9 rounded-xl bg-white border border-[#7DD3FC]/70 shadow-sm flex items-center justify-center text-[#0284C7]">
            <Server className="h-4.5 w-4.5" strokeWidth={1.85} />
          </span>
        </div>
      </div>
    );
  }
  if (kind === "hybrid") {
    return (
      <div className="relative h-20 w-full rounded-xl bg-gradient-to-br from-[#EEF2FF] to-[#E0F2FE] border border-[#C7D2FE]/80 flex items-center justify-center overflow-hidden">
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 rounded-xl bg-white border border-[#94A3B8]/40 shadow-sm flex items-center justify-center text-[#0A2540]">
            <Server className="h-4.5 w-4.5" strokeWidth={1.85} />
          </span>
          <ArrowLeftRight className="h-4 w-4 text-[#0284C7]" strokeWidth={2} />
          <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#0284C7] to-[#31337C] text-white shadow-md flex items-center justify-center">
            <Cloud className="h-4.5 w-4.5" strokeWidth={1.85} />
          </span>
        </div>
      </div>
    );
  }
  if (kind === "datacenter") {
    return (
      <div className="relative h-20 w-full rounded-xl bg-gradient-to-br from-[#ECFEFF] to-[#F0F9FF] border border-[#A5F3FC]/80 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col gap-1.5 w-28">
          <span className="h-2.5 w-full rounded-full bg-gradient-to-r from-[#013163] to-[#0284C7]" />
          <span className="h-2.5 w-[82%] rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]" />
          <span className="h-2.5 w-[64%] rounded-full bg-[#BAE6FD]" />
        </div>
      </div>
    );
  }
  return (
    <div className="relative h-20 w-full rounded-xl bg-gradient-to-br from-[#041223] to-[#0A2540] border border-[#123D66] flex items-center justify-center overflow-hidden">
      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2, 3, 4, 5].map((cell) => (
          <span
            key={cell}
            className={cn(
              "h-4 w-7 rounded-md border",
              cell === 1 || cell === 4
                ? "border-[#00D4FF]/60 bg-[#00D4FF]/25"
                : "border-white/15 bg-white/[0.08]"
            )}
          />
        ))}
      </div>
    </div>
  );
}

/** Interconnected glowing infrastructure visualization for the dark Final CTA */
function InfrastructureNetworkBackdrop({ reduced }: { reduced: boolean }) {
  const curves = [
    { d: "M-60,120 C240,40 520,260 920,110 S1320,40 1520,150", duration: 9, delay: 0 },
    { d: "M-60,290 C280,380 620,150 980,260 S1340,390 1520,250", duration: 11, delay: 1.5 },
    { d: "M-60,420 C310,330 680,470 1080,350 S1360,280 1520,380", duration: 10, delay: 2.8 },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={
          reduced
            ? undefined
            : { x: [0, 32, -16, 0], y: [0, -18, 12, 0] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 right-[10%] h-[380px] w-[480px] rounded-full bg-[#0284C7]/24 blur-[110px]"
      />
      <motion.div
        animate={
          reduced
            ? undefined
            : { x: [0, -28, 16, 0], y: [0, 22, -14, 0] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-28 left-[12%] h-[360px] w-[460px] rounded-full bg-[#31337C]/38 blur-[110px]"
      />

      <svg
        viewBox="0 0 1440 480"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-65"
      >
        <defs>
          <linearGradient id="virt-cta-base" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0" />
            <stop offset="40%" stopColor="#0284C7" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#00D4FF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#31337C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="virt-cta-pulse" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#67E8F9" stopOpacity="1" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {curves.map((c, i) => (
          <g key={i}>
            <path d={c.d} fill="none" stroke="url(#virt-cta-base)" strokeWidth="1.25" />
            {!reduced && (
              <motion.path
                d={c.d}
                fill="none"
                stroke="url(#virt-cta-pulse)"
                strokeWidth="2.4"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="0.16 0.84"
                initial={{ strokeDashoffset: 1.16 }}
                animate={{ strokeDashoffset: -0.16 }}
                transition={{
                  duration: c.duration,
                  delay: c.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            )}
          </g>
        ))}

        {/* Interconnected glowing nodes */}
        {[
          [320, 140],
          [660, 210],
          [940, 118],
          [1160, 285],
          [820, 360],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="3.5" fill="#67E8F9" opacity="0.85" />
            {!reduced && (
              <motion.circle
                cx={cx}
                cy={cy}
                fill="none"
                stroke="#00D4FF"
                strokeWidth="1"
                initial={{ r: 4, opacity: 0.7 }}
                animate={{ r: 16, opacity: 0 }}
                transition={{
                  duration: 3.4,
                  delay: idx * 0.55,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            )}
          </g>
        ))}
      </svg>

      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(125,211,252,0.72) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage:
            "radial-gradient(ellipse 80% 75% at 50% 50%, black 35%, transparent 94%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 50% 50%, black 35%, transparent 94%)",
        }}
      />
    </div>
  );
}

const APPROACH_MS = 3800;

export function VirtualizationCloudContent() {
  const [activeStage, setActiveStage] = useState(0);
  const [stagePaused, setStagePaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (stagePaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % APPROACH_STAGES.length);
    }, APPROACH_MS);
    return () => window.clearInterval(timer);
  }, [stagePaused, prefersReducedMotion]);

  return (
    <div className="bg-white overflow-x-clip">
      {/* 1. HERO — Stripe Fintech-Grade Asymmetric Split with Floating VM/Cloud Visual */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[calc(100svh-4rem)] lg:max-h-[680px] flex items-center">
        {/* Ambient luminous Stripe-style radial mesh */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.08, 1], opacity: [0.65, 0.9, 0.65] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-[4%] h-[460px] w-[560px] rounded-full bg-[#0284C7]/24 blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.06, 1], opacity: [0.55, 0.8, 0.55] }
          }
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-28 left-[10%] h-[420px] w-[520px] rounded-full bg-[#31337C]/35 blur-[120px]"
        />

        {/* Delicate vertical dashed architectural guide lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-6 md:px-8 lg:px-12"
        >
          <div className="grid h-full grid-cols-2 lg:grid-cols-4 border-l border-dashed border-white/[0.06]">
            <div className="border-r border-dashed border-white/[0.06]" />
            <div className="border-r border-dashed border-white/[0.06]" />
            <div className="hidden lg:block border-r border-dashed border-white/[0.06]" />
            <div className="hidden lg:block border-r border-dashed border-white/[0.06]" />
          </div>
        </div>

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
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <SectionEyebrow
                label="VIRTUALIZATION & CLOUD INFRASTRUCTURE"
                dark
              />
              <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-white text-balance">
                Your infrastructure. Without the limitations.
              </h1>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Transform traditional infrastructure into flexible, scalable and
                intelligent computing environments with enterprise virtualization
                and cloud solutions from TIS Labs.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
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
              <VirtualizationHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION — Editorial Split with Architectural Photo Accent */}
      <section className="relative bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-6 md:px-8 lg:px-12"
        >
          <div className="grid h-full grid-cols-2 lg:grid-cols-4 border-l border-dashed border-[#E2E8F0]/75">
            <div className="border-r border-dashed border-[#E2E8F0]/75" />
            <div className="border-r border-dashed border-[#E2E8F0]/75" />
            <div className="hidden lg:block border-r border-dashed border-[#E2E8F0]/75" />
            <div className="hidden lg:block border-r border-dashed border-[#E2E8F0]/75" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-5"
            >
              <div>
                <SectionEyebrow label="Introduction" />
                <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540] text-balance">
                  Move beyond traditional infrastructure.
                </h2>
              </div>
              <div className="space-y-4 font-sans text-[15.5px] leading-[1.68] text-[#334155]">
                <p>
                  Modern enterprises need infrastructure that can adapt to
                  changing workloads, business requirements and technology
                  demands. Rigid, hardware-dependent environments often limit
                  scalability, increase complexity and create operational
                  inefficiencies.
                </p>
                <p>
                  TIS Labs helps organizations transition towards virtualized and
                  cloud-based infrastructure environments that provide greater
                  flexibility, resource utilization and operational control.
                </p>
                <p className="text-[#475569]">
                  From server virtualization to private and hybrid cloud
                  architectures, we build infrastructure foundations designed for
                  the future.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#041223] shadow-[0_26px_60px_-24px_rgba(1,49,99,0.22)]">
                <Image
                  src="/images/services/virtualization.jpg"
                  alt="Virtualized enterprise server and cloud infrastructure"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#040D19]/45 via-transparent to-[#00D4FF]/10"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. OUR CAPABILITIES — Elevated 3×2 Stripe Card Grid */}
      <section className="relative overflow-hidden bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[10%] h-[300px] w-[420px] rounded-full bg-[#00D4FF]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Our Capabilities" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Make infrastructure work smarter.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.article
                  key={cap.title}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 18 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-[0_12px_30px_-22px_rgba(10,37,64,0.14)] hover:border-[#0284C7]/45 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-22px_rgba(1,49,99,0.2)] transition-all duration-300"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF8FF] text-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white group-hover:shadow-[0_10px_22px_-10px_rgba(2,132,199,0.6)] transition-all duration-300">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-[#475569]">
                    {cap.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES — Modular 12-Service Directory */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Our Services" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Infrastructure designed around your business.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES_LIST.map((row, idx) => {
              const Icon = row.icon;
              return (
                <motion.article
                  key={row.name}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 16 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.38,
                    delay: (idx % 6) * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_12px_28px_-22px_rgba(10,37,64,0.16)] hover:border-[#0284C7]/50 hover:-translate-y-1 hover:shadow-[0_24px_48px_-22px_rgba(1,49,99,0.22)] transition-all duration-300"
                >
                  {/* Crisp 16:10 Card Photo */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#041223]">
                    <Image
                      src={row.image}
                      alt={row.name}
                      fill
                      sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#040D19]/65 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-[#041223]/65 text-[#7DD3FC] backdrop-blur-md group-hover:bg-[#0284C7] group-hover:text-white group-hover:border-transparent transition-colors">
                      <Icon className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                  </div>

                  {/* Card Copy */}
                  <div className="p-5 flex-1">
                    <h3 className="font-display text-[16.5px] font-semibold tracking-[-0.015em] text-[#0A2540] group-hover:text-[#013163] transition-colors">
                      {row.name}
                    </h3>
                    <p className="mt-1.5 font-sans text-[13.5px] leading-[1.55] text-[#475569]">
                      {row.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE DRAGGABLE BEFORE-AND-AFTER TRANSFORMATION STAGE */}
      <InfrastructureTransformStage />

      {/* 6. CLOUD DEPLOYMENT MODELS — 4 Visual Showcase Cards */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Cloud Deployment Models" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Cloud doesn&rsquo;t have to mean one thing.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DEPLOYMENT_MODELS.map((model, idx) => (
              <motion.article
                key={model.title}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_12px_28px_-22px_rgba(10,37,64,0.14)] hover:border-[#0284C7]/45 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-22px_rgba(1,49,99,0.2)] transition-all duration-300"
              >
                <DeploymentMotif kind={model.motif} />
                <h3 className="mt-5 font-display text-[19px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                  {model.title}
                </h3>
                <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[#475569]">
                  {model.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR APPROACH — Horizontal 5-Stage Connected Journey */}
      <section
        className="relative overflow-hidden bg-[#040D19] text-white border-b border-white/10 py-16 sm:py-20"
        onMouseEnter={() => setStagePaused(true)}
        onMouseLeave={() => setStagePaused(false)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[10%] top-[8%] h-[320px] w-[420px] rounded-full bg-[#0284C7]/18 blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Our Approach" dark />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
              A structured path to infrastructure modernization.
            </h2>
          </div>

          {/* Connected animated rail */}
          <div className="relative hidden lg:block mb-5 px-[10%]">
            <div className="h-[2px] w-full rounded-full bg-white/12 overflow-hidden">
              <motion.div
                initial={false}
                animate={{
                  width: `${(activeStage / (APPROACH_STAGES.length - 1)) * 100}%`,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
            </div>
            <div className="absolute inset-x-[10%] top-1/2 -translate-y-1/2 flex justify-between">
              {APPROACH_STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                const isPast = idx < activeStage;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    aria-label={stage.title}
                    className={cn(
                      "h-3 w-3 rounded-full ring-4 ring-[#040D19] transition-all cursor-pointer",
                      isActive
                        ? "bg-[#00D4FF] scale-125 shadow-[0_0_14px_#00D4FF]"
                        : isPast
                          ? "bg-[#0284C7]"
                          : "bg-white/25 hover:bg-white/50"
                    )}
                  />
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {APPROACH_STAGES.map((stage, idx) => {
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
                      ? "border-[#00D4FF]/55 bg-[#082240]/90 shadow-[0_20px_48px_-20px_rgba(0,212,255,0.34)] -translate-y-1"
                      : "border-white/10 bg-white/[0.035] hover:border-white/25 hover:bg-white/[0.06]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="virt-approach-top-beam"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#67E8F9]"
                    />
                  )}
                  <div>
                    <h3 className="font-display text-[17.5px] font-semibold tracking-[-0.015em] text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-[13.5px] leading-[1.58] text-slate-300">
                      {stage.description}
                    </p>
                  </div>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/10"
                    >
                      <motion.span
                        key={`${activeStage}-${stagePaused ? "p" : "r"}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={
                          stagePaused || prefersReducedMotion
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

      {/* 8. TECHNOLOGY ECOSYSTEM — Official Logos & Crisp Cards */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                Flexibility without technology lock-in.
              </h2>
              <p className="mt-3 font-sans text-[15.5px] leading-[1.6] text-[#475569]">
                Our approach accommodates enterprise virtualization and cloud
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TECH_PLATFORMS.map((plat) => (
              <div
                key={plat.name}
                className="flex h-[96px] items-center justify-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-6 shadow-[0_10px_24px_-20px_rgba(10,37,64,0.14)] hover:border-[#0284C7]/45 hover:-translate-y-0.5 transition-all"
              >
                {plat.logo ? (
                  <>
                    <Image
                      src={plat.logo}
                      alt={plat.name}
                      width={plat.width ?? 140}
                      height={plat.height ?? 36}
                      unoptimized
                      className={cn("object-contain shrink-0", plat.logoClass)}
                    />
                    {plat.name === "Red Hat OpenShift Virtualization" && (
                      <span className="font-display text-[13.5px] font-semibold text-[#0A2540] leading-tight">
                        OpenShift Virtualization
                      </span>
                    )}
                  </>
                ) : plat.kind === "microsoft" ? (
                  <>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-6 w-6 shrink-0"
                    >
                      <rect x="1" y="1" width="10" height="10" fill="#F25022" />
                      <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
                      <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
                      <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
                    </svg>
                    <span className="font-display text-[16px] font-semibold text-[#0A2540]">
                      Microsoft Hyper-V
                    </span>
                  </>
                ) : (
                  <>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#013163] text-[#00D4FF]">
                      <HardDrive className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                    <span className="font-display text-[17px] font-bold tracking-[-0.01em] text-[#0A2540]">
                      KVM
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>

          <p className="mt-6 font-sans text-[14.5px] leading-[1.6] text-[#475569] max-w-3xl">
            We help organizations evaluate technologies based on workload
            requirements, existing investments and long-term infrastructure
            objectives.
          </p>
          <p className="mt-2 font-sans text-[12px] text-[#64748B]">
            Technology list is indicative and does not imply formal partnership.
          </p>
        </div>
      </section>

      {/* 9. WHY TIS LABS — Clean 2×2 Editorial Cards */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Why TIS Labs" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Virtualization backed by real infrastructure thinking.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WHY_TIS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 16 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-7 hover:border-[#0284C7]/45 hover:bg-white hover:shadow-[0_20px_46px_-22px_rgba(1,49,99,0.18)] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white group-hover:border-transparent transition-all">
                      <Icon className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                    <div>
                      <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                        {item.title}
                      </h3>
                      <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. INDUSTRIES WE SERVE — Full 4×2 Photographic Grid */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Industries We Serve" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                Flexible infrastructure for demanding environments.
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

      {/* 11. FAQ — Smooth Animated Accordion */}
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

      {/* 12. FINAL CTA — Futuristic Interconnected Infrastructure Visualization */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[420px] sm:min-h-[460px] flex items-center">
        <InfrastructureNetworkBackdrop reduced={prefersReducedMotion} />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <SectionEyebrow label="INFRASTRUCTURE WITHOUT BOUNDARIES" dark />
              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Make room for what&rsquo;s next.
              </h2>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Build a more flexible, scalable and resilient infrastructure
                environment with TIS Labs.
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5 lg:flex lg:justify-end"
            >
              <div className="relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/18 bg-[#041326]/65 backdrop-blur-xl p-6 sm:p-7 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.72)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-transparent"
                />
                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact-us#contact-form"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)] hover:bg-[#E0F2FE] transition-all"
                  >
                    <span>Talk to an Expert</span>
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
