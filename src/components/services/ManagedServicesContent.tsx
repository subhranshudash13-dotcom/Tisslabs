"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  AppWindow,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Cpu,
  Eye,
  GraduationCap,
  Handshake,
  HardDrive,
  Layers,
  LifeBuoy,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { ManagedServicesHeroVisual } from "./ManagedServicesHeroVisual";
import { cn } from "@/lib/utils";

const MANAGED_CAPABILITIES: readonly {
  num: string;
  title: string;
  description: string;
  icon: LucideIcon;
  bullets: readonly string[];
}[] = [
  {
    num: "01",
    title: "Managed IT Infrastructure",
    description:
      "Delegate the day-to-day management of your infrastructure while maintaining complete visibility and control.",
    icon: Server,
    bullets: [
      "Server and operating system administration",
      "Virtualization platform management",
      "Storage infrastructure management",
      "Network infrastructure administration",
      "Cloud infrastructure management",
      "Infrastructure lifecycle management",
    ],
  },
  {
    num: "02",
    title: "24×7 Infrastructure Monitoring",
    description:
      "Maintain continuous visibility into the health, performance and availability of critical infrastructure.",
    icon: Activity,
    bullets: [
      "Infrastructure health monitoring",
      "Server and application availability monitoring",
      "Network and storage monitoring",
      "Performance and resource utilization tracking",
      "Automated alerting",
      "Incident escalation and response",
    ],
  },
  {
    num: "03",
    title: "Technical Support Services",
    description:
      "Access experienced infrastructure specialists to resolve technical challenges and maintain business continuity.",
    icon: LifeBuoy,
    bullets: [
      "Remote technical support",
      "On-site technical assistance",
      "Incident troubleshooting",
      "Break-fix support",
      "Technical escalation management",
      "Root cause analysis",
    ],
  },
  {
    num: "04",
    title: "Managed Cloud & Virtualization Services",
    description:
      "Simplify the management of private, public and hybrid cloud environments.",
    icon: Cloud,
    bullets: [
      "Virtual machine administration",
      "Cloud resource management",
      "Hypervisor administration",
      "Infrastructure provisioning",
      "Cloud performance optimization",
      "Cloud cost and capacity monitoring",
    ],
  },
  {
    num: "05",
    title: "Managed Linux & Open-Source Support",
    description:
      "Maintain reliable enterprise Linux and open-source environments with specialized technical assistance.",
    icon: Terminal,
    bullets: [
      "Linux server administration",
      "Operating system patching",
      "Security updates and hardening",
      "Linux performance optimization",
      "Open-source platform support",
      "Troubleshooting and maintenance",
    ],
  },
  {
    num: "06",
    title: "Backup & Business Continuity Management",
    description:
      "Protect critical infrastructure and business information through ongoing backup and recovery management.",
    icon: HardDrive,
    bullets: [
      "Backup administration",
      "Backup job monitoring",
      "Recovery testing",
      "Disaster recovery environment management",
      "Data restoration assistance",
      "Business continuity support",
    ],
  },
  {
    num: "07",
    title: "Infrastructure Maintenance & Optimization",
    description:
      "Keep your infrastructure secure, updated and operating efficiently throughout its lifecycle.",
    icon: Wrench,
    bullets: [
      "Preventive maintenance",
      "Patch and upgrade management",
      "Performance tuning",
      "Capacity planning",
      "Infrastructure health assessments",
      "Configuration optimization",
    ],
  },
  {
    num: "08",
    title: "Technology Enablement & Knowledge Transfer",
    description:
      "Equip your internal IT teams with the knowledge and practical skills required to manage modern infrastructure environments.",
    icon: GraduationCap,
    bullets: [
      "Administrator training",
      "Infrastructure workshops",
      "Technology implementation assistance",
      "Technical documentation",
      "Knowledge transfer sessions",
      "Operational process development",
    ],
  },
  {
    num: "09",
    title: "Dedicated Technical Resource Services",
    description:
      "Extend your existing IT capabilities with access to specialized infrastructure professionals.",
    icon: Users,
    bullets: [
      "Dedicated infrastructure engineers",
      "Project-based technical resources",
      "Remote infrastructure administration",
      "On-site engineering assistance",
      "Technology implementation specialists",
      "Extended IT operations support",
    ],
  },
];

