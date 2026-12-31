"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Lock,
  Network,
  Scale,
  Search,
  Server,
  Shield,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CAPABILITIES = [
  {
    index: "01",
    icon: Server,
    title: "Infrastructure Security",
    description:
      "Secure your servers, operating systems, network environments and enterprise infrastructure against evolving threats.",
  },
  {
    index: "02",
    icon: ShieldCheck,
    title: "Information Security Audits",
    description:
      "Evaluate your existing security posture, identify gaps and understand where your organization needs stronger controls.",
  },
  {
    index: "03",
    icon: Search,
    title: "Vulnerability Assessment & Penetration Testing",
    description:
      "Discover security weaknesses before they can be exploited through structured assessments and authorized testing.",
  },
  {
    index: "04",
    icon: Network,
    title: "Network Security",
    description:
      "Protect enterprise connectivity, network traffic and communication environments with layered security controls.",
  },
  {
    index: "05",
    icon: Lock,
    title: "Identity & Access Security",
    description:
      "Ensure the right people have access to the right resources through controlled identity and access management.",
  },
  {
    index: "06",
    icon: Shield,
    title: "Security Hardening",
    description:
      "Strengthen systems, servers and platforms by reducing unnecessary exposure and implementing secure configurations.",
  },
  {
    index: "07",
    icon: Activity,
    title: "Security Monitoring & Incident Response",
    description:
      "Improve visibility into security events and build a structured approach to detecting and responding to incidents.",
  },
  {
    index: "08",
    icon: Scale,
    title: "Compliance & Risk Management",
    description:
      "Align your security practices with relevant regulatory requirements, industry frameworks and organizational risk objectives.",
  },
] as const;

const SERVICES_TABLE = [
  { name: "Information Security Audits", description: "Assess existing controls, policies and technical configurations." },
  { name: "Vulnerability Assessment", description: "Identify and prioritize vulnerabilities across systems and infrastructure." },
  { name: "Penetration Testing", description: "Evaluate security defenses through authorized simulated attacks." },
  { name: "Infrastructure Security", description: "Protect physical, virtual and cloud-based infrastructure." },
  { name: "Network Security", description: "Secure enterprise networks and connectivity." },
  { name: "Endpoint Security", description: "Strengthen protection across enterprise endpoints." },
  { name: "Identity & Access Management", description: "Control authentication, authorization and privileged access." },
  { name: "Security Hardening", description: "Implement secure configurations across enterprise systems." },
  { name: "Security Monitoring", description: "Improve visibility into potential threats and security events." },
  { name: "Incident Response", description: "Prepare for, contain and recover from security incidents." },
  { name: "Security Compliance Consulting", description: "Align security practices with applicable standards and requirements." },
  { name: "Security Risk Assessment", description: "Identify and evaluate technology-related business risks." },
] as const;

const APPROACH_STEPS = [
  {
    step: "01",
    title: "Assess",
    description:
      "Understand your infrastructure, existing controls and potential risks.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Develop a security strategy aligned with your business and technology requirements.",
  },
  {
    step: "03",
    title: "Implement",
    description:
      "Deploy appropriate security technologies, policies and controls.",
  },
  {
    step: "04",
    title: "Strengthen",
    description:
      "Continuously evaluate, improve and adapt your security environment.",
  },
] as const;

const ENVIRONMENTS = [
  { env: "On-Premises", protect: "Servers, networks and enterprise data centers." },
  { env: "Private Cloud", protect: "Virtualized infrastructure and private cloud environments." },
  { env: "Public Cloud", protect: "Cloud workloads, configurations and access controls." },
  { env: "Hybrid Cloud", protect: "Connected infrastructure across multiple environments." },
  { env: "HPC & AI", protect: "High-performance computing systems and AI workloads." },
  { env: "Enterprise Applications", protect: "Applications, databases and integration platforms." },
] as const;

const PARTNER_LOGOS = [
  { name: "HPE", src: "/images/partners/hpe.svg" },
  { name: "Lenovo", src: "/images/partners/lenovo.svg" },
  { name: "Red Hat", src: "/images/partners/redhat.svg" },
  { name: "Fortinet", src: "/images/tech/fortinet.svg" },
  { name: "Cisco", src: "/images/tech/cisco.svg" },
] as const;

