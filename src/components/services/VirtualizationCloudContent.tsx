"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Cloud,
  Cpu,
  Layers,
  RefreshCw,
  Server,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CAPABILITIES = [
  {
    index: "01",
    icon: Server,
    title: "Server Virtualization",
    description:
      "Consolidate physical servers and improve resource utilization through virtualized computing environments.",
  },
  {
    index: "02",
    icon: Cloud,
    title: "Private Cloud Infrastructure",
    description:
      "Build dedicated cloud environments that provide flexibility while maintaining organizational control.",
  },
  {
    index: "03",
    icon: Layers,
    title: "Hybrid Cloud Architecture",
    description:
      "Connect on-premises infrastructure with cloud environments to create unified technology ecosystems.",
  },
  {
    index: "04",
    icon: Cpu,
    title: "Virtual Machine Management",
    description:
      "Deploy, configure and manage virtual machines across enterprise infrastructure.",
  },
  {
    index: "05",
    icon: RefreshCw,
    title: "Infrastructure Consolidation",
    description:
      "Reduce hardware sprawl and operational complexity by consolidating infrastructure resources.",
  },
  {
    index: "06",
    icon: Activity,
    title: "Virtual Infrastructure Optimization",
    description:
      "Improve performance, availability and resource allocation across virtualized environments.",
  },
] as const;

const SERVICES_TABLE = [
  { name: "Server Virtualization", description: "Virtualize physical servers and computing resources." },
  { name: "Virtual Infrastructure Deployment", description: "Design and deploy enterprise virtualization environments." },
  { name: "Private Cloud Deployment", description: "Build dedicated cloud infrastructure." },
  { name: "Hybrid Cloud Integration", description: "Connect on-premises and cloud environments." },
  { name: "Virtual Machine Migration", description: "Transition workloads between physical and virtual environments." },
  { name: "Physical-to-Virtual Migration", description: "Migrate existing physical systems into virtualized infrastructure." },
  { name: "Virtual-to-Virtual Migration", description: "Move workloads between virtualization platforms." },
  { name: "Virtual Infrastructure Management", description: "Manage hosts, clusters and virtual machines." },
  { name: "Resource Optimization", description: "Optimize CPU, memory, storage and computing allocation." },
  { name: "Virtual Infrastructure Upgrades", description: "Modernize existing virtualization environments." },
  { name: "High-Availability Configuration", description: "Improve availability across virtualized infrastructure." },
  { name: "Virtual Infrastructure Troubleshooting", description: "Diagnose and resolve infrastructure-level issues." },
] as const;

const COMPARISON_ROWS = [
  { traditional: "Hardware-dependent workloads", virtualized: "Hardware-independent workloads" },
  { traditional: "Lower resource utilization", virtualized: "Improved resource utilization" },
  { traditional: "Complex physical expansion", virtualized: "Flexible capacity expansion" },
  { traditional: "Manual provisioning", virtualized: "Faster provisioning" },
  { traditional: "Hardware sprawl", virtualized: "Consolidated infrastructure" },
  { traditional: "Limited workload mobility", virtualized: "Greater workload mobility" },
] as const;

