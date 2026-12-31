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
  Boxes,
  ChevronDown,
  Cloud,
  Cpu,
  GitBranch,
  Globe2,
  HardDrive,
  Layers,
  Network,
  Package,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { CloudNativeHeroVisual } from "./CloudNativeHeroVisual";
import { cn } from "@/lib/utils";

const CAPABILITIES: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Package,
    title: "Containerization",
    description:
      "Package applications and their dependencies into portable container environments.",
  },
  {
    icon: Cpu,
    title: "Kubernetes Infrastructure",
    description:
      "Design and deploy Kubernetes environments for managing containerized workloads.",
  },
  {
    icon: GitBranch,
    title: "Container Orchestration",
    description:
      "Automate the deployment, scaling and management of container-based applications.",
  },
  {
    icon: Cloud,
    title: "Cloud-Native Platform Deployment",
    description:
      "Build infrastructure platforms designed around modern application architectures.",
  },
  {
    icon: RefreshCw,
    title: "Application Modernization",
    description:
      "Transition suitable existing applications towards container-based environments.",
  },
  {
    icon: Activity,
    title: "Container Platform Optimization",
    description:
      "Improve resource utilization, workload management and operational efficiency.",
  },
] as const;

const SERVICES_LIST: readonly {
  icon: LucideIcon;
  name: string;
  description: string;
}[] = [
  {
    icon: Boxes,
    name: "Container Platform Deployment",
    description: "Deploy enterprise container environments.",
  },
  {
    icon: Cpu,
    name: "Kubernetes Installation & Configuration",
    description: "Configure Kubernetes clusters and infrastructure.",
  },
  {
    icon: Layers,
    name: "Enterprise Kubernetes Management",
    description: "Manage and maintain Kubernetes environments.",
  },
  {
    icon: Package,
    name: "Application Containerization",
    description: "Package applications into container-based environments.",
  },
  {
    icon: GitBranch,
    name: "Container Orchestration",
    description: "Automate container deployment and management.",
  },
  {
    icon: Cloud,
    name: "Cloud-Native Infrastructure Deployment",
    description: "Build infrastructure for cloud-native applications.",
  },
  {
    icon: Activity,
    name: "Kubernetes Cluster Optimization",
    description: "Improve cluster performance and resource utilization.",
  },
  {
    icon: Network,
    name: "Container Networking",
    description: "Configure networking across container environments.",
  },
  {
    icon: HardDrive,
    name: "Persistent Storage Integration",
    description: "Connect container workloads with enterprise storage.",
  },
  {
    icon: ShieldCheck,
    name: "Container Security Configuration",
    description: "Implement appropriate container security controls.",
  },
  {
    icon: RefreshCw,
    name: "Container Platform Migration",
    description: "Transition workloads between container platforms.",
  },
  {
    icon: Wrench,
    name: "Container Platform Troubleshooting",
    description: "Diagnose platform and workload-level issues.",
  },
] as const;

const STACK_LAYERS: readonly {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: string;
}[] = [
  {
    title: "Enterprise Applications",
    subtitle: "Applications, services and workloads",
    icon: Layers,
    accent: "from-[#00D4FF] to-[#38BDF8]",
  },
  {
    title: "Containers",
    subtitle: "Portable application environments",
    icon: Boxes,
    accent: "from-[#38BDF8] to-[#0284C7]",
  },
  {
    title: "Kubernetes & Orchestration",
    subtitle: "Deployment, scheduling and scaling",
    icon: Cpu,
    accent: "from-[#0284C7] to-[#6366F1]",
  },
  {
    title: "Compute · Storage · Networking",
    subtitle: "Enterprise infrastructure resources",
    icon: Server,
    accent: "from-[#6366F1] to-[#4F46E5]",
  },
  {
    title: "On-Premises · Private Cloud · Hybrid Cloud",
    subtitle: "Infrastructure deployment environments",
    icon: Cloud,
    accent: "from-[#4F46E5] to-[#31337C]",
  },
] as const;