const ENGAGEMENT_MODELS: readonly {
  model: string;
  description: string;
  accent: string;
}[] = [
  {
    model: "Fully Managed Services",
    description: "Ongoing management of defined infrastructure environments",
    accent: "from-[#013163] to-[#0284C7]",
  },
  {
    model: "Co-Managed IT Services",
    description: "Shared operational responsibilities with your internal IT team",
    accent: "from-[#0284C7] to-[#00D4FF]",
  },
  {
    model: "Project-Based Support",
    description: "Specialized technical assistance for defined projects",
    accent: "from-[#0369A1] to-[#14B8A6]",
  },
  {
    model: "On-Demand Technical Support",
    description: "Technical assistance when specific challenges arise",
    accent: "from-[#0D9488] to-[#2DD4BF]",
  },
  {
    model: "Dedicated Resource Model",
    description: "Engineers assigned to your infrastructure requirements",
    accent: "from-[#0A2540] to-[#0284C7]",
  },
  {
    model: "Annual Support Engagements",
    description: "Structured long-term technical support and maintenance",
    accent: "from-[#0284C7] to-[#0F766E]",
  },
];

const OPERATIONAL_PRIORITIES: readonly {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Availability",
    description: "Maintain the reliability of business-critical infrastructure.",
    icon: ShieldCheck,
  },
  {
    title: "Visibility",
    description:
      "Gain greater control through monitoring, reporting and operational insights.",
    icon: Eye,
  },
  {
    title: "Responsiveness",
    description:
      "Address incidents and technical challenges through structured support processes.",
    icon: Zap,
  },
  {
    title: "Efficiency",
    description:
      "Reduce repetitive administrative work and optimize infrastructure resources.",
    icon: RefreshCw,
  },
  {
    title: "Scalability",
    description: "Adapt your support model as your technology environment grows.",
    icon: TrendingUp,
  },
  {
    title: "Continuity",
    description:
      "Maintain stable IT operations throughout infrastructure changes and upgrades.",
    icon: Activity,
  },
];

const FRAMEWORK_STEPS: readonly {
  step: string;
  title: string;
  description: string;
}[] = [
  {
    step: "01",
    title: "Assess & Onboard",
    description:
      "Understand your existing infrastructure, operational requirements and support expectations.",
  },
  {
    step: "02",
    title: "Define Responsibilities",
    description:
      "Establish the scope of services, escalation processes, reporting requirements and service-level agreements.",
  },
  {
    step: "03",
    title: "Monitor & Manage",
    description:
      "Perform ongoing infrastructure monitoring, administration and preventive maintenance.",
  },
  {
    step: "04",
    title: "Respond & Resolve",
    description:
      "Manage incidents through defined escalation and resolution workflows.",
  },
  {
    step: "05",
    title: "Report & Review",
    description:
      "Provide operational reports, performance insights and regular service reviews.",
  },
  {
    step: "06",
    title: "Optimize & Improve",
    description:
      "Identify opportunities to improve infrastructure performance, reliability and operational efficiency.",
  },
];

const INFRASTRUCTURE_DOMAINS: readonly {
  domain: string;
  capabilities: string;
  icon: LucideIcon;
}[] = [
  {
    domain: "Compute & Servers",
    capabilities: "Server administration and maintenance",
    icon: Server,
  },
  {
    domain: "Linux & Enterprise Systems",
    capabilities: "OS management, patching and troubleshooting",
    icon: Terminal,
  },
  {
    domain: "Virtualization",
    capabilities: "Hypervisor and virtual machine management",
    icon: Layers,
  },
  {
    domain: "Cloud Infrastructure",
    capabilities: "Cloud administration and optimization",
    icon: Cloud,
  },
  {
    domain: "Storage & Backup",
    capabilities: "Storage monitoring and backup management",
    icon: HardDrive,
  },
  {
    domain: "Networking",
    capabilities: "Network monitoring and administration",
    icon: Network,
  },
  {
    domain: "HPC & AI Infrastructure",
    capabilities: "Cluster and infrastructure operations support",
    icon: Cpu,
  },
  {
    domain: "Security",
    capabilities: "Infrastructure hardening and security maintenance",
    icon: ShieldCheck,
  },
  {
    domain: "Automation",
    capabilities: "Automated operational workflows",
    icon: Activity,
  },
  {
    domain: "Applications",
    capabilities: "Application infrastructure and middleware support",
    icon: AppWindow,
  },
];

