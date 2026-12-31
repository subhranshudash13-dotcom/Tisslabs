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
  Lock,
  RefreshCw,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";

const PROVIDERS = [
  {
    index: "01",
    title: "Data Centre Operators",
    description:
      "Deploy enterprise computing and storage infrastructure while expanding capabilities to support new classes of workloads.",
  },
  {
    index: "02",
    title: "Cloud Service Providers",
    description:
      "Build flexible private cloud environments and scalable resource pools for customer-facing infrastructure services.",
  },
  {
    index: "03",
    title: "Managed Hosting Providers",
    description:
      "Create centralised, manageable infrastructure platforms supporting multiple customers and enterprise applications.",
  },
  {
    index: "04",
    title: "GPU & AI Infrastructure Providers",
    description:
      "Deploy accelerated computing environments designed for AI development, inference and high-performance workloads.",
  },
  {
    index: "05",
    title: "Colocation Providers",
    description:
      "Extend traditional colocation offerings with integrated computing, storage and managed infrastructure capabilities.",
  },
  {
    index: "06",
    title: "Enterprise Infrastructure Providers",
    description:
      "Build customised infrastructure environments for organisations requiring dedicated computing resources.",
  },
] as const;

const INFRA_LAYERS = [
  {
    layer: "Layer 01 — Compute",
    title: "Enterprise Servers, HPC & Accelerated Computing",
    description:
      "Build the computational foundation using enterprise servers, CPU clusters and GPU-accelerated infrastructure.",
    items: [
      "Enterprise server infrastructure",
      "High-performance computing clusters",
      "GPU infrastructure",
      "Accelerated computing",
      "Scalable compute resources",
    ],
  },
  {
    layer: "Layer 02 — Storage",
    title: "Enterprise Storage & High-Performance File Systems",
    description:
      "Deploy storage architectures designed around capacity, throughput, scalability and workload requirements.",
    items: [
      "Enterprise storage systems",
      "Parallel file systems",
      "Shared storage environments",
      "High-throughput data access",
      "Scalable storage infrastructure",
    ],
  },
  {
    layer: "Layer 03 — Virtualisation & Cloud",
    title: "Private Cloud Infrastructure",
    description:
      "Create flexible virtualised environments capable of supporting multiple customers, applications and workloads.",
    items: [
      "Private cloud deployment",
      "Enterprise virtualisation",
      "Resource pooling",
      "Workload isolation",
      "Centralised infrastructure management",
    ],
  },
  {
    layer: "Layer 04 — Operating Platforms",
    title: "Linux & Open-Source Infrastructure",
    description:
      "Leverage enterprise-grade Linux and open-source technologies to build flexible infrastructure platforms.",
    items: [
      "Linux deployment and administration",
      "Open-source virtualisation",
      "HPC workload management",
      "Infrastructure automation",
      "Resource scheduling",
    ],
  },
  {
    layer: "Layer 05 — Operations",
    title: "Monitoring, Management & Support",
    description:
      "Maintain infrastructure performance, availability and operational efficiency through managed services.",
    items: [
      "24×7 infrastructure monitoring",
      "Incident management",
      "Preventive maintenance",
      "Performance optimisation",
      "Technical support",
    ],
  },
] as const;

const OPPORTUNITIES = [
  {
    index: "01",
    title: "Enterprise Private Cloud",
    description:
      "Build dedicated private cloud environments for organisations requiring greater control over their infrastructure and data.",
  },
  {
    index: "02",
    title: "High-Performance Computing as a Service",
    description:
      "Create shared HPC environments capable of supporting engineering, scientific and computational workloads.",
  },
  {
    index: "03",
    title: "GPU Infrastructure",
    description:
      "Deploy accelerated computing resources for organisations requiring infrastructure for AI training, inference and advanced data processing.",
  },
  {
    index: "04",
    title: "Managed Infrastructure Services",
    description:
      "Offer customers ongoing infrastructure management, monitoring, maintenance and technical support.",
  },
] as const;

const GROWTH_STAGES = [
  {
    step: "01",
    title: "Start",
    description:
      "Deploy the initial computing, storage and virtualisation infrastructure required for your service offering.",
  },
  {
    step: "02",
    title: "Consolidate",
    description:
      "Centralise infrastructure resources and simplify operational management.",
  },
  {
    step: "03",
    title: "Accelerate",
    description:
      "Introduce high-performance and GPU-accelerated computing capabilities for demanding workloads.",
  },
  {
    step: "04",
    title: "Expand",
    description:
      "Scale computing, storage and infrastructure resources as customer demand grows.",
  },
] as const;

