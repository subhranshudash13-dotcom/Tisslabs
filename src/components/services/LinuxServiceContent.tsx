"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const CAPABILITIES = [
  {
    index: "01",
    cmd: "ansible-playbook provision-rhel.yml",
    title: "Enterprise Linux Deployment",
    description:
      "Deploy Linux environments designed around your infrastructure, workload and operational requirements.",
  },
  {
    index: "02",
    cmd: "systemctl list-units --state=active",
    title: "System Administration",
    description:
      "Manage enterprise Linux systems, configurations, updates and day-to-day infrastructure operations.",
  },
  {
    index: "03",
    cmd: "tuned-adm profile throughput-performance",
    title: "Performance Optimization",
    description:
      "Identify bottlenecks and optimize system performance for demanding enterprise workloads.",
  },
  {
    index: "04",
    cmd: "leapp upgrade --target 9.4",
    title: "Migration & Modernization",
    description:
      "Transition from legacy operating environments to modern Linux-based infrastructure.",
  },
  {
    index: "05",
    cmd: "oscap xccdf eval --profile cis",
    title: "System Hardening",
    description:
      "Strengthen Linux environments through secure configurations and controlled access.",
  },
  {
    index: "06",
    cmd: "pcs status --full",
    title: "High Availability",
    description:
      "Design resilient system architectures that minimize downtime and maintain business continuity.",
  },
] as const;

const SERVICES_LIST = [
  { name: "Enterprise Linux Installation & Configuration", description: "Deploy and configure Linux systems for enterprise workloads." },
  { name: "Linux System Administration", description: "Manage users, services, configurations and system operations." },
  { name: "Linux Migration Services", description: "Transition workloads from existing platforms to Linux environments." },
  { name: "Operating System Upgrades", description: "Plan and execute operating system upgrades." },
  { name: "Linux Performance Tuning", description: "Optimize system resources and workload performance." },
  { name: "Patch Management", description: "Maintain system stability through structured updates." },
  { name: "Linux Security Hardening", description: "Reduce exposure through secure system configurations." },
  { name: "High-Availability Configuration", description: "Build resilient Linux-based system environments." },
  { name: "Backup & Recovery Configuration", description: "Protect critical system configurations and data." },
  { name: "Linux Troubleshooting", description: "Diagnose and resolve operating system-level issues." },
] as const;

const ENVIRONMENTS = [
  {
    index: "01",
    title: "Enterprise Servers",
    description:
      "Reliable Linux environments for business-critical applications and workloads.",
    image: "/images/services/linux.jpg",
  },
  {
    index: "02",
    title: "HPC & AI Infrastructure",
    description:
      "Optimized operating environments for compute-intensive workloads.",
    image: "/images/success-story/hpc-main.jpg",
  },
  {
    index: "03",
    title: "Cloud Infrastructure",
    description:
      "Linux foundations for private, public and hybrid cloud environments.",
    image: "/images/industries/datacenters.jpg",
  },
  {
    index: "04",
    title: "Data & Application Platforms",
    description:
      "Stable environments for databases, applications and enterprise platforms.",
    image: "/images/success-story/hpc-compute.jpg",
  },
] as const;

const APPROACH_TIMELINE = [
  {
    step: "01",
    cmd: "$ tis-audit --discover",
    title: "Understand",
    description:
      "Evaluate your existing infrastructure, applications and operational requirements.",
  },
  {
    step: "02",
    cmd: "$ tis-arch --blueprint linux",
    title: "Architect",
    description:
      "Design the right operating system environment, configuration and deployment strategy.",
  },
  {
    step: "03",
    cmd: "$ ansible-playbook deploy.yml",
    title: "Deploy",
    description:
      "Implement and configure systems according to enterprise requirements.",
  },
  {
    step: "04",
    cmd: "$ sysctl --apply tuned-profile",
    title: "Optimize",
    description:
      "Improve performance, stability, security and resource utilization.",
  },
  {
    step: "05",
    cmd: "$ systemctl status tis-noc.service",
    title: "Manage",
    description:
      "Support your Linux environment as your infrastructure evolves.",
  },
] as const;

const LINUX_DISTROS = [
  "Red Hat Enterprise Linux",
  "SUSE Linux Enterprise",
  "Ubuntu",
  "Rocky Linux",
  "AlmaLinux",
] as const;

