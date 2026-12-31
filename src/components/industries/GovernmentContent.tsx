"use client";

import Link from "next/link";
import Image from "next/image";
import {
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
  Activity,
} from "lucide-react";

const CHALLENGES = [
  {
    index: "01",
    title: "Legacy Infrastructure Modernisation",
    description:
      "Replace ageing infrastructure with modern, scalable computing, storage and networking environments without compromising operational continuity.",
  },
  {
    index: "02",
    title: "Data Security and Sovereignty",
    description:
      "Build infrastructure that provides greater control over sensitive data through private cloud, on-premises deployments and secure access mechanisms.",
  },
  {
    index: "03",
    title: "Operational Efficiency",
    description:
      "Consolidate fragmented IT environments, improve resource utilisation and reduce infrastructure management complexity.",
  },
  {
    index: "04",
    title: "Reliable Public Services",
    description:
      "Design highly available infrastructure capable of supporting critical government applications and digital citizen services.",
  },
  {
    index: "05",
    title: "Emerging Technology Adoption",
    description:
      "Create infrastructure foundations for artificial intelligence, advanced analytics, high-performance computing and automation.",
  },
] as const;

const SOLUTIONS = [
  {
    index: "01",
    icon: Cpu,
    title: "High-Performance Computing & AI Infrastructure",
    description:
      "Deploy advanced computing infrastructure for scientific research, simulation, artificial intelligence, geospatial analysis and complex public sector workloads.",
  },
  {
    index: "02",
    icon: Layers,
    title: "Private Cloud & Virtualisation",
    description:
      "Modernise government IT environments with secure private cloud infrastructure, virtualised resources and centralised management.",
  },
  {
    index: "03",
    icon: Database,
    title: "Storage & Data Management",
    description:
      "Build scalable storage environments for large government datasets, archival records, research data and mission-critical applications.",
  },
  {
    index: "04",
    icon: ShieldCheck,
    title: "Information Security & Infrastructure Audits",
    description:
      "Assess infrastructure security, identify vulnerabilities and strengthen IT governance through structured security assessments.",
  },
  {
    index: "05",
    icon: Activity,
    title: "Managed Infrastructure & 24×7 Support",
    description:
      "Maintain operational continuity through proactive monitoring, infrastructure management and technical support.",
  },
  {
    index: "06",
    icon: Terminal,
    title: "Linux & Open-Source Infrastructure",
    description:
      "Leverage enterprise-grade open-source technologies to build flexible, scalable and cost-efficient IT environments.",
  },
] as const;

const USE_CASES = [
  {
    index: "01",
    title: "Government Data Centres",
    description:
      "Modernise centralised and departmental data centres with scalable computing, storage and virtualisation infrastructure.",
    image: "/images/industries/datacenters.jpg",
  },
  {
    index: "02",
    title: "Public Research Infrastructure",
    description:
      "Enable publicly funded research institutions with high-performance computing, AI infrastructure and advanced storage systems.",
    image: "/images/success-story/hpc-main.jpg",
  },
  {
    index: "03",
    title: "Digital Governance & Smart Infrastructure",
    description:
      "Support digital governance platforms, centralised monitoring systems and technology-driven public services.",
    image: "/images/industries/government-spotlight.jpg",
  },
  {
    index: "04",
    title: "Disaster Recovery & Business Continuity",
    description:
      "Build resilient infrastructure architectures that support data protection, recovery and continuity of critical operations.",
    image: "/images/industries/energy.jpg",
  },
] as const;

const ECOSYSTEM_CAPABILITIES = [
  { index: "01", label: "High-Performance Computing", icon: Cpu },
  { index: "02", label: "Artificial Intelligence & Accelerated Computing", icon: Activity },
  { index: "03", label: "Enterprise Servers", icon: Server },
  { index: "04", label: "Private Cloud & Virtualisation", icon: Layers },
  { index: "05", label: "Enterprise Storage", icon: Database },
  { index: "06", label: "Parallel File Systems", icon: RefreshCw },
  { index: "07", label: "Linux & Open-Source Platforms", icon: Terminal },
  { index: "08", label: "Infrastructure Monitoring & Security", icon: Lock },
] as const;