const WHY_TIS: readonly {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "An Extension of Your IT Team",
    description:
      "We work alongside your internal teams, complementing their capabilities rather than replacing their operational control.",
    icon: Users,
  },
  {
    title: "Multi-Vendor & Multi-Platform Expertise",
    description:
      "Manage complex infrastructure environments built around different technologies and deployment models.",
    icon: Layers,
  },
  {
    title: "Proactive, Not Just Reactive",
    description:
      "Go beyond incident resolution with preventive maintenance, continuous monitoring and infrastructure optimization.",
    icon: Activity,
  },
  {
    title: "Flexible Engagement Models",
    description:
      "Choose a support structure aligned with your infrastructure, internal capabilities and business requirements.",
    icon: RefreshCw,
  },
  {
    title: "Built for Long-Term Relationships",
    description:
      "Our focus extends beyond deployment, supporting infrastructure throughout its operational lifecycle.",
    icon: Handshake,
  },
];

const FAQS: readonly { q: string; a: string }[] = [
  {
    q: "Do you provide 24×7 infrastructure support?",
    a: "Continuous monitoring and round-the-clock technical support can be structured according to the agreed service scope and SLA.",
  },
  {
    q: "Can TIS Labs work alongside our existing IT team?",
    a: "Yes. Our co-managed service model is designed to complement internal IT teams and provide additional technical expertise.",
  },
  {
    q: "Do you provide on-site support?",
    a: "On-site technical assistance can be arranged based on location, project requirements and the agreed engagement model.",
  },
  {
    q: "Do you support multi-vendor infrastructure environments?",
    a: "Yes. Our services are designed to support heterogeneous infrastructure environments using multiple enterprise and open-source technologies.",
  },
  {
    q: "Can we choose which parts of our infrastructure to outsource?",
    a: "Yes. Managed services can be scoped around specific infrastructure components, platforms or operational responsibilities.",
  },
  {
    q: "Do you provide training and knowledge transfer?",
    a: "Yes. Administrator training, technical documentation and knowledge transfer can be included as part of implementation and support engagements.",
  },
];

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

const STEP_MS = 3600;

