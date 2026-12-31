"use client";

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
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";

const HEALTHCARE_ECOSYSTEM = [
  {
    index: "01",
    title: "Hospitals & Healthcare Providers",
    description:
      "Reliable enterprise infrastructure for hospital information systems, digital records, diagnostic applications and operational workloads.",
    image: "/images/industries/healthcare.jpg",
  },
  {
    index: "02",
    title: "Pharmaceutical Organisations",
    description:
      "High-performance computing and storage infrastructure for computational research, molecular modelling and data-intensive pharmaceutical workloads.",
    image: "/images/industries/healthcare-spotlight.jpg",
  },
  {
    index: "03",
    title: "Biotechnology & Genomics",
    description:
      "Scalable computing environments for genomic analysis, sequencing datasets, bioinformatics and computational biology.",
    image: "/images/success-story/hpc-main.jpg",
  },
  {
    index: "04",
    title: "Medical Research Institutions",
    description:
      "Shared research infrastructure for medical simulations, scientific modelling and advanced data analysis.",
    image: "/images/industries/research.jpg",
  },
] as const;

const SENSITIVE_DATA_PILLARS = [
  {
    index: "01",
    title: "Data Privacy & Control",
    description:
      "Maintain greater control over sensitive information through private cloud and on-premises infrastructure deployments.",
  },
  {
    index: "02",
    title: "Secure Infrastructure Architecture",
    description:
      "Strengthen access controls, infrastructure security and data protection mechanisms across enterprise environments.",
  },
  {
    index: "03",
    title: "Business Continuity",
    description:
      "Design resilient infrastructure capable of supporting critical healthcare applications and protecting essential information during disruptions.",
  },
  {
    index: "04",
    title: "Scalable Data Management",
    description:
      "Manage increasing volumes of medical, research and operational data through flexible enterprise storage architectures.",
  },
] as const;

const USE_CASES = [
  {
    index: "01",
    heading: "01 — Medical Imaging & Diagnostic Workloads",
    description:
      "Build high-performance infrastructure for storing, processing and managing large medical imaging datasets.",
    listLabel: "Support infrastructure requirements for:",
    items: [
      "Radiology and imaging archives",
      "DICOM data storage",
      "Picture Archiving and Communication Systems (PACS)",
      "AI-assisted image processing",
      "Large-scale diagnostic datasets",
    ],
    image: "/images/industries/healthcare.jpg",
    alt: "Medical imaging and diagnostic computing environment",
  },
  {
    index: "02",
    heading: "02 — Genomics & Precision Medicine",
    description:
      "Enable computational environments capable of processing and analysing complex biological information.",
    listLabel: "Support workloads such as:",
    items: [
      "Next-generation sequencing analysis",
      "Genome assembly",
      "Bioinformatics pipelines",
      "Variant analysis",
      "Population genomics research",
    ],
    image: "/images/industries/healthcare-spotlight.jpg",
    alt: "Genomics and precision medicine research computing",
  },
  {
    index: "03",
    heading: "03 — Computational Drug Discovery",
    description:
      "Deploy advanced computing infrastructure for pharmaceutical research and computational modelling.",
    listLabel: "Potential workloads include:",
    items: [
      "Molecular dynamics simulations",
      "Protein structure analysis",
      "Virtual screening",
      "Computational chemistry",
      "AI-assisted drug discovery",
    ],
    image: "/images/success-story/hpc-compute.jpg",
    alt: "High-performance computing for computational drug discovery",
  },
  {
    index: "04",
    heading: "04 — AI in Healthcare",
    description:
      "Create the underlying computing environment for emerging artificial intelligence applications across healthcare and life sciences.",
    listLabel: "Potential applications include:",
    items: [
      "Medical image analysis",
      "Clinical data analytics",
      "Disease prediction models",
      "Intelligent document processing",
      "Healthcare research automation",
    ],
    image: "/images/industries/ai-tech.jpg",
    alt: "AI-accelerated healthcare analytics platform",
  },
  {
    index: "05",
    heading: "05 — Digital Healthcare Infrastructure",
    description:
      "Modernise enterprise IT environments supporting hospital operations, electronic medical records, clinical applications and centralised data management.",
    listLabel: "",
    items: [],
    image: "/images/industries/datacenters.jpg",
    alt: "Modern digital healthcare data centre infrastructure",
  },
] as const;