const ARCH_PILLARS = [
  {
    index: "01",
    title: "High Availability",
    description:
      "Design infrastructure environments with redundancy and availability requirements aligned with customer workloads.",
  },
  {
    index: "02",
    title: "Resource Optimisation",
    description:
      "Improve utilisation of computing and storage resources through centralised management and virtualisation.",
  },
  {
    index: "03",
    title: "Security & Workload Isolation",
    description:
      "Strengthen infrastructure security and support separation between customer environments.",
  },
  {
    index: "04",
    title: "Flexible Technology Choices",
    description:
      "Combine technologies from multiple vendors and open-source ecosystems based on technical and commercial requirements.",
  },
  {
    index: "05",
    title: "Long-Term Operational Support",
    description:
      "Maintain infrastructure through ongoing monitoring, maintenance, upgrades and technical assistance.",
  },
] as const;

const TECH_LOGOS = [
  { name: "NVIDIA", src: "/images/tech/nvidia.svg" },
  { name: "Red Hat", src: "/images/partners/redhat.svg" },
  { name: "VMware", src: "/images/tech/vmware.svg" },
  { name: "NetApp", src: "/images/tech/netapp.svg" },
  { name: "Cisco", src: "/images/tech/cisco.svg" },
  { name: "Linux", src: "/images/tech/linux.svg" },
  { name: "Kubernetes", src: "/images/tech/kubernetes.svg" },
  { name: "OpenStack", src: "/images/tech/openstack.svg" },
] as const;