const FIT_SCENARIOS: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Layers,
    title: "Enterprise Applications",
    description:
      "Create consistent deployment environments for modern enterprise applications.",
  },
  {
    icon: Sparkles,
    title: "HPC & AI Infrastructure",
    description:
      "Support containerized computing environments where compatible with workload requirements.",
  },
  {
    icon: Cloud,
    title: "Private Cloud Platforms",
    description:
      "Build modern application platforms within dedicated enterprise cloud infrastructure.",
  },
  {
    icon: GitBranch,
    title: "Development & Testing",
    description:
      "Enable consistent environments across development, testing and production.",
  },
  {
    icon: Network,
    title: "Distributed Applications",
    description:
      "Support modular applications that need flexible deployment and scaling.",
  },
  {
    icon: Globe2,
    title: "Hybrid Infrastructure",
    description:
      "Maintain application portability across different infrastructure environments.",
  },
] as const;

const APPROACH_STEPS = [
  {
    step: "01",
    title: "01 — Evaluate",
    description:
      "Understand your applications, infrastructure and containerization readiness.",
  },
  {
    step: "02",
    title: "02 — Architect",
    description: "Design a container platform aligned with your workloads.",
  },
  {
    step: "03",
    title: "03 — Deploy",
    description:
      "Implement container infrastructure, orchestration and integrations.",
  },
  {
    step: "04",
    title: "04 — Integrate",
    description:
      "Connect applications with networking, storage and existing enterprise systems.",
  },
  {
    step: "05",
    title: "05 — Operate",
    description:
      "Optimize and maintain the platform as your workloads evolve.",
  },
] as const;

const TECH_ECOSYSTEM: readonly {
  name: string;
  logo?: string;
  color: string;
  icon: LucideIcon;
}[] = [
  {
    name: "Kubernetes",
    logo: "/images/tech/kubernetes.svg",
    color: "bg-[#326CE5]",
    icon: Cpu,
  },
  {
    name: "Docker",
    color: "bg-[#0284C7]",
    icon: Boxes,
  },
  {
    name: "Podman",
    color: "bg-[#6D28D9]",
    icon: Package,
  },
  {
    name: "Red Hat OpenShift",
    logo: "/images/partners/redhat.svg",
    color: "bg-[#DC2626]",
    icon: Layers,
  },
  {
    name: "Rancher",
    color: "bg-[#0075A8]",
    icon: Network,
  },
  {
    name: "containerd",
    color: "bg-[#0A2540]",
    icon: Server,
  },
  {
    name: "Helm",
    color: "bg-[#1B1C5E]",
    icon: GitBranch,
  },
  {
    name: "Harbor",
    color: "bg-[#0F766E]",
    icon: HardDrive,
  },
] as const;