const DEPLOYMENT_MODELS = [
  {
    index: "01",
    title: "Private Cloud",
    description:
      "Build a dedicated cloud environment that provides greater control, flexibility and alignment with organizational requirements.",
  },
  {
    index: "02",
    title: "Hybrid Cloud",
    description:
      "Bring together on-premises and cloud infrastructure to support workloads across different environments.",
  },
  {
    index: "03",
    title: "Virtualized Data Centers",
    description:
      "Modernize traditional data centers through consolidated, software-driven infrastructure.",
  },
  {
    index: "04",
    title: "Dedicated Enterprise Cloud",
    description:
      "Develop cloud environments tailored to specific enterprise workloads and operational needs.",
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

const TECH_PLATFORMS = [
  "VMware",
  "Microsoft Hyper-V",
  "KVM",
  "Proxmox VE",
  "OpenStack",
  "Red Hat OpenShift Virtualization",
] as const;

const WHY_TIS = [
  {
    index: "01",
    title: "Enterprise infrastructure expertise",
    description:
      "We understand the relationship between computing, storage, networking and virtualization.",
  },
  {
    index: "02",
    title: "Workload-first architecture",
    description:
      "We design environments around business applications rather than forcing workloads into predefined architectures.",
  },
  {
    index: "03",
    title: "Open and interoperable technologies",
    description:
      "We support flexible technology choices based on enterprise requirements.",
  },
  {
    index: "04",
    title: "Built for long-term scalability",
    description:
      "Our focus extends beyond deployment to performance, manageability and future expansion.",
  },
] as const;

const INDUSTRIES = [
  { name: "Government & Public Sector", href: "/industries/government-public-sector" },
  { name: "Banking & Financial Services", href: "/industries#banking-financial-services" },
  { name: "Manufacturing & Industrial", href: "/industries/manufacturing" },
  { name: "Research & Education", href: "/industries/research-education" },
  { name: "Healthcare & Life Sciences", href: "/industries/healthcare-life-sciences" },
  { name: "Technology, IT & Telecommunications", href: "/industries/technology-it-telecom" },
  { name: "Energy & Utilities", href: "/industries/energy-utilities" },
  { name: "Data Centers & Cloud Service Providers", href: "/industries/data-centers-cloud-providers" },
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

function SectionEyebrow({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span
        aria-hidden="true"
        className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
      />
      <span
        className={
          dark
            ? "font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#00D4FF]"
            : "font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#013163]"
        }
      >
        {label}
      </span>
    </div>
  );
}

export function VirtualizationCloudContent() {
  const [viewMode, setViewMode] = useState<"compare" | "before" | "after">("compare");
  const [activeStage, setActiveStage] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[480px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%]"
        >
          <Image
            src="/images/services/virtualization.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-center opacity-45"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #040D19 0%, rgba(4,13,25,0.88) 40%, rgba(1,49,99,0.28) 100%)",
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-40"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-300 hover:text-[#00D4FF] transition-colors mb-7"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Back to Services</span>
          </Link>

          <div className="max-w-3xl">
            <SectionEyebrow label="Virtualization & Cloud Infrastructure" dark />
            <h1 className="text-[36px] sm:text-[48px] lg:text-[54px] font-medium leading-[1.06] tracking-[-0.035em] text-white text-balance">
              Your infrastructure. Without the limitations.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-2xl">
              Transform traditional infrastructure into flexible, scalable and
              intelligent computing environments with enterprise virtualization
              and cloud solutions from TIS Labs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us#contact-form"
                className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
              >
                <span>Talk to an Expert</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
              </Link>
              <Link
                href="/contact-us#contact-form"
                className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/[0.06] px-6 py-3 text-[14.5px] font-medium text-white hover:bg-white/[0.12] transition-colors"
              >
                <span>Request a Proposal</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionEyebrow label="Introduction" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Move beyond traditional infrastructure.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-[16px] leading-[1.68] text-[#334155]">
            <p>
              Modern enterprises need infrastructure that can adapt to changing
              workloads, business requirements and technology demands. Rigid,
              hardware-dependent environments often limit scalability, increase
              complexity and create operational inefficiencies.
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
        </div>
      </section>

      {/* 3. OUR CAPABILITIES */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Our Capabilities" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Make infrastructure work smarter.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0] bg-white">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.index}
                  className="group relative border-r border-b border-[#E2E8F0] p-7 flex flex-col justify-between hover:bg-[#F8FAFC] transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#013163] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <div className="flex items-center justify-between mb-6">
                    <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#E2E8F0] bg-[#F6F9FC] text-[#013163] group-hover:border-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                      {cap.index}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[18.5px] font-medium text-[#0A2540]">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.58] text-[#475569]">
                      {cap.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES TABLE */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <SectionEyebrow label="Our Services" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Infrastructure designed around your business.
            </h2>
          </div>

          <div className="border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {SERVICES_TABLE.map((row, idx) => (
              <div
                key={row.name}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 px-6 py-4.5 hover:bg-[#F6F9FC] transition-colors items-baseline"
              >
                <div className="md:col-span-5 flex items-baseline gap-3">
                  <span className="font-mono text-[10.5px] font-semibold text-[#0284C7] shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15.5px] font-medium text-[#0A2540]">
                    {row.name}
                  </span>
                </div>
                <p className="md:col-span-7 text-[14.5px] text-[#475569]">
                  {row.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE BEFORE-AND-AFTER INFRASTRUCTURE TRANSFORMATION */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Infrastructure Transformation" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                From physical infrastructure to intelligent environments.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#475569]">
                Transform the way your organization deploys, consumes and
                manages computing resources.
              </p>
            </div>

            <div className="inline-flex border border-[#CBD5E1] bg-white p-1 self-start">
              {(
                [
                  { id: "compare", label: "Side by Side" },
                  { id: "before", label: "Traditional" },
                  { id: "after", label: "Virtualized" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewMode(tab.id)}
                  className={cn(
                    "px-4 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer",
                    viewMode === tab.id
                      ? "bg-[#061527] text-white"
                      : "text-[#475569] hover:text-[#0A2540]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-[#E2E8F0] bg-white overflow-hidden">
            <div
              className={cn(
                "grid bg-[#061527] text-white",
                viewMode === "compare" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
              )}
            >
              {viewMode !== "after" && (
                <div className={cn("px-6 sm:px-8 py-4", viewMode === "compare" && "md:border-r border-white/12")}>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-300">
                    Traditional Infrastructure
                  </span>
                </div>
              )}
              {viewMode !== "before" && (
                <div className="px-6 sm:px-8 py-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#00D4FF]">
                    Virtualized Infrastructure
                  </span>
                </div>
              )}
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {COMPARISON_ROWS.map((row, idx) => (
                <div
                  key={row.traditional}
                  className={cn(
                    "grid",
                    viewMode === "compare" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
                  )}
                >
                  {viewMode !== "after" && (
                    <div
                      className={cn(
                        "px-6 sm:px-8 py-5 flex items-center gap-4",
                        viewMode === "compare" && "md:border-r border-[#E2E8F0]"
                      )}
                    >
                      <span className="font-mono text-[11px] text-slate-400">
                        0{idx + 1}
                      </span>
                      <span className="text-[15px] text-[#475569]">
                        {row.traditional}
                      </span>
                    </div>
                  )}
                  {viewMode !== "before" && (
                    <div className="px-6 sm:px-8 py-5 flex items-center gap-3 bg-[#FAFBFD]">
                      <ArrowRight className="h-4 w-4 text-[#0284C7] shrink-0" strokeWidth={2} />
                      <span className="text-[15px] font-medium text-[#0A2540]">
                        {row.virtualized}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLOUD DEPLOYMENT MODELS */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Cloud Deployment Models" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Cloud doesn&rsquo;t have to mean one thing.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E8F0]">
            {DEPLOYMENT_MODELS.map((model) => (
              <div
                key={model.index}
                className="border-r border-b border-[#E2E8F0] p-7 hover:bg-[#F6F9FC] transition-colors flex flex-col justify-between min-h-[190px]"
              >
                <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                  {model.index}
                </span>
                <div className="mt-6">
                  <h3 className="text-[19px] font-medium text-[#0A2540]">
                    {model.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#475569]">
                    {model.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR APPROACH — Horizontal 5-Stage Journey */}
      <section className="bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Our Approach" dark />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
              A structured path to infrastructure modernization.
            </h2>
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-[22px] left-6 right-6 h-px bg-gradient-to-r from-[#00D4FF]/60 via-[#0284C7]/60 to-white/25"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {APPROACH_STAGES.map((stage, idx) => {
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

      {/* 8. TECHNOLOGY ECOSYSTEM */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Flexibility without technology lock-in.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#475569]">
                We help organizations evaluate technologies based on workload
                requirements, existing investments and long-term infrastructure
                objectives.
              </p>
            </div>
            <Link
              href="/ecosystem"
              className="group shrink-0 inline-flex items-center gap-2 rounded-sm bg-[#0A2540] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#0284C7] transition-colors"
            >
              <span>Explore Our Ecosystem</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0] bg-white">
            {TECH_PLATFORMS.map((plat, idx) => (
              <div
                key={plat}
                className="border-r border-b border-[#E2E8F0] p-6 flex items-center justify-between gap-4"
              >
                <span className="text-[15px] font-medium text-[#0A2540]">
                  {plat}
                </span>
                <span className="font-mono text-[10.5px] font-semibold text-[#0284C7]">
                  0{idx + 1}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[12px] text-[#64748B]">
            Technology list is indicative and does not imply formal partnership.
          </p>
        </div>
      </section>

      {/* 9. WHY TIS LABS */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Why TIS Labs" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Virtualization backed by real infrastructure thinking.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E8F0]">
            {WHY_TIS.map((item) => (
              <div
                key={item.index}
                className="border-r border-b border-[#E2E8F0] p-7 hover:bg-[#F6F9FC] transition-colors flex flex-col justify-between"
              >
                <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                  {item.index}
                </span>
                <div className="mt-6">
                  <h3 className="text-[18px] font-medium text-[#0A2540]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INDUSTRIES WE SERVE */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Industries We Serve" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Flexible infrastructure for demanding environments.
              </h2>
            </div>
            <Link
              href="/industries"
              className="group shrink-0 inline-flex items-center gap-2 rounded-sm border border-[#CBD5E1] bg-white px-5 py-2.5 text-[14px] font-medium text-[#0A2540] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
            >
              <span>Explore Industries</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E8F0] bg-white">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.name}
                href={ind.href}
                className="group border-r border-b border-[#E2E8F0] p-5 flex items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors"
              >
                <span className="text-[14px] font-medium text-[#0A2540] group-hover:text-[#0284C7] transition-colors">
                  {ind.name}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#0284C7] shrink-0" strokeWidth={1.75} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-8">
          <div className="mb-10">
            <SectionEyebrow label="FAQ" />
            <h2 className="text-[30px] sm:text-[36px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Frequently asked questions.
            </h2>
          </div>

          <div className="border-t border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[16px] font-medium text-[#0A2540]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4.5 w-4.5 text-[#0284C7] shrink-0 transition-transform",
                        isOpen && "rotate-180"
                      )}
                      strokeWidth={1.85}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-[15px] leading-[1.62] text-[#475569] pr-8">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#040D19] text-white py-16 sm:py-20">
        <Image
          src="/images/industries/cta-horizon.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, rgba(4,13,25,0.92) 0%, rgba(1,49,99,0.78) 55%, rgba(27,28,94,0.88) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6 md:px-8 text-center">
          <div className="inline-flex justify-center mb-4">
            <SectionEyebrow label="Infrastructure Without Boundaries" dark />
          </div>
          <h2 className="text-[30px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.03em] text-white text-balance">
            Make room for what&rsquo;s next.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.62] text-slate-200 max-w-2xl mx-auto">
            Build a more flexible, scalable and resilient infrastructure
            environment with TIS Labs.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact-us#contact-form"
              className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
            >
              <span>Talk to an Expert</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
            </Link>
            <Link
              href="/contact-us#contact-form"
              className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/10 px-6 py-3 text-[14.5px] font-medium text-white hover:bg-white/20 transition-colors"
            >
              <span>Request a Proposal</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