const TECH_CATEGORIES = [
  { index: "01", label: "Enterprise Computing", icon: Server },
  { index: "02", label: "GPU & Accelerated Computing", icon: Activity },
  { index: "03", label: "High-Performance Computing", icon: Cpu },
  { index: "04", label: "Private Cloud", icon: Layers },
  { index: "05", label: "Virtualisation", icon: Wrench },
  { index: "06", label: "Enterprise Storage", icon: Database },
  { index: "07", label: "Parallel File Systems", icon: RefreshCw },
  { index: "08", label: "Linux Platforms", icon: Terminal },
  { index: "09", label: "Infrastructure Monitoring", icon: ShieldCheck },
  { index: "10", label: "Information Security", icon: Lock },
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

export function DataCentersContent() {
  const [activeGrowth, setActiveGrowth] = useState(0);

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[480px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]"
        >
          <Image
            src="/images/industries/datacenters.jpg"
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
            <SectionEyebrow label="Data Centers & Cloud Providers" dark />
            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-medium leading-[1.07] tracking-[-0.035em] text-white text-balance">
              Build for the Next Era of Computing.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-2xl">
              High-performance infrastructure for organisations that power, host
              and deliver digital services.
            </p>
            <p className="mt-3 text-[15px] leading-[1.6] text-slate-300/85 max-w-2xl">
              TIS Labs helps data centre operators, cloud providers and
              infrastructure service providers design, deploy and scale
              computing environments built for increasingly demanding workloads.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#building-blocks"
                className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
              >
                <span>Explore Infrastructure Solutions</span>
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

      {/* 2. MINIMAL EDITORIAL — Infrastructure Is the Product */}
      <section className="relative overflow-hidden bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <Image
          src="/images/industries/why-engineering-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-22"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#040D19]/95 via-[#061527]/85 to-[#040D19]/92"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <SectionEyebrow label="Perspective" dark />
          <h2 className="text-[34px] sm:text-[46px] font-bold leading-[1.06] tracking-[-0.03em] text-white max-w-4xl">
            Infrastructure Is the Product
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-[15.5px] leading-[1.65] text-slate-300">
            <p>
              For infrastructure providers, technology is not simply an
              operational requirement. It is the foundation of the service being
              delivered.
            </p>
            <p>
              The rapid growth of artificial intelligence, accelerated
              computing, enterprise cloud adoption and data-intensive
              applications is changing what customers expect from their
              infrastructure providers.
            </p>
            <p>
              TIS Labs brings together computing, storage, virtualisation and
              infrastructure management technologies to help providers build
              flexible, scalable and commercially viable infrastructure
              platforms.
            </p>
          </div>
        </div>
      </section>

      {/* 3. DESIGNED FOR INFRASTRUCTURE PROVIDERS */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Who We Serve" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Designed for Infrastructure Providers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0]">
            {PROVIDERS.map((item) => (
              <article
                key={item.index}
                className="group border-r border-b border-[#E2E8F0] p-7 hover:bg-[#F6F9FC] transition-colors flex flex-col justify-between min-h-[175px]"
              >
                <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                  {item.index}
                </span>
                <div className="mt-6">
                  <h3 className="text-[19px] font-medium text-[#0A2540]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LAYERED INFRASTRUCTURE STACK — Layer 01 to Layer 05 */}
      <section
        id="building-blocks"
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Architecture Stack" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              The Building Blocks of Modern Infrastructure
            </h2>
          </div>

          <div className="border border-[#E2E8F0] bg-white divide-y divide-[#E2E8F0]">
            {INFRA_LAYERS.map((layer, idx) => (
              <article
                key={layer.layer}
                className="grid grid-cols-1 lg:grid-cols-12 hover:bg-[#FAFBFD] transition-colors"
              >
                <div className="lg:col-span-3 p-6 sm:p-7 bg-[#061527] text-white flex flex-col justify-center">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#00D4FF]">
                    {layer.layer}
                  </span>
                  <div className="mt-3 w-full h-1 bg-white/10">
                    <div
                      className="h-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                      style={{ width: `${(idx + 1) * 20}%` }}
                    />
                  </div>
                </div>
                <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-center lg:border-r border-[#E2E8F0]">
                  <h3 className="text-[20px] font-medium tracking-[-0.015em] text-[#0A2540]">
                    {layer.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.58] text-[#475569]">
                    {layer.description}
                  </p>
                </div>
                <div className="lg:col-span-4 p-6 sm:p-7 flex items-center">
                  <ul className="space-y-1.5 w-full">
                    {layer.items.map((item, i) => (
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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXPAND BEYOND TRADITIONAL INFRASTRUCTURE — 4 Commercial Cards */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Commercial Opportunities" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Expand Beyond Traditional Infrastructure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {OPPORTUNITIES.map((opp) => (
              <article
                key={opp.index}
                className="group relative rounded-sm border border-[#E2E8F0] bg-[#FAFBFD] p-8 sm:p-10 hover:border-[#0284C7]/60 hover:bg-white transition-all"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#013163] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />
                <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                  {opp.index}
                </span>
                <h3 className="mt-4 text-[24px] sm:text-[26px] font-medium tracking-[-0.02em] text-[#0A2540]">
                  {opp.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569]">
                  {opp.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HORIZONTAL GROWTH PROGRESSION — Start → Consolidate → Accelerate → Expand */}
      <section className="bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Growth Model" dark />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
              Scale Without Rebuilding Everything
            </h2>
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-[22px] left-6 right-6 h-px bg-gradient-to-r from-[#00D4FF]/60 via-[#0284C7]/60 to-white/25"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {GROWTH_STAGES.map((stage, idx) => {
                const isActive = idx === activeGrowth;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onMouseEnter={() => setActiveGrowth(idx)}
                    onClick={() => setActiveGrowth(idx)}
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
                      <h3 className="text-[21px] font-medium text-white">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.58] text-slate-300">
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

      {/* 7. INFRASTRUCTURE PERFORMANCE STARTS WITH THE RIGHT ARCHITECTURE */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Architecture Principles" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Infrastructure Performance Starts with the Right Architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E2E8F0]">
            {ARCH_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border-r border-b border-[#E2E8F0] p-6 flex flex-col justify-between min-h-[195px] hover:bg-[#F6F9FC] transition-colors"
              >
                <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                  {pillar.index}
                </span>
                <div className="mt-5">
                  <h3 className="text-[17.5px] font-medium text-[#0A2540] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.58] text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR TECHNOLOGY ECOSYSTEM — Logo Wall + Categories */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Our Technology Ecosystem
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#475569]">
                TIS Labs works across enterprise infrastructure and open-source
                technology ecosystems to deliver solutions that align with your
                infrastructure strategy.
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

          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[#E2E8F0] bg-white mb-6">
            {TECH_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="border-r border-b border-[#E2E8F0] h-[88px] flex items-center justify-center p-5"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={120}
                  height={36}
                  unoptimized
                  className="h-8 w-auto max-w-[116px] object-contain opacity-85"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E2E8F0] bg-white">
            {TECH_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.index}
                  className="border-r border-b border-[#E2E8F0] p-5 flex items-center justify-between gap-3"
                >
                  <span className="text-[13.5px] font-medium text-[#0A2540]">
                    {cat.label}
                  </span>
                  <Icon className="h-4 w-4 text-[#0284C7] shrink-0" strokeWidth={1.75} />
                </div>
              );
            })}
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
            Build Infrastructure People Can Build On
          </h2>
          <p className="mt-3 text-[17px] font-medium text-[#7DD3FC]">
            Your customers are building the future. Give them the infrastructure
            to do it.
          </p>
          <p className="mt-3 text-[16px] leading-[1.62] text-slate-200 max-w-2xl mx-auto">
            Whether you are expanding a data centre, launching a private cloud
            offering, deploying GPU infrastructure or modernising existing
            computing environments, TIS Labs can help you design and deploy the
            right foundation.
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