const WHY_TIS = [
  {
    number: "01.",
    title: "Infrastructure-first approach",
    description:
      "We understand how Linux interacts with computing, networking, storage and virtualization environments.",
  },
  {
    number: "02.",
    title: "Workload-driven engineering",
    description:
      "Configurations are designed around actual application and infrastructure requirements.",
  },
  {
    number: "03.",
    title: "Open-source expertise",
    description:
      "We embrace the flexibility and interoperability of open-source technologies.",
  },
  {
    number: "04.",
    title: "Long-term operational focus",
    description:
      "We prioritize maintainability, performance and stability throughout the infrastructure lifecycle.",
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
    q: "Does TIS Labs provide enterprise Linux deployment services?",
    a: "Yes. We support Linux installation, configuration, optimization and administration based on organizational requirements.",
  },
  {
    q: "Can TIS Labs help migrate existing systems to Linux?",
    a: "Yes. We can assess existing environments and develop a migration strategy suited to your workloads and operational constraints.",
  },
  {
    q: "Does TIS Labs support multiple Linux distributions?",
    a: "Our approach is designed to accommodate different enterprise Linux distributions based on technical and business requirements.",
  },
  {
    q: "Can TIS Labs manage existing Linux infrastructure?",
    a: "Yes. System administration, troubleshooting, patch management and ongoing support can be scoped according to your requirements.",
  },
  {
    q: "Does TIS Labs support Linux environments for HPC and AI workloads?",
    a: "Yes. Linux infrastructure for compute-intensive workloads is part of our broader infrastructure focus.",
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

export function LinuxServiceContent() {
  const [activeCap, setActiveCap] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const selectedCap = CAPABILITIES[activeCap];

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO — Atmospheric Photography + Terminal Overlay */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[520px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[60%]"
        >
          <Image
            src="/images/services/linux.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-center opacity-42"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #040D19 0%, rgba(4,13,25,0.9) 38%, rgba(1,49,99,0.28) 100%)",
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-35"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-300 hover:text-[#00D4FF] transition-colors mb-7"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Back to Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <SectionEyebrow label="Linux & Enterprise Systems" dark />
              <h1 className="text-[38px] sm:text-[50px] lg:text-[56px] font-medium leading-[1.05] tracking-[-0.035em] text-white text-balance">
                Built on Linux. Engineered for what&rsquo;s next.
              </h1>
              <p className="mt-5 text-[16.5px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-2xl">
                From mission-critical servers to high-performance computing
                environments, TIS Labs helps organizations build, manage and
                optimize enterprise Linux infrastructure.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact-us#contact-form"
                  className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
                >
                  <span>Talk to a Linux Expert</span>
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

            {/* Slim frameless CLI status readout */}
            <div className="lg:col-span-5 lg:border-l border-white/15 lg:pl-8 font-mono text-[12.5px] space-y-2.5 text-slate-300">
              <p><span className="text-[#00D4FF]">$</span> uname -r</p>
              <p className="text-slate-400">6.8-enterprise · x86_64 · GNU/Linux</p>
              <p className="pt-2"><span className="text-[#00D4FF]">$</span> systemctl status tis-ha-cluster</p>
              <p className="text-[#34D399]">● active (running) — 24×7 managed</p>
              <p className="pt-2"><span className="text-[#00D4FF]">$</span> tuned-adm active</p>
              <p className="text-white">throughput-performance</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION — Open Asymmetric Typography */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <SectionEyebrow label="Introduction" />
            <h2 className="text-[32px] sm:text-[42px] font-medium leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              The operating foundation of modern infrastructure.
            </h2>
          </div>
          <div className="lg:col-span-6 space-y-5 text-[16.5px] leading-[1.7] text-[#334155]">
            <p>
              Linux powers some of the world&rsquo;s most demanding computing
              environments. Its flexibility, stability and scalability make it a
              critical foundation for enterprises, research institutions, cloud
              platforms and high-performance computing systems.
            </p>
            <p>
              At TIS Labs, we help organizations harness the full potential of
              Linux through infrastructure deployment, system optimization,
              migration and ongoing administration.
            </p>
            <p className="text-[#475569]">
              Whether you are modernizing legacy systems or building a new
              computing environment, our approach combines open-source
              flexibility with enterprise-grade reliability.
            </p>
          </div>
        </div>
      </section>

      {/* 3. OUR CAPABILITIES — Boxless Interactive Two-Column Showcase */}
      <section className="bg-[#F6F9FC] border-y border-[#E2E8F0] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <SectionEyebrow label="Our Capabilities" />
            <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.03em] text-[#0A2540]">
              More than an operating system.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Clean hairline list, zero boxes */}
            <div className="lg:col-span-6 divide-y divide-[#CBD5E1]/70 border-y border-[#CBD5E1]/70">
              {CAPABILITIES.map((cap, idx) => {
                const isActive = idx === activeCap;
                return (
                  <button
                    key={cap.index}
                    type="button"
                    onMouseEnter={() => setActiveCap(idx)}
                    onClick={() => setActiveCap(idx)}
                    className={cn(
                      "w-full py-5 pl-4 pr-2 text-left flex items-baseline gap-5 transition-all border-l-2 cursor-pointer",
                      isActive
                        ? "border-l-[#0284C7] text-[#0A2540]"
                        : "border-l-transparent text-[#64748B] hover:text-[#0A2540]"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[11px] font-semibold shrink-0",
                        isActive ? "text-[#0284C7]" : "text-slate-400"
                      )}
                    >
                      {cap.index}
                    </span>
                    <span
                      className={cn(
                        "text-[19px] sm:text-[21px] tracking-[-0.015em] flex-1",
                        isActive ? "font-semibold" : "font-normal"
                      )}
                    >
                      {cap.title}
                    </span>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-all self-center",
                        isActive
                          ? "text-[#0284C7] opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-2"
                      )}
                      strokeWidth={1.85}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Deep Navy Open Editorial Spotlight */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <div className="relative overflow-hidden bg-[#061527] text-white p-8 sm:p-11 min-h-[340px] flex flex-col justify-between">
                <Image
                  src="/images/success-story/hpc-fabric.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center opacity-22"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-[#061527]/92 via-[#061527]/78 to-[#013163]/85"
                />
                <div className="relative z-10">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF]">
                    Capability {selectedCap.index} / 06
                  </span>
                  <h3 className="mt-4 text-[26px] sm:text-[32px] font-medium leading-[1.15] tracking-[-0.025em] text-white">
                    {selectedCap.title}
                  </h3>
                  <p className="mt-4 text-[16px] leading-[1.68] text-slate-200 max-w-lg">
                    {selectedCap.description}
                  </p>
                </div>

                <div className="relative z-10 mt-10 pt-5 border-t border-white/15 font-mono text-[12.5px] text-[#7DD3FC]">
                  <span className="text-[#00D4FF] mr-2">$</span>
                  {selectedCap.cmd}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR LINUX SERVICES — Spacious Open Two-Column Index */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <SectionEyebrow label="Our Linux Services" />
            <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.03em] text-[#0A2540]">
              Services for every stage of your Linux journey.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
            {SERVICES_LIST.map((row, idx) => (
              <div
                key={row.name}
                className="py-6 flex items-baseline gap-5 border-b border-[#E2E8F0]"
              >
                <span className="font-mono text-[11px] font-semibold text-[#0284C7] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[17px] font-medium text-[#0A2540]">
                    {row.name}
                  </h3>
                  <p className="mt-1 text-[14.5px] leading-[1.58] text-[#475569]">
                    {row.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LINUX ACROSS ENVIRONMENTS — Edge-to-Edge Photographic Strip */}
      <section className="bg-[#061527] text-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 mb-12">
          <SectionEyebrow label="Environments" dark />
          <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.03em] text-white">
            One foundation. Multiple possibilities.
          </h2>
        </div>

        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ENVIRONMENTS.map((env) => (
            <article
              key={env.index}
              className="group relative overflow-hidden min-h-[290px] flex items-end bg-[#040D19]"
            >
              <Image
                src={env.image}
                alt={env.title}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-center opacity-55 transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#040D19]/95 via-[#040D19]/55 to-transparent"
              />
              <div className="relative z-10 p-6">
                <span className="font-mono text-[10.5px] font-semibold text-[#00D4FF]">
                  {env.index}
                </span>
                <h3 className="mt-1.5 text-[20px] font-medium text-white">
                  {env.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-slate-200/90">
                  {env.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. OUR APPROACH — Open Borderless Vertical Terminal Timeline */}
      <section className="bg-[#040D19] text-white border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <SectionEyebrow label="Our Approach" dark />
            <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.03em] text-white">
              Engineering Linux environments around your workloads.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-slate-300">
              A disciplined five-stage workflow from initial discovery through
              continuous day-two operations.
            </p>
          </div>

          <div className="lg:col-span-7 relative border-l border-[#00D4FF]/35 pl-8 sm:pl-10 space-y-12">
            {APPROACH_TIMELINE.map((item) => (
              <div key={item.step} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[39px] sm:-left-[47px] top-1.5 h-3.5 w-3.5 rounded-full bg-[#040D19] border-2 border-[#00D4FF]"
                />
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-mono text-[12px] font-semibold text-[#00D4FF]">
                    {item.step}
                  </span>
                  <h3 className="text-[24px] font-medium tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-[15px] leading-[1.65] text-slate-300 max-w-xl">
                  {item.description}
                </p>
                <p className="mt-2.5 font-mono text-[12px] text-[#7DD3FC]/85">
                  {item.cmd}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OPEN SOURCE, ENTERPRISE READY */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionEyebrow label="Open Source, Enterprise Ready" />
            <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.03em] text-[#0A2540]">
              The freedom of open source. The confidence of enterprise support.
            </h2>
            <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-[#475569]">
              <p>
                Open-source technologies give organizations greater flexibility,
                interoperability and control over their infrastructure.
              </p>
              <p>
                TIS Labs helps enterprises translate that flexibility into
                dependable production environments through structured
                implementation, administration and support.
              </p>
              <p>
                Our focus is on building technology environments that remain
                manageable, scalable and sustainable.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061527]">
              <Image
                src="/images/industries/why-engineering-bg.jpg"
                alt="Enterprise open-source Linux engineering"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. LINUX ECOSYSTEM — Clean Typographic Band (Zero Boxes) */}
      <section className="bg-[#F6F9FC] border-y border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Working across the Linux ecosystem.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#475569]">
                Our services can be tailored around leading enterprise Linux
                distributions and open-source technologies, including:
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

          <div className="flex flex-wrap items-center gap-y-5 divide-x-0 md:divide-x divide-[#CBD5E1] border-y border-[#CBD5E1] py-7">
            {LINUX_DISTROS.map((distro) => (
              <span
                key={distro}
                className="pr-8 md:px-8 first:md:pl-0 text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#0A2540]"
              >
                {distro}
              </span>
            ))}
          </div>
          <p className="mt-4 text-[12px] text-[#64748B]">
            Technology list is indicative and does not imply formal partnership
            or certification.
          </p>
        </div>
      </section>

      {/* 9. WHY TIS LABS — Open Numbered Columns (Zero Boxes) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <SectionEyebrow label="Why TIS Labs" />
            <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.03em] text-[#0A2540]">
              Linux expertise that understands the bigger picture.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-[#CBD5E1] pt-10">
            {WHY_TIS.map((item) => (
              <div key={item.number} className="space-y-3">
                <p className="font-display text-[44px] font-bold leading-none tracking-[-0.04em] text-[#0284C7]/28">
                  {item.number}
                </p>
                <h3 className="text-[19px] font-medium text-[#0A2540]">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.62] text-[#475569]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INDUSTRIES WE SERVE — Clean Hairline Link List (Zero Boxes) */}
      <section className="bg-[#F6F9FC] border-y border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Industries We Serve" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Supporting the systems behind critical operations.
              </h2>
            </div>
            <Link
              href="/industries"
              className="group shrink-0 inline-flex items-center gap-2 text-[14px] font-semibold text-[#0284C7] hover:text-[#013163] transition-colors"
            >
              <span>Explore Industries</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 border-t border-[#CBD5E1]">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.name}
                href={ind.href}
                className="group py-4.5 border-b border-[#CBD5E1]/70 flex items-center justify-between gap-3"
              >
                <span className="text-[14.5px] font-medium text-[#0A2540] group-hover:text-[#0284C7] transition-colors">
                  {ind.name}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#0284C7] group-hover:translate-x-0.5 transition-all shrink-0" strokeWidth={1.75} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="bg-white py-20 sm:py-24">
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
                    className="w-full py-5.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[16.5px] font-medium text-[#0A2540]">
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
                    <p className="pb-5.5 text-[15px] leading-[1.65] text-[#475569] pr-8">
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
      <section className="relative overflow-hidden bg-[#040D19] text-white py-20 sm:py-24">
        <Image
          src="/images/industries/cta-horizon.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-32"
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
            <SectionEyebrow label="Open. Reliable. Ready." dark />
          </div>
          <h2 className="text-[32px] sm:text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-white text-balance">
            Give your infrastructure a stronger foundation.
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.62] text-slate-200 max-w-2xl mx-auto">
            Let&rsquo;s build a Linux environment that performs today and scales
            with you tomorrow.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact-us#contact-form"
              className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
            >
              <span>Talk to a Linux Expert</span>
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