const WHY_TIS: readonly {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Server,
    title: "Infrastructure-to-application expertise",
    description:
      "We consider the underlying compute, storage and networking requirements of containerized applications.",
  },
  {
    icon: Globe2,
    title: "Open technology approach",
    description: "We focus on portability, interoperability and flexibility.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-ready architecture",
    description:
      "Our approach accounts for security, scalability and operational requirements.",
  },
  {
    icon: Sparkles,
    title: "Practical modernization",
    description:
      "We help organizations adopt cloud-native technologies where they create meaningful operational value.",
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
    q: "What cloud-native services does TIS Labs offer?",
    a: "TIS Labs supports container platform deployment, Kubernetes infrastructure, application containerization, orchestration and platform management.",
  },
  {
    q: "Can TIS Labs deploy Kubernetes on-premises?",
    a: "Yes. Kubernetes environments can be designed for on-premises, private cloud and other compatible infrastructure environments.",
  },
  {
    q: "Can existing applications be containerized?",
    a: "Suitable existing applications can be containerized after assessing their architecture, dependencies and operational requirements.",
  },
  {
    q: "Does TIS Labs support persistent storage for containers?",
    a: "Yes. Container platforms can be integrated with compatible enterprise storage environments according to workload requirements.",
  },
  {
    q: "Can TIS Labs manage existing Kubernetes environments?",
    a: "Yes. Platform management, optimization, upgrades and troubleshooting can be scoped according to your requirements.",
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
const LAYER_MS = 2800;

export function CloudNativeContent() {
  const [activeLayer, setActiveLayer] = useState(2);
  const [layerPaused, setLayerPaused] = useState(false);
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

  useEffect(() => {
    if (layerPaused || reduced) return;
    const timer = window.setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % STACK_LAYERS.length);
    }, LAYER_MS);
    return () => window.clearInterval(timer);
  }, [layerPaused, reduced]);

  return (
    <div className="bg-white overflow-x-clip">
      {/* 1. HERO — Signature Stripe Data Pipeline Aesthetic (White + Diagonal Cool Ribbon + Floating Card) */}
      <section className="relative mt-16 overflow-hidden bg-white border-b border-[#E2E8F0] min-h-[calc(100svh-4rem)] lg:max-h-[700px] flex items-center">
        {/* Subtle vertical dashed architectural guide lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-6 md:px-8 lg:px-12"
        >
          <div className="grid h-full grid-cols-2 lg:grid-cols-4 border-l border-dashed border-[#E2E8F0]">
            <div className="border-r border-dashed border-[#E2E8F0]" />
            <div className="border-r border-dashed border-[#E2E8F0]" />
            <div className="hidden lg:block border-r border-dashed border-[#E2E8F0]" />
            <div className="hidden lg:block border-r border-dashed border-[#E2E8F0]" />
          </div>
        </div>

        {/* Sweeping Diagonal Luminous Silk Ribbon (Stripe Data Pipeline signature, cool TIS Labs palette) */}
        <motion.div
          aria-hidden="true"
          animate={
            reduced
              ? undefined
              : {
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 sm:-bottom-20 -left-[10%] w-[125%] h-[230px] sm:h-[260px] -rotate-[8deg] origin-bottom-left"
          style={{
            backgroundImage:
              "linear-gradient(115deg, #00D4FF 0%, #0284C7 22%, #4F46E5 48%, #7C3AED 70%, #013163 92%, #00D4FF 100%)",
            backgroundSize: "220% 220%",
            boxShadow: "0 -24px 80px -20px rgba(2,132,199,0.28)",
          }}
        >
          {/* Soft internal sheen */}
          <div
            className="absolute inset-0 opacity-50"
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 35% 20%, rgba(255,255,255,0.45) 0%, transparent 65%), radial-gradient(ellipse 50% 70% at 78% 70%, rgba(0,212,255,0.45) 0%, transparent 68%)",
            }}
          />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-12 sm:py-16 lg:pb-24">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-sans text-[13px] font-medium text-[#475569] hover:text-[#0284C7] transition-colors mb-7"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span>Back to Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Bold Editorial Copy */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 16 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <SectionEyebrow label="CLOUD-NATIVE & CONTAINER PLATFORMS" />
              <h1 className="font-display text-[38px] sm:text-[50px] lg:text-[56px] font-bold leading-[1.04] tracking-[-0.035em] text-[#0A2540]">
                Built to move. Ready to scale.
              </h1>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-[#475569] max-w-[46ch]">
                Enable faster application deployment, consistent infrastructure
                and greater operational flexibility with enterprise container
                platforms and cloud-native technologies.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact-us#contact-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#4F46E5] px-6 py-3 font-sans text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.58)] hover:from-[#013163] hover:to-[#0284C7] transition-all"
                >
                  <span>Talk to an Expert</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </Link>
                <Link
                  href="/contact-us#contact-form"
                  className="group inline-flex items-center gap-1.5 font-sans text-[14.5px] font-semibold text-[#013163] hover:text-[#4F46E5] transition-colors"
                >
                  <span>Request a Proposal</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </Link>
              </div>
            </motion.div>

            {/* Right Elevated Floating Cluster Showcase Card overlapping ribbon */}
            <div className="lg:col-span-7">
              <CloudNativeHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION — Crisp White Split + Unique Image */}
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
                  A better way to run modern applications.
                </h2>
              </div>
              <div className="space-y-4 font-sans text-[15.5px] leading-[1.68] text-[#334155]">
                <p>
                  Traditional application environments often create dependencies
                  that make deployment, scaling and management increasingly
                  complex.
                </p>
                <p>
                  Cloud-native technologies address these challenges by enabling
                  applications to run in portable, modular and
                  infrastructure-independent environments.
                </p>
                <p className="text-[#475569]">
                  TIS Labs helps enterprises adopt containerization and
                  orchestration technologies to build consistent application
                  platforms across on-premises, private cloud and hybrid cloud
                  infrastructure.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, scale: 0.97 }}
              whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#041223] shadow-[0_26px_60px_-24px_rgba(1,49,99,0.22)]">
                <Image
                  src="/images/services/cloud-native.jpg"
                  alt="Cloud-native Kubernetes and container infrastructure"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#040D19]/42 via-transparent to-[#6366F1]/14"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. OUR CAPABILITIES — Elevated 3×2 Card Grid */}
      <section className="relative overflow-hidden bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[12%] h-[280px] w-[420px] rounded-full bg-[#6366F1]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Our Capabilities" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Modern application infrastructure, engineered right.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.article
                  key={cap.title}
                  initial={reduced ? undefined : { opacity: 0, y: 18 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: idx * 0.05 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-[0_12px_30px_-22px_rgba(10,37,64,0.14)] hover:border-[#4F46E5]/40 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-22px_rgba(79,70,229,0.2)] transition-all duration-300"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#EFF8FF] to-[#EEF2FF] text-[#0284C7] group-hover:from-[#0284C7] group-hover:to-[#4F46E5] group-hover:text-white group-hover:shadow-[0_10px_22px_-10px_rgba(79,70,229,0.58)] transition-all duration-300">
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

      {/* 4. OUR SERVICES — Modular 3×4 Container Services Directory */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Our Services" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Everything your container journey needs.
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
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#013163] group-hover:border-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#0284C7] group-hover:to-[#4F46E5] group-hover:text-white transition-all">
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

      {/* 5. FROM INFRASTRUCTURE TO APPLICATIONS — Interactive 5-Layer Architecture Diagram */}
      <section
        className="relative overflow-hidden bg-[#040D19] text-white border-b border-white/10 py-16 sm:py-20"
        onMouseEnter={() => setLayerPaused(true)}
        onMouseLeave={() => setLayerPaused(false)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] h-[360px] w-[480px] rounded-full bg-[#4F46E5]/26 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[8%] h-[340px] w-[440px] rounded-full bg-[#0284C7]/24 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <SectionEyebrow label="From Infrastructure to Applications" dark />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
                Infrastructure that understands modern workloads.
              </h2>
              <p className="font-sans text-[15.5px] sm:text-[16.5px] leading-[1.64] text-slate-300">
                Container platforms bring applications, orchestration and
                infrastructure together into a unified operational environment.
              </p>

              {/* Active layer spotlight note */}
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-md p-5">
                <p className="font-sans text-[12px] font-semibold text-[#7DD3FC] mb-1.5">
                  Layer {activeLayer + 1} of {STACK_LAYERS.length}
                </p>
                <p className="font-display text-[19px] font-bold text-white">
                  {STACK_LAYERS[activeLayer].title}
                </p>
                <p className="mt-1 font-sans text-[14px] text-slate-300">
                  {STACK_LAYERS[activeLayer].subtitle}
                </p>
              </div>
            </div>

            {/* Right Interactive 5-Layer Stacked Diagram */}
            <div className="lg:col-span-7 relative space-y-2.5">
              {STACK_LAYERS.map((layer, idx) => {
                const Icon = layer.icon;
                const isActive = idx === activeLayer;
                return (
                  <motion.button
                    key={layer.title}
                    type="button"
                    onMouseEnter={() => setActiveLayer(idx)}
                    onClick={() => setActiveLayer(idx)}
                    animate={
                      reduced
                        ? undefined
                        : { scale: isActive ? 1.015 : 1 }
                    }
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className={cn(
                      "relative w-full text-left overflow-hidden rounded-2xl border px-5 py-4 flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer",
                      isActive
                        ? "border-[#00D4FF]/60 bg-[#082240]/92 shadow-[0_20px_48px_-20px_rgba(0,212,255,0.38)]"
                        : "border-white/12 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b",
                        layer.accent,
                        isActive ? "opacity-100" : "opacity-35"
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
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-[15.5px] sm:text-[16.5px] font-semibold text-white truncate">
                          {layer.title}
                        </p>
                        <p className="font-sans text-[13px] text-slate-300 truncate">
                          {layer.subtitle}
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
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHERE CLOUD-NATIVE FITS — 3×2 Workload Cards */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Where Cloud-Native Fits" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              The right platform for the right workload.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FIT_SCENARIOS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={reduced ? undefined : { opacity: 0, y: 16 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6 hover:border-[#4F46E5]/40 hover:bg-white hover:shadow-[0_18px_40px_-22px_rgba(79,70,229,0.18)] transition-all duration-300"
                >
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#4F46E5] group-hover:bg-gradient-to-br group-hover:from-[#0284C7] group-hover:to-[#4F46E5] group-hover:text-white group-hover:border-transparent transition-all">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-[18px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[#475569]">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. OUR APPROACH — Modular 5-Step Connected Lifecycle */}
      <section
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20"
        onMouseEnter={() => setStagePaused(true)}
        onMouseLeave={() => setStagePaused(false)}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Our Approach" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Modernization without unnecessary complexity.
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
                className="h-full rounded-full bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#4F46E5]"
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
                        ? "bg-[#4F46E5] scale-125 shadow-[0_0_12px_rgba(79,70,229,0.55)]"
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
                      ? "border-[#4F46E5]/45 bg-white shadow-[0_22px_48px_-22px_rgba(79,70,229,0.22)] -translate-y-1"
                      : "border-[#E2E8F0] bg-white/80 hover:border-[#CBD5E1] hover:bg-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cn-approach-top-beam"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#4F46E5]"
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
                        className="block h-full w-full origin-left bg-gradient-to-r from-[#0284C7] to-[#4F46E5]"
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. TECHNOLOGY ECOSYSTEM — Balanced 4×2 Grid */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                Powered by an open technology ecosystem.
              </h2>
              <p className="mt-3 font-sans text-[15.5px] leading-[1.6] text-[#475569]">
                Our cloud-native approach accommodates technologies including:
              </p>
            </div>
            <Link
              href="/ecosystem"
              className="group shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0284C7] to-[#4F46E5] px-6 py-2.5 font-sans text-[14px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(79,70,229,0.55)] hover:from-[#013163] hover:to-[#0284C7] transition-all"
            >
              <span>Explore Our Ecosystem</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.9}
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {TECH_ECOSYSTEM.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="flex h-[88px] items-center justify-center gap-3 rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] px-5 hover:border-[#0284C7]/45 hover:bg-white hover:shadow-[0_12px_28px_-18px_rgba(1,49,99,0.16)] transition-all"
                >
                  {tech.logo ? (
                    <Image
                      src={tech.logo}
                      alt={tech.name}
                      width={132}
                      height={36}
                      unoptimized
                      className="h-7 w-auto object-contain shrink-0"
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
                      <span className="font-display text-[15px] font-semibold text-[#0A2540] whitespace-nowrap">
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

      {/* 9. WHY TIS LABS — 2×2 Editorial Cards */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Why TIS Labs" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Cloud-native, with infrastructure at its core.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WHY_TIS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={reduced ? undefined : { opacity: 0, y: 16 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group rounded-2xl border border-[#E2E8F0] bg-white p-7 hover:border-[#4F46E5]/40 hover:shadow-[0_20px_46px_-22px_rgba(79,70,229,0.18)] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EFF8FF] to-[#EEF2FF] text-[#0284C7] group-hover:from-[#0284C7] group-hover:to-[#4F46E5] group-hover:text-white transition-all">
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

      {/* 10. INDUSTRIES WE SERVE — Balanced 4×2 Photo Grid */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Industries We Serve" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                Modern platforms for modern enterprises.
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
                className="group relative overflow-hidden rounded-xl border border-[#CBD5E1]/70 bg-[#041223] h-[152px] flex items-end shadow-[0_12px_28px_-18px_rgba(10,37,64,0.34)] hover:border-[#4F46E5]/60 transition-all duration-300"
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
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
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

      {/* 12. FINAL CTA — Cool Luminous Diagonal Gradient Mesh + Frosted Action Panel */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[420px] sm:min-h-[460px] flex items-center">
        <motion.div
          aria-hidden="true"
          animate={
            reduced ? undefined : { x: [0, 30, -14, 0], y: [0, -18, 12, 0] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-[8%] h-[380px] w-[520px] rounded-full bg-[#4F46E5]/32 blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={
            reduced ? undefined : { x: [0, -24, 16, 0], y: [0, 18, -14, 0] }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 left-[12%] h-[360px] w-[480px] rounded-full bg-[#00D4FF]/22 blur-[120px]"
        />

        {/* Floating subtle modular container silhouettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[6%] bottom-8 hidden lg:grid grid-cols-3 gap-2 opacity-20"
        >
          {[0, 1, 2, 3, 4, 5].map((box) => (
            <motion.span
              key={box}
              animate={
                reduced
                  ? undefined
                  : { opacity: [0.3, 0.9, 0.3], y: [0, -4, 0] }
              }
              transition={{
                duration: 4.5,
                delay: box * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-10 w-10 rounded-xl border border-[#00D4FF]/50 bg-[#0284C7]/15"
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <SectionEyebrow label="THINK BEYOND THE CONTAINER" dark />
              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Give your applications room to grow.
              </h2>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Build a cloud-native platform that brings together flexibility,
                portability and enterprise infrastructure.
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
