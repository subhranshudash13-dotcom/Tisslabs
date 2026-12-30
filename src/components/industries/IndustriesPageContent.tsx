"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const INDUSTRIES_LIST = [
  {
    index: "01",
    id: "government-public-sector",
    title: "Government & Public Sector",
    lead: "Secure, resilient and scalable technology infrastructure for government departments, public sector undertakings and public institutions.",
    body: "We help government organizations modernize legacy systems, strengthen cybersecurity, improve data management and build reliable infrastructure for mission-critical public services.",
    focusAreas: [
      "Data center modernization",
      "Private cloud infrastructure",
      "Cybersecurity and compliance",
      "Linux and open-source solutions",
      "High availability and disaster recovery",
    ],
    cta: "Explore Government & Public Sector Solutions",
    image: "/images/industries/government.jpg",
  },
  {
    index: "02",
    id: "banking-financial-services",
    title: "Banking & Financial Services",
    lead: "Reliable and secure IT infrastructure for banks, financial institutions and financial service providers.",
    body: "We help financial organizations improve infrastructure resilience, protect sensitive data, meet regulatory requirements and support digital transformation initiatives.",
    focusAreas: [
      "Security and compliance",
      "High-availability infrastructure",
      "Data protection and disaster recovery",
      "Private cloud and virtualization",
      "Infrastructure monitoring and automation",
    ],
    cta: "Explore Banking & Financial Services Solutions",
    image: "/images/industries/bfsi.jpg",
  },
  {
    index: "03",
    id: "manufacturing-industrial",
    title: "Manufacturing & Industrial",
    lead: "Scalable technology infrastructure that supports modern manufacturing environments, industrial operations and digital transformation.",
    body: "We help manufacturers connect systems, manage industrial data, improve operational visibility and build infrastructure that supports continuous production and business operations.",
    focusAreas: [
      "Industrial IT infrastructure",
      "Edge computing",
      "Infrastructure modernization",
      "Network and connectivity solutions",
      "Automation and monitoring",
    ],
    cta: "Explore Manufacturing & Industrial Solutions",
    image: "/images/industries/manufacturing.jpg",
  },
  {
    index: "04",
    id: "research-education",
    title: "Research & Education",
    lead: "High-performance computing, storage and open-source infrastructure for research institutions, universities and educational organizations.",
    body: "We help institutions create technology environments that support scientific research, advanced computing, collaboration and digital learning.",
    focusAreas: [
      "High-performance computing",
      "AI and research infrastructure",
      "Parallel file systems and storage",
      "Linux and open-source platforms",
      "Private cloud and virtual laboratories",
    ],
    cta: "Explore Research & Education Solutions",
    image: "/images/industries/research.jpg",
  },
  {
    index: "05",
    id: "healthcare-life-sciences",
    title: "Healthcare & Life Sciences",
    lead: "Secure and reliable infrastructure for healthcare providers, pharmaceutical organizations and life sciences companies.",
    body: "We help organizations manage growing volumes of sensitive data, strengthen infrastructure security and support research and critical healthcare applications.",
    focusAreas: [
      "Secure data management",
      "High-performance storage",
      "Research and AI infrastructure",
      "Business continuity and disaster recovery",
      "Security and compliance",
    ],
    cta: "Explore Healthcare & Life Sciences Solutions",
    image: "/images/industries/healthcare.jpg",
  },
  {
    index: "06",
    id: "technology-it-telecom",
    title: "Technology, IT & Telecommunications",
    lead: "Flexible and scalable infrastructure for technology companies, IT service providers and telecommunications organizations.",
    body: "We help businesses modernize infrastructure, deploy cloud-native platforms, automate operations and deliver reliable digital services.",
    focusAreas: [
      "Cloud-native infrastructure",
      "Kubernetes and container platforms",
      "Private and hybrid cloud",
      "Network infrastructure",
      "Automation and observability",
    ],
    cta: "Explore Technology, IT & Telecommunications Solutions",
    image: "/images/industries/enterprise.jpg",
  },
  {
    index: "07",
    id: "energy-utilities",
    title: "Energy & Utilities",
    lead: "Resilient technology infrastructure for energy companies, utility providers and organizations managing critical operational environments.",
    body: "We help organizations improve infrastructure availability, strengthen security and manage complex workloads across distributed environments.",
    focusAreas: [
      "Critical infrastructure security",
      "High-availability systems",
      "Edge and distributed computing",
      "Infrastructure monitoring",
      "Disaster recovery and business continuity",
    ],
    cta: "Explore Energy & Utilities Solutions",
    image: "/images/industries/energy.jpg",
  },
  {
    index: "08",
    id: "data-centers-cloud-providers",
    title: "Data Centers & Cloud Providers",
    lead: "Enterprise-grade infrastructure solutions for data centers, hosting providers and cloud service providers.",
    body: "We help organizations design, deploy and manage scalable computing, storage, virtualization and networking environments.",
    focusAreas: [
      "Data center infrastructure",
      "Virtualization and private cloud",
      "Software-defined storage",
      "Network and connectivity solutions",
      "Infrastructure automation and managed services",
    ],
    cta: "Explore Data Centers & Cloud Providers Solutions",
    image: "/images/industries/datacenters.jpg",
  },
  {
    index: "09",
    id: "aerospace-defence",
    title: "Aerospace & Defence",
    lead: "Secure and high-performance technology infrastructure for aerospace, defence and mission-critical engineering environments.",
    body: "We help organizations manage complex computing workloads, protect sensitive information and build reliable infrastructure for demanding operational requirements.",
    focusAreas: [
      "High-performance computing",
      "Secure infrastructure",
      "Enterprise storage and data management",
      "Network and information security",
      "High availability and business continuity",
    ],
    cta: "Explore Aerospace & Defence Solutions",
    image: "/images/industries/aerospace.jpg",
  },
  {
    index: "10",
    id: "automotive-engineering",
    title: "Automotive & Engineering",
    lead: "Advanced computing and infrastructure solutions for automotive companies, engineering organizations and product development environments.",
    body: "We help businesses support simulation, design, engineering workloads and data-intensive applications through scalable and high-performance infrastructure.",
    focusAreas: [
      "Engineering and simulation infrastructure",
      "High-performance computing",
      "AI and data platforms",
      "Enterprise storage",
      "Infrastructure modernization and automation",
    ],
    cta: "Explore Automotive & Engineering Solutions",
    image: "/images/industries/automotive.jpg",
  },
] as const;