const WHY_TIS = [
  {
    index: "01",
    title: "Infrastructure Built Around Your Requirements",
    description:
      "We design solutions based on institutional workloads, operational requirements, scalability and budget considerations.",
  },
  {
    index: "02",
    title: "End-to-End Delivery",
    description:
      "From infrastructure assessment and architecture design to deployment, integration and ongoing support, we provide comprehensive infrastructure services.",
  },
  {
    index: "03",
    title: "Multi-Vendor Technology Approach",
    description:
      "We combine technologies from across our ecosystem to deliver solutions aligned with organisational requirements.",
  },
  {
    index: "04",
    title: "Long-Term Infrastructure Support",
    description:
      "Our engagement extends beyond deployment through managed services, maintenance and technical support.",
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

export function GovernmentContent() {
  return (
    <div className="overflow-x-clip">
      {/* 1. HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[480px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]"
        >
          <Image
            src="/images/industries/government.jpg"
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
            <SectionEyebrow label="Government & Public Sector" dark />
            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-medium leading-[1.07] tracking-[-0.035em] text-white text-balance">
              Secure, Scalable and Future-Ready Infrastructure for the Public Sector
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-2xl">
              Empower government institutions and public sector organisations
              with secure, reliable and scalable technology infrastructure. From
              modernising legacy systems to enabling AI-driven research and
              digital public services, TIS Labs helps institutions build
              infrastructure that delivers lasting impact.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us#contact-form"
                className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
              >
                <span>Request a Consultation</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/[0.06] px-6 py-3 text-[14.5px] font-medium text-white hover:bg-white/[0.12] transition-colors"
              >
                <span>Explore Our Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INDUSTRY INTRODUCTION */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionEyebrow label="Overview" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Infrastructure for Public Sector Transformation
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.68] text-[#334155]">
                <p>
                  Government institutions are increasingly expected to deliver
                  faster, more accessible and more efficient public services
                  while maintaining stringent security, compliance and
                  operational requirements.
                </p>
                <p>
                  TIS Labs designs, deploys and manages technology
                  infrastructure that enables public sector organisations to
                  modernise their IT environments, optimise resources and
                  support mission-critical operations.
                </p>
                <p className="text-[#475569]">
                  Our solutions are built to address the unique requirements of
                  government departments, public institutions, regulatory bodies
                  and publicly funded organisations.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#E2E8F0] bg-[#0A2540]">
                <Image
                  src="/images/industries/government-spotlight.jpg"
                  alt="Modern government infrastructure environment"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ADDRESSING PUBLIC SECTOR CHALLENGES */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Public Sector Priorities" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Addressing Public Sector Challenges
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0] bg-white">
            {CHALLENGES.map((item) => (
              <article
                key={item.index}
                className="group relative border-r border-b border-[#E2E8F0] p-7 sm:p-8 flex flex-col justify-between hover:bg-[#F8FAFC] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#013163] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />
                <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0284C7]">
                  {item.index}
                </span>
                <div className="mt-6">
                  <h3 className="text-[19px] font-medium tracking-[-0.015em] text-[#0A2540]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}

            {/* Clean 6th anchor tile */}
            <Link
              href="/contact-us#contact-form"
              className="group border-r border-b border-[#E2E8F0] p-7 sm:p-8 flex flex-col justify-between bg-[#061527] text-white hover:bg-[#0A2540] transition-colors"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#00D4FF]">
                Advisory
              </span>
              <div className="mt-6">
                <h3 className="text-[19px] font-medium tracking-[-0.015em] text-white">
                  Planning a modernisation initiative?
                </h3>
                <p className="mt-2 inline-flex items-center gap-2 text-[13.5px] font-medium text-[#7DD3FC]">
                  <span>Request a Consultation</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SOLUTIONS FOR GOVERNMENT & PUBLIC SECTOR */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <SectionEyebrow label="Capabilities" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Solutions for Government &amp; Public Sector
              </h2>
            </div>
            <Link
              href="/services"
              className="group shrink-0 inline-flex items-center gap-2 rounded-sm border border-[#CBD5E1] bg-white px-5 py-2.5 text-[14px] font-medium text-[#0A2540] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
            >
              <span>Explore All Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0]">
            {SOLUTIONS.map((sol) => {
              const Icon = sol.icon;
              return (
                <article
                  key={sol.index}
                  className="group border-r border-b border-[#E2E8F0] p-7 sm:p-8 flex flex-col justify-between hover:bg-[#F6F9FC] transition-colors"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#E2E8F0] bg-[#F8FAFC] text-[#013163] group-hover:border-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-slate-400">
                      {sol.index}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[19px] font-medium tracking-[-0.015em] text-[#0A2540]">
                      {sol.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                      {sol.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. KEY PUBLIC SECTOR USE CASES */}
      <section className="bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Use Cases" dark />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
              Key Public Sector Use Cases
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {USE_CASES.map((uc) => (
              <article
                key={uc.index}
                className="group relative overflow-hidden rounded-sm border border-white/12 min-h-[260px] flex items-end bg-[#040D19]"
              >
                <Image
                  src={uc.image}
                  alt={uc.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-center opacity-45 transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#040D19]/95 via-[#040D19]/65 to-[#040D19]/25"
                />
                <div className="relative z-10 p-7 sm:p-8 max-w-xl">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#00D4FF]">
                    {uc.index}
                  </span>
                  <h3 className="mt-2 text-[22px] font-medium tracking-[-0.015em] text-white">
                    {uc.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-slate-200/90">
                    {uc.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR TECHNOLOGY ECOSYSTEM */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Our Technology Ecosystem
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.62] text-[#475569]">
                We work with leading enterprise technology providers and
                open-source technologies to design solutions aligned with public
                sector requirements.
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E8F0] bg-white">
            {ECOSYSTEM_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.index}
                  className="border-r border-b border-[#E2E8F0] p-6 flex flex-col justify-between min-h-[128px] hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] font-semibold text-[#0284C7]">
                      {cap.index}
                    </span>
                    <Icon className="h-4 w-4 text-[#013163]" strokeWidth={1.75} />
                  </div>
                  <p className="mt-4 text-[15px] font-medium text-[#0A2540] leading-snug">
                    {cap.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. WHY TIS LABS? */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Why TIS Labs?" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Built for institutional trust and long-term delivery.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E8F0]">
            {WHY_TIS.map((item) => (
              <div
                key={item.index}
                className="border-r border-b border-[#E2E8F0] p-7 flex flex-col justify-between hover:bg-[#F6F9FC] transition-colors"
              >
                <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                  {item.index}
                </span>
                <div className="mt-6">
                  <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#0A2540] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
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
            Build a Stronger Foundation for Public Sector Innovation
          </h2>
          <p className="mt-4 text-[16px] leading-[1.62] text-slate-200 max-w-2xl mx-auto">
            Whether you are modernising an existing data centre, deploying
            advanced computing infrastructure or strengthening the security of
            your IT environment, TIS Labs can help you design the right
            technology foundation.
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
              <span>Talk to Our Team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