const WHY_TIS = [
  {
    index: "01",
    title: "Security with infrastructure context",
    description:
      "We understand how enterprise infrastructure operates and where security controls need to be implemented.",
  },
  {
    index: "02",
    title: "Enterprise-first thinking",
    description:
      "Our solutions are designed around business continuity, operational requirements and scalability.",
  },
  {
    index: "03",
    title: "Integrated approach",
    description:
      "We consider security across computing, networking, storage, cloud and application environments.",
  },
  {
    index: "04",
    title: "Long-term technology perspective",
    description:
      "We help organizations strengthen their security foundations as their infrastructure evolves.",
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
    q: "What enterprise security services does TIS Labs offer?",
    a: "TIS Labs supports organizations with infrastructure security, information security audits, vulnerability assessments, security hardening, risk assessments and other enterprise security requirements.",
  },
  {
    q: "Does TIS Labs provide information security audits?",
    a: "Yes. We help organizations evaluate their existing security environment, identify gaps and develop recommendations for strengthening their security posture.",
  },
  {
    q: "Can TIS Labs secure hybrid and private cloud environments?",
    a: "Yes. Our infrastructure-focused approach allows us to address security requirements across on-premises, virtualized, private cloud and hybrid environments.",
  },
  {
    q: "Can security services be customized for enterprise requirements?",
    a: "Yes. The scope of services can be defined according to your infrastructure, business objectives, risk exposure and compliance requirements.",
  },
  {
    q: "Does TIS Labs provide ongoing security support?",
    a: "Ongoing security support can be scoped according to your organization's monitoring, maintenance and operational requirements.",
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

export function SecurityServiceContent() {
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
            src="/images/services/security.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-center opacity-42"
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
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-45"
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
            <SectionEyebrow label="TIS Labs Security Services" dark />
            <h1 className="text-[36px] sm:text-[48px] lg:text-[54px] font-medium leading-[1.06] tracking-[-0.035em] text-white text-balance">
              Security isn&rsquo;t a layer. It&rsquo;s a foundation.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-2xl">
              Protect your infrastructure, applications and critical business
              data with security solutions designed for modern enterprises. From
              identifying vulnerabilities to strengthening your security posture,
              TIS Labs helps you build an environment you can trust.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us#contact-form"
                className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0396E0] hover:to-[#0284C7] transition-all"
              >
                <span>Talk to a Security Expert</span>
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
              Security built for the way enterprises operate.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-[16px] leading-[1.68] text-[#334155]">
            <p>
              As infrastructure becomes more distributed, connected and
              intelligent, the attack surface continues to expand. Traditional
              perimeter-based security is no longer enough to protect modern
              business environments.
            </p>
            <p>
              At TIS Labs, we bring together security expertise, infrastructure
              knowledge and enterprise-grade technologies to help organizations
              identify risks, protect critical assets and maintain operational
              resilience.
            </p>
            <p className="text-[#475569]">
              Whether you are securing an existing environment or building a new
              infrastructure ecosystem, we help you integrate security into
              every stage of your technology journey.
            </p>
          </div>
        </div>
      </section>

      {/* 3. OUR SECURITY CAPABILITIES */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Our Security Capabilities" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Protection across every layer.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#475569]">
              A comprehensive security approach that goes beyond protecting
              individual systems.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E8F0] bg-white">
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
                    <h3 className="text-[17.5px] font-medium leading-snug text-[#0A2540]">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.58] text-[#475569]">
                      {cap.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR SECURITY SERVICES TABLE */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <SectionEyebrow label="Our Security Services" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Find the right level of protection.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#475569]">
              Explore the services available under our Security portfolio.
            </p>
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

      {/* 5. OUR APPROACH — Horizontal 4-Step Process */}
      <section className="bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Our Approach" dark />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
              From understanding risk to building resilience.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-slate-300">
              Security is a continuous process, not a one-time implementation.
            </p>
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-[22px] left-6 right-6 h-px bg-gradient-to-r from-[#00D4FF]/60 via-[#0284C7]/60 to-white/25"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {APPROACH_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="relative rounded-sm border border-white/15 bg-[#0A1D33]/85 p-6 flex flex-col justify-between"
                >
                  <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#00D4FF]/50 bg-[#061527] font-mono text-[11px] font-semibold text-[#00D4FF] mb-6">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="text-[20px] font-medium text-white">{s.title}</h3>
                    <p className="mt-2 text-[14px] leading-[1.58] text-slate-300">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECURITY ACROSS ENVIRONMENTS */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <SectionEyebrow label="Environments" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Wherever your infrastructure exists, security follows.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0]">
            {ENVIRONMENTS.map((item, idx) => (
              <div
                key={item.env}
                className="border-r border-b border-[#E2E8F0] p-6 sm:p-7 hover:bg-[#F6F9FC] transition-colors"
              >
                <span className="font-mono text-[10.5px] font-semibold text-[#0284C7]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-[18.5px] font-medium text-[#0A2540]">
                  {item.env}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.58] text-[#475569]">
                  {item.protect}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGY ECOSYSTEM */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Built around the right technologies.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#475569]">
                We work with enterprise technologies and open-source platforms
                to develop security environments suited to your infrastructure,
                operational requirements and long-term objectives.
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

          <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-l border-[#E2E8F0] bg-white">
            {PARTNER_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="border-r border-b border-[#E2E8F0] h-[88px] flex items-center justify-center p-5"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={116}
                  height={34}
                  unoptimized
                  className="h-7 w-auto max-w-[112px] object-contain opacity-85"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHY TIS LABS */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Why TIS Labs" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Infrastructure expertise changes the way security is delivered.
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

      {/* 9. INDUSTRIES WE SERVE */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Industries We Serve" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Security requirements differ. The need for trust doesn&rsquo;t.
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

      {/* 10. FAQ */}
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

      {/* 11. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#040D19] text-white py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-40"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6 md:px-8 text-center">
          <div className="inline-flex justify-center mb-4">
            <SectionEyebrow label="Build With Confidence" dark />
          </div>
          <h2 className="text-[30px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.03em] text-white text-balance">
            A stronger enterprise starts with a stronger foundation.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.62] text-slate-300 max-w-2xl mx-auto">
            Let&rsquo;s identify your security requirements and build a
            technology environment prepared for what comes next.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact-us#contact-form"
              className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#0284C7] to-[#013163] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
            >
              <span>Talk to a Security Expert</span>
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