const TECH_CAPABILITIES = [
  "High-Performance Computing & AI Infrastructure",
  "Linux & Enterprise Systems",
  "Private, Hybrid & Multi-Cloud Infrastructure",
  "Virtualization & Container Platforms",
  "Enterprise Storage & Data Management",
  "Networking & Connectivity",
  "Cybersecurity & Compliance",
  "Database & Data Platforms",
  "Automation & Observability",
  "Enterprise Applications & Integration",
  "Managed Infrastructure & Technical Support",
] as const;

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Consulting & Assessment",
    description:
      "Understand your existing environment, challenges and technology requirements.",
  },
  {
    step: "02",
    title: "Architecture & Design",
    description:
      "Develop infrastructure architectures aligned with performance, security and scalability requirements.",
  },
  {
    step: "03",
    title: "Deployment & Integration",
    description:
      "Implement and integrate solutions within your existing technology ecosystem.",
  },
  {
    step: "04",
    title: "Optimization & Modernization",
    description:
      "Improve infrastructure efficiency, reliability and performance.",
  },
  {
    step: "05",
    title: "Managed Services & Support",
    description:
      "Ensure business continuity through ongoing infrastructure management, monitoring and technical support.",
  },
] as const;

const WHY_TIS_POINTS = [
  "Experience across diverse enterprise and public sector environments",
  "Expertise in both open-source and commercial technologies",
  "Strong technology and ecosystem partnerships",
  "Scalable and vendor-flexible infrastructure solutions",
  "End-to-end implementation and integration capabilities",
  "24×7 technical support and managed services",
  "Focus on security, performance and long-term reliability",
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
        className={cn(
          "text-[13px] font-semibold tracking-[0.04em]",
          dark ? "text-[#00D4FF]" : "text-[#013163]"
        )}
      >
        {label}
      </span>
    </div>
  );
}