export function ManagedServicesContent() {
  const [activeCap, setActiveCap] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [stagePaused, setStagePaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    if (stagePaused || reduced) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % FRAMEWORK_STEPS.length);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [stagePaused, reduced]);

  const currentCap = MANAGED_CAPABILITIES[activeCap];
  const CurrentCapIcon = currentCap.icon;

  return (
    <div className="bg-white overflow-x-clip">
      {/* HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[calc(100svh-4rem)] lg:max-h-[700px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(125,211,252,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,211,252,0.22) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 75% 70% at 62% 45%, black 15%, transparent 80%)",
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, 26, -14, 0], y: [0, -16, 12, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-28 right-[8%] h-[420px] w-[540px] rounded-full bg-[#0284C7]/28 blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, -22, 16, 0], y: [0, 18, -14, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 left-[16%] h-[360px] w-[460px] rounded-full bg-[#14B8A6]/24 blur-[120px]"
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
              <SectionEyebrow label="MANAGED SERVICES, SUPPORT & ENABLEMENT" dark />
              <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.035em] text-white">
                Your Infrastructure. Our Responsibility.
              </h1>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Keep your technology running, your operations moving and your
                teams focused on what they do best.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#capabilities"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.48)] hover:bg-[#E0F2FE] transition-all"
                >
                  <span>Explore Managed Services</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </a>
                <Link
                  href="/contact-us#contact-form"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.08] backdrop-blur-md px-6 py-3 font-sans text-[14.5px] font-medium text-white hover:bg-white/[0.16] transition-colors"
                >
                  <span>Request a Proposal</span>
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <ManagedServicesHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 — Enterprise IT Support That Goes Beyond Fixing Problems */}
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
              initial={reduced ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-5"
            >
              <div>
                <SectionEyebrow label="Overview" />
                <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                  Enterprise IT Support That Goes Beyond Fixing Problems
                </h2>
              </div>
              <div className="space-y-4 font-sans text-[15.5px] leading-[1.68] text-[#334155]">
                <p>
                  Managing enterprise infrastructure requires continuous
                  attention, technical expertise and the ability to respond
                  quickly when something goes wrong.
                </p>
                <p>
                  TIS Labs provides managed services and technical support
                  designed to reduce operational complexity and improve the
                  reliability of your IT environment.
                </p>
                <p className="text-[#475569]">
                  Whether you need ongoing infrastructure management,
                  specialized technical expertise or support for a critical
                  project, we become an extension of your IT team.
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
                  src="/images/services/managed-services.jpg"
                  alt="Managed IT infrastructure operations and support engineering"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#040D19]/40 via-transparent to-[#14B8A6]/14"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Our Managed Services & Support Capabilities */}
      <section
        id="capabilities"
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Capabilities" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Our Managed Services &amp; Support Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-2">
              {MANAGED_CAPABILITIES.map((cap, idx) => {
                const isActive = idx === activeCap;
                const Icon = cap.icon;
                return (
                  <button
                    key={cap.num}
                    type="button"
                    onClick={() => setActiveCap(idx)}
                    onMouseEnter={() => setActiveCap(idx)}
                    className={cn(
                      "relative w-full overflow-hidden rounded-xl border px-4 py-3 text-left flex items-center justify-between gap-3 transition-all duration-300 cursor-pointer",
                      isActive
                        ? "border-[#0284C7]/50 bg-white shadow-[0_14px_34px_-20px_rgba(1,49,99,0.22)]"
                        : "border-[#E2E8F0] bg-white/70 hover:border-[#CBD5E1] hover:bg-white"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ms-cap-active-bar"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="pointer-events-none absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#013163] to-[#00D4FF]"
                      />
                    )}
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                          isActive
                            ? "bg-gradient-to-br from-[#013163] to-[#0284C7] text-white"
                            : "bg-[#EFF6FF] text-[#0284C7]"
                        )}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.85} />
                      </span>
                      <span
                        className={cn(
                          "font-display text-[14px] font-semibold truncate transition-colors",
                          isActive ? "text-[#0A2540]" : "text-[#475569]"
                        )}
                      >
                        {cap.num}. {cap.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-all",
                        isActive ? "text-[#0284C7] translate-x-0.5" : "text-slate-300"
                      )}
                      strokeWidth={2}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 flex">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCap.num}
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-7 sm:p-9 shadow-[0_22px_54px_-28px_rgba(1,49,99,0.16)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#14B8A6]"
                  />

                  <div>
                    <div className="flex items-center gap-3.5 mb-5">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#013163] to-[#0284C7] text-white shadow-[0_12px_24px_-10px_rgba(2,132,199,0.45)]">
                        <CurrentCapIcon className="h-5.5 w-5.5" strokeWidth={1.85} />
                      </span>
                      <span className="font-sans text-[13px] font-semibold text-[#0284C7]">
                        {currentCap.num}
                      </span>
                    </div>

                    <h3 className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#0A2540]">
                      {currentCap.title}
                    </h3>
                    <p className="mt-3 font-sans text-[15.5px] leading-[1.64] text-[#475569] max-w-[56ch]">
                      {currentCap.description}
                    </p>

                    <div className="mt-7 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {currentCap.bullets.map((bullet) => (
                        <div key={bullet} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 text-[#0284C7] shrink-0"
                            strokeWidth={2}
                          />
                          <span className="font-sans text-[14px] leading-[1.5] text-[#1E293B]">
                            {bullet}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Support That Fits the Way You Work */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Engagement Models" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Support That Fits the Way You Work
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ENGAGEMENT_MODELS.map((item, idx) => (
              <motion.article
                key={item.model}
                initial={reduced ? undefined : { opacity: 0, y: 16 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6 sm:p-7 hover:border-[#0284C7]/45 hover:bg-white hover:-translate-y-1 hover:shadow-[0_20px_44px_-22px_rgba(1,49,99,0.18)] transition-all duration-300"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r",
                    item.accent
                  )}
                />
                <h3 className="font-display text-[19px] font-bold tracking-[-0.015em] text-[#0A2540]">
                  {item.model}
                </h3>
                <p className="mt-2.5 font-sans text-[14.5px] leading-[1.6] text-[#475569]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — Built Around Your Operational Priorities */}
      <section className="relative overflow-hidden bg-[#040D19] text-white border-b border-white/10 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-[#0284C7]/20 blur-[120px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Operational Priorities" dark />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
              Built Around Your Operational Priorities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {OPERATIONAL_PRIORITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={reduced ? undefined : { opacity: 0, y: 16 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group rounded-2xl border border-white/12 bg-white/[0.04] p-6 sm:p-7 hover:border-[#00D4FF]/45 hover:bg-white/[0.07] transition-all duration-300"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7] to-[#14B8A6] text-[#040D19] mb-4">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <h3 className="font-display text-[20px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-slate-300">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 — Our Managed Services Framework (6-Stage Rail) */}
      <section
        className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20"
        onMouseEnter={() => setStagePaused(true)}
        onMouseLeave={() => setStagePaused(false)}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Framework" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Our Managed Services Framework
            </h2>
          </div>

          <div className="relative hidden lg:block mb-5 px-[8%]">
            <div className="h-[2px] w-full rounded-full bg-[#DCE6F0] overflow-hidden">
              <motion.div
                initial={false}
                animate={{
                  width: `${(activeStage / (FRAMEWORK_STEPS.length - 1)) * 100}%`,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
              />
            </div>
            <div className="absolute inset-x-[8%] top-1/2 -translate-y-1/2 flex justify-between">
              {FRAMEWORK_STEPS.map((stage, idx) => {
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FRAMEWORK_STEPS.map((stage, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border p-6 text-left flex flex-col justify-between transition-all duration-300 cursor-pointer",
                    isActive
                      ? "border-[#0284C7]/45 bg-[#F8FBFF] shadow-[0_22px_48px_-22px_rgba(1,49,99,0.22)] -translate-y-1"
                      : "border-[#E2E8F0] bg-[#FAFBFD] hover:border-[#CBD5E1] hover:bg-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="ms-framework-top-beam"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
                    />
                  )}
                  <div>
                    <span className="font-sans text-[12.5px] font-semibold text-[#0284C7]">
                      {stage.step}
                    </span>
                    <h3 className="mt-1 font-display text-[18px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[#475569]">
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
                            : { duration: STEP_MS / 1000, ease: "linear" }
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

      {/* SECTION 6 — One Partner Across Your Infrastructure */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Coverage" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              One Partner Across Your Infrastructure
            </h2>
            <p className="mt-3 font-sans text-[15.5px] leading-[1.6] text-[#475569]">
              Our managed services can extend across multiple technology
              domains.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {INFRASTRUCTURE_DOMAINS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.domain}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-5 hover:border-[#0284C7]/45 hover:shadow-[0_14px_30px_-20px_rgba(1,49,99,0.18)] transition-all"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF8FF] text-[#0284C7] mb-3.5">
                    <Icon className="h-4 w-4" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-[14.5px] font-semibold text-[#0A2540] leading-snug">
                    {item.domain}
                  </h3>
                  <p className="mt-1.5 font-sans text-[13px] leading-[1.52] text-[#475569]">
                    {item.capabilities}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7 — Why TIS Labs? */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Why TIS Labs?" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Why TIS Labs?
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
                    idx < 3 ? "md:col-span-2" : "md:col-span-3"
                  )}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white group-hover:border-transparent transition-all mb-4">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[#0A2540]">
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

      {/* SECTION 8 — Frequently Asked Questions */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-8">
          <div className="mb-10">
            <SectionEyebrow label="FAQs" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white divide-y divide-[#E2E8F0]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAFBFD] transition-colors cursor-pointer"
                  >
                    <span className="font-display text-[16px] sm:text-[17px] font-semibold text-[#0A2540]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#0284C7] transition-transform duration-200",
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

      {/* SECTION 9 — Final Call to Action */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[420px] sm:min-h-[460px] flex items-center">
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, 30, -14, 0], y: [0, -18, 12, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-[10%] h-[380px] w-[520px] rounded-full bg-[#0284C7]/28 blur-[120px]"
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
              <SectionEyebrow label="Managed Services, Support & Enablement" dark />
              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Focus on Your Business. We’ll Focus on Your Infrastructure.
              </h2>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Build a more reliable IT environment with the expertise,
                operational support and flexibility your organization needs.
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
                    <span>Talk to a Managed Services Expert</span>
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