const CAPABILITIES = [
  {
    icon: Cpu,
    title: "HPC & Accelerated Computing",
    description:
      "High-performance CPU and GPU infrastructure for scientific computing, simulations and AI workloads.",
  },
  {
    icon: Database,
    title: "Enterprise Storage & Parallel File Systems",
    description:
      "Scalable storage architectures designed to manage large datasets and demanding computational applications.",
  },
  {
    icon: Layers,
    title: "Private Cloud & Virtualisation",
    description:
      "Secure, centralised infrastructure environments supporting healthcare applications and research workloads.",
  },
  {
    icon: ShieldCheck,
    title: "Information Security & Infrastructure Audits",
    description:
      "Infrastructure assessments and security services designed to identify risks and strengthen technology environments.",
  },
  {
    icon: Terminal,
    title: "Linux & Open-Source Infrastructure",
    description:
      "Flexible enterprise-grade platforms for scientific computing, bioinformatics and research applications.",
  },
  {
    icon: Activity,
    title: "Managed Infrastructure & 24×7 Support",
    description:
      "Continuous monitoring, maintenance and technical support for critical enterprise infrastructure.",
  },
] as const;

const PILLARS = [
  {
    step: "01",
    title: "Secure by Design",
    description:
      "Infrastructure designed with data protection and access control in mind.",
  },
  {
    step: "02",
    title: "Built for Performance",
    description:
      "Computing and storage architectures aligned with demanding scientific and enterprise workloads.",
  },
  {
    step: "03",
    title: "Ready to Scale",
    description:
      "Flexible infrastructure that grows alongside research datasets, applications and organisational requirements.",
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

export function HealthcareContent() {
  return (
    <div className="overflow-x-clip">
      {/* 1. HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[480px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]"
        >
          <Image
            src="/images/industries/healthcare.jpg"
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
            <SectionEyebrow label="Healthcare & Life Sciences" dark />
            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-medium leading-[1.07] tracking-[-0.035em] text-white text-balance">
              Better Technology Foundations. Greater Possibilities for Human Health.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-2xl">
              Build secure and scalable computing infrastructure for healthcare
              operations, medical research, life sciences and data-driven
              innovation.
            </p>
            <p className="mt-3 text-[15px] leading-[1.6] text-slate-300/85 max-w-2xl">
              TIS Labs helps healthcare organisations and research institutions
              modernise their technology environments while maintaining control
              over sensitive data and critical workloads.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#healthcare-workloads"
                className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
              >
                <span>Explore Healthcare Solutions</span>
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

      {/* 2. THE INTERSECTION OF HEALTHCARE, DATA AND COMPUTING */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionEyebrow label="Overview" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                The Intersection of Healthcare, Data and Computing
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.68] text-[#334155]">
                <p>
                  Healthcare and life sciences organisations are generating more
                  data than ever before, from electronic medical records and
                  diagnostic imaging to genomic datasets and computational
                  research.
                </p>
                <p>
                  Managing this information requires infrastructure that
                  balances performance, security, availability and scalability.
                </p>
                <p className="text-[#475569]">
                  TIS Labs designs and deploys computing, storage and enterprise
                  infrastructure solutions that support the evolving technology
                  requirements of healthcare providers, research laboratories,
                  biotechnology companies and pharmaceutical organisations.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#E2E8F0] bg-[#0A2540]">
                <Image
                  src="/images/industries/healthcare-spotlight.jpg"
                  alt="Healthcare and life sciences data infrastructure"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SUPPORTING EVERY PART OF THE HEALTHCARE ECOSYSTEM — 4 Image-Led Cards */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Healthcare Ecosystem" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Supporting Every Part of the Healthcare Ecosystem
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {HEALTHCARE_ECOSYSTEM.map((card) => (
              <article
                key={card.index}
                className="group overflow-hidden rounded-sm border border-[#E2E8F0] bg-white hover:border-[#0284C7]/50 transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#061527]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute top-3 left-3 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-white bg-[#040D19]/80 backdrop-blur-sm border border-white/15 px-2 py-0.5">
                    {card.index}
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <h3 className="text-[17.5px] font-medium leading-snug tracking-[-0.015em] text-[#0A2540]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.58] text-[#475569]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INFRASTRUCTURE DESIGNED AROUND SENSITIVE DATA — Split-Screen */}
      <section className="bg-white border-b border-[#E2E8F0] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative lg:col-span-6 min-h-[340px] lg:min-h-[560px] bg-[#061527]">
            <Image
              src="/images/industries/why-engineering-bg.jpg"
              alt="Secure enterprise healthcare infrastructure"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center opacity-75"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-[#040D19]/90 via-[#013163]/40 to-transparent"
            />
            <div className="relative z-10 h-full flex flex-col justify-end p-8 sm:p-12">
              <Lock className="h-7 w-7 text-[#00D4FF] mb-3" strokeWidth={1.75} />
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7DD3FC]">
                Security &amp; Resilience
              </p>
              <p className="mt-2 text-[22px] sm:text-[26px] font-medium leading-snug text-white max-w-md">
                Engineered for privacy, continuity and strict control over
                sensitive healthcare datasets.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 px-6 sm:px-10 lg:px-14 py-16 sm:py-20 flex flex-col justify-center bg-[#061527] text-white">
            <SectionEyebrow label="Data Governance" dark />
            <h2 className="text-[30px] sm:text-[36px] font-medium leading-[1.12] tracking-[-0.03em] text-white mb-8">
              Infrastructure Designed Around Sensitive Data
            </h2>

            <div className="divide-y divide-white/12 border-y border-white/12">
              {SENSITIVE_DATA_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-5 flex gap-5">
                  <span className="font-mono text-[11px] font-semibold text-[#00D4FF] shrink-0 pt-0.5">
                    {pillar.index}
                  </span>
                  <div>
                    <h3 className="text-[17.5px] font-medium text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-slate-300">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHERE COMPUTING ADVANCES HEALTHCARE — Alternating Editorial Layout */}
      <section
        id="healthcare-workloads"
        className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <SectionEyebrow label="Healthcare Workloads" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Where Computing Advances Healthcare
            </h2>
          </div>

          <div className="space-y-10 sm:space-y-14">
            {USE_CASES.map((uc, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={uc.index}
                  className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E8F0] bg-white overflow-hidden"
                >
                  <div
                    className={cn(
                      "relative lg:col-span-6 min-h-[260px] sm:min-h-[320px] bg-[#061527]",
                      reversed && "lg:order-2"
                    )}
                  >
                    <Image
                      src={uc.image}
                      alt={uc.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-center"
                    />
                    <span className="absolute top-4 left-4 font-mono text-[11px] font-semibold tracking-[0.08em] text-white bg-[#040D19]/80 backdrop-blur-sm border border-white/15 px-2.5 py-1">
                      {uc.index} / 05
                    </span>
                  </div>

                  <div
                    className={cn(
                      "lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#FAFBFD]",
                      reversed && "lg:order-1"
                    )}
                  >
                    <h3 className="text-[23px] sm:text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-[#0A2540]">
                      {uc.heading}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.62] text-[#475569]">
                      {uc.description}
                    </p>

                    {uc.items.length > 0 && (
                      <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
                        <p className="text-[12.5px] font-semibold text-[#0A2540] mb-3">
                          {uc.listLabel}
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                          {uc.items.map((item, i) => (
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
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. OUR INFRASTRUCTURE CAPABILITIES — Clean Two-Column Technical List */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Capabilities" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Our Infrastructure Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E2E8F0] bg-white">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="border-r border-b border-[#E2E8F0] p-7 flex items-start gap-4 hover:bg-[#F8FAFC] transition-colors"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#E2E8F0] bg-[#F6F9FC] text-[#013163] mt-0.5">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-[17.5px] font-medium text-[#0A2540]">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#475569]">
                      {cap.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. A STRONGER FOUNDATION — 3 Horizontal Pillars Connected by a Single Line */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Our Promise" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              A Stronger Foundation for Healthcare Innovation
            </h2>
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="hidden md:block absolute top-[18px] left-4 right-4 h-px bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PILLARS.map((pillar) => (
                <div key={pillar.step} className="relative">
                  <div className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#061527] text-[#00D4FF] font-mono text-[11px] font-semibold ring-4 ring-white mb-5">
                    {pillar.step}
                  </div>
                  <h3 className="text-[21px] font-medium tracking-[-0.015em] text-[#0A2540]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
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
            Build Infrastructure That Moves Healthcare Forward
          </h2>
          <p className="mt-3 text-[17px] font-medium text-[#7DD3FC]">
            Behind every breakthrough is the ability to process, protect and
            understand information.
          </p>
          <p className="mt-3 text-[16px] leading-[1.62] text-slate-200 max-w-2xl mx-auto">
            Whether you are modernising hospital infrastructure, establishing a
            genomics computing environment or deploying AI-ready research
            systems, TIS Labs can help you build a secure and scalable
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
              <span>Speak to Our Infrastructure Team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