export function IndustriesPageContent() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* 1. HERO SECTION — Cinematic Architectural Split */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10">
        {/* Right-side atmospheric architectural photograph blending cleanly into dark navy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%]"
        >
          <Image
            src="/images/industries/hero-visual.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-center opacity-45 lg:opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #040D19 0%, rgba(4,13,25,0.82) 32%, rgba(1,49,99,0.38) 100%)",
            }}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 46% 64% at 82% 24%, rgba(0, 212, 255, 0.16) 0%, transparent 65%), radial-gradient(ellipse 48% 58% at 14% 86%, rgba(49, 51, 124, 0.35) 0%, transparent 65%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
              <SectionEyebrow label="Industries" dark />
              <h1 className="text-[34px] sm:text-[46px] lg:text-[54px] font-medium leading-[1.06] tracking-[-0.035em] text-white">
                Technology infrastructure built for the demands of your industry.
              </h1>
              <div className="mt-6 space-y-3.5 max-w-2xl text-[14.5px] sm:text-[16px] leading-[1.6] text-slate-200/95">
                <p>
                  Every industry has unique operational, regulatory, security and
                  performance requirements. TIS Labs helps organizations build,
                  modernize, secure and manage their technology infrastructure
                  with solutions aligned to their business and industry needs.
                </p>
                <p className="text-[13.5px] text-slate-300/85">
                  From government institutions and financial enterprises to
                  research organizations and industrial businesses, we deliver
                  scalable, reliable and secure IT infrastructure that supports
                  critical operations and long-term growth.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#industries-we-serve"
                  className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
                >
                  <span>Explore Industries</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </a>
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] backdrop-blur-sm px-6 py-3 text-[14px] font-medium text-white hover:bg-white/14 transition-colors"
                >
                  <span>Talk to Our Experts</span>
                  <ArrowRight
                    className="h-4 w-4 opacity-80 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
              </div>
          </div>
        </div>
      </section>

      {/* 2. INDUSTRIES WE SERVE (All 10 Sectors, Alternating Editorial Layout) */}
      <section
        id="industries-we-serve"
        className="bg-white border-b border-[#E2E8F0] scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-12 sm:py-16">
          <div className="max-w-3xl mb-9">
            <SectionEyebrow label="Industries We Serve" />
            <h2 className="text-[26px] sm:text-[32px] lg:text-[34px] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A2540]">
              Purpose-built infrastructure for 10 critical sectors.
            </h2>
            <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.58] text-[#475569]">
              TIS Labs works with organizations across diverse industries,
              delivering technology solutions designed around their operational
              requirements, workloads and business priorities.
            </p>
          </div>

          <div className="space-y-5">
            {INDUSTRIES_LIST.map((industry, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={industry.id}
                  id={industry.id}
                  className="group grid grid-cols-1 lg:grid-cols-12 rounded-md overflow-hidden border border-[#E2E8F0] bg-white hover:border-[#0284C7]/50 hover:shadow-[0_20px_44px_-16px_rgba(10,37,64,0.14)] transition-all scroll-mt-32"
                >
                  {/* Photo Column */}
                  <div
                    className={cn(
                      "relative lg:col-span-4 min-h-[200px] lg:min-h-full overflow-hidden bg-[#0A2540]",
                      reverse && "lg:order-2"
                    )}
                  >
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      fill
                      sizes="(min-width: 1024px) 34vw, 100vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061527]/55 via-transparent to-[#061527]/20"
                    />
                    <span className="absolute top-3.5 left-3.5 font-mono text-[10.5px] font-semibold tracking-[0.1em] text-white bg-[#061527]/75 backdrop-blur-sm border border-white/15 px-2 py-0.5">
                      {industry.index} / 10
                    </span>
                  </div>

                  {/* Content Column */}
                  <div
                    className={cn(
                      "lg:col-span-8 p-6 sm:p-7 flex flex-col justify-between",
                      reverse && "lg:order-1"
                    )}
                  >
                    <div>
                      <h3 className="text-[20px] sm:text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-[#0A2540] group-hover:text-[#013163] transition-colors">
                        {industry.index}. {industry.title}
                      </h3>
                      <p className="mt-2 text-[14px] font-medium leading-[1.5] text-[#013163]">
                        {industry.lead}
                      </p>
                      <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#475569]">
                        {industry.body}
                      </p>

                      <div className="mt-4 pt-4 border-t border-[#E2E8F0]">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#0284C7] mb-2">
                          Key focus areas
                        </p>
                        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                          {industry.focusAreas.map((area, aIdx) => (
                            <li
                              key={area}
                              className="flex items-baseline gap-2.5 text-[13px] text-[#334155]"
                            >
                              <span className="font-mono text-[10px] text-[#0284C7] tabular-nums shrink-0">
                                {String(aIdx + 1).padStart(2, "0")}
                              </span>
                              <span>{area}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TECHNOLOGY CAPABILITIES ACROSS INDUSTRIES */}
      <section className="bg-[#061527] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <SectionEyebrow
                label="Technology Capabilities Across Industries"
                dark
              />
              <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
                One integrated portfolio backing every sector.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-slate-300/90">
                Our industry solutions are supported by a broad portfolio of
                enterprise technologies and services.
              </p>
            </div>
            <Link
              href="/services"
              className="group shrink-0 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0A2540] hover:to-[#013163] transition-all"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/12">
            {TECH_CAPABILITIES.map((cap, idx) => (
              <div
                key={cap}
                className="border-r border-b border-white/12 p-6 hover:bg-white/[0.04] transition-colors flex items-baseline gap-4"
              >
                <span className="font-mono text-[11px] text-[#00D4FF] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] font-medium text-slate-100 leading-snug">
                  {cap}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW WE DELIVER */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="How We Deliver" />
            <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Aligned to your environment, requirements and growth goals.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#475569]">
              We align our technology solutions with your industry requirements,
              existing infrastructure and long-term business objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#E2E8F0] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            {DELIVERY_STEPS.map((item, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={cn(
                    "relative text-left p-6 sm:p-7 flex flex-col justify-between min-h-[215px] transition-colors cursor-pointer",
                    isActive ? "bg-[#061527] text-white" : "hover:bg-[#FAFBFD]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="industries-delivery-top"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 34,
                      }}
                      className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                    />
                  )}
                  <span
                    className={cn(
                      "font-mono text-[11px] font-semibold tracking-[0.08em]",
                      isActive ? "text-[#00D4FF]" : "text-[#0284C7]"
                    )}
                  >
                    {item.step}
                  </span>
                  <div className="mt-7">
                    <h3
                      className={cn(
                        "text-[18px] font-medium leading-snug tracking-[-0.015em]",
                        isActive ? "text-white" : "text-[#0A2540]"
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2.5 text-[13.5px] leading-[1.58]",
                        isActive ? "text-slate-300" : "text-[#475569]"
                      )}
                    >
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY TIS LABS? + GEOGRAPHIES */}
      <section className="bg-[#FAFBFD] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <SectionEyebrow label="Why TIS Labs?" />
              <h2 className="text-[30px] sm:text-[36px] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A2540]">
                Engineering depth across every sector we serve.
              </h2>

              <div className="mt-8 pt-6 border-t border-[#E2E8F0]">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0284C7] mb-2">
                  Supporting Organizations Across Different Geographies
                </p>
                <p className="text-[15px] leading-[1.65] text-[#475569]">
                  TIS Labs works with organizations across India and
                  international markets, helping businesses build technology
                  infrastructure that supports their industry-specific
                  requirements and growth ambitions.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 border-t border-[#E2E8F0] divide-y divide-[#E2E8F0] bg-white border-x border-b">
              {WHY_TIS_POINTS.map((point, idx) => (
                <div
                  key={point}
                  className="flex items-baseline gap-5 px-6 sm:px-7 py-5 hover:bg-[#F6F9FC] transition-colors"
                >
                  <span className="font-mono text-[11px] font-semibold text-[#0284C7] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[15.5px] font-medium text-[#0A2540] leading-snug">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CREATIVE FINAL CTA — Full-Bleed Unique Atmospheric Image Backdrop */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[460px] flex items-center">
        {/* Unique high-resolution earth-horizon network photograph */}
        <Image
          src="/images/industries/cta-horizon.jpg"
          alt="Global connected technology infrastructure horizon at night"
          fill
          sizes="100vw"
          className="object-cover object-center scale-[1.02]"
        />
        {/* Sculpted directional navy-teal editorial scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(108deg, rgba(4, 13, 25, 0.92) 0%, rgba(1, 49, 99, 0.72) 52%, rgba(4, 13, 25, 0.85) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-35"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-5">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-8 bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF]">
                  Start the Conversation
                </span>
              </div>

              <h2 className="text-[36px] sm:text-[48px] lg:text-[54px] font-medium leading-[1.05] tracking-[-0.035em] text-white max-w-[16ch]">
                Build the Right Infrastructure for Your Industry
              </h2>

              <p className="mt-5 text-[16.5px] sm:text-[18px] leading-[1.6] text-slate-200/90 max-w-xl">
                Whether you are modernizing existing systems, building new
                infrastructure or looking for a reliable technology partner, TIS
                Labs can help.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end gap-3.5">
              <div className="flex flex-wrap lg:flex-col gap-3 w-full sm:w-auto lg:w-[240px]">
                <Link
                  href="/#contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-[14.5px] font-medium text-[#040D19] hover:bg-[#E2E8F0] transition-colors shadow-xl"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/#contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/[0.08] backdrop-blur-md px-7 py-3.5 text-[14.5px] font-medium text-white hover:bg-white/18 transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4 opacity-85 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
