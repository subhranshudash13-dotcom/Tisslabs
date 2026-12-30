"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const STATS = [
  { value: "7+", label: "Years of experience" },
  { value: "135+", label: "Certified and expert IT engineers" },
  { value: "601+", label: "Projects completed" },
  { value: "222+", label: "Clients served" },
  { value: "24/7", label: "Infrastructure support" },
  { value: "7+", label: "Offices across Asia" },
] as const;

const CORE_VALUES = [
  {
    index: "01",
    title: "Engineering Excellence",
    description:
      "We maintain high technical standards across every solution we design, implement and manage.",
  },
  {
    index: "02",
    title: "Customer First",
    description:
      "We place our clients' requirements, objectives and success at the center of everything we do.",
  },
  {
    index: "03",
    title: "Innovation",
    description:
      "We continuously explore emerging technologies and adopt solutions that deliver meaningful business value.",
  },
  {
    index: "04",
    title: "Integrity",
    description:
      "We build relationships based on honesty, transparency and accountability.",
  },
  {
    index: "05",
    title: "Collaboration",
    description:
      "We work closely with our clients, partners and teams to achieve shared goals.",
  },
  {
    index: "06",
    title: "Continuous Improvement",
    description:
      "We constantly develop our skills, processes and capabilities to deliver better outcomes.",
  },
] as const;

const APPROACH_STEPS = [
  {
    step: "01",
    title: "Understand",
    description:
      "We assess your business objectives, technical requirements and existing IT environment.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "We develop infrastructure solutions aligned with your performance, security and scalability requirements.",
  },
  {
    step: "03",
    title: "Implement",
    description:
      "We deploy and integrate solutions with minimal disruption to your operations.",
  },
  {
    step: "04",
    title: "Manage",
    description:
      "We provide ongoing monitoring, maintenance and technical support.",
  },
  {
    step: "05",
    title: "Optimize",
    description:
      "We continuously improve your infrastructure to support changing business requirements.",
  },
] as const;

const INDUSTRIES_SERVED = [
  "Government and public sector",
  "Research and academic institutions",
  "Manufacturing",
  "Banking and financial services",
  "Information technology",
  "Healthcare",
  "Artificial intelligence and technology companies",
  "Enterprise organizations",
] as const;

const LEADERSHIP = [
  {
    id: "ashish-kumar",
    index: "01",
    photo: "/images/leadership/ashish-kumar.png",
    name: "Ashish Kumar",
    role: "CFO & Director",
    responsibility:
      "Responsible for financial management, strategic planning and sustainable organizational growth.",
    gradient:
      "linear-gradient(155deg, #013163 0%, #0A2540 58%, #00527A 100%)",
  },
  {
    id: "sreeram-pa",
    index: "02",
    photo: "/images/leadership/sreeram-pa.png",
    name: "Sreeram P. A.",
    role: "CEO & Director",
    responsibility:
      "Responsible for the company's strategic vision, business direction and technology initiatives.",
    gradient:
      "linear-gradient(155deg, #0A2540 0%, #013163 52%, #0284C7 100%)",
  },
  {
    id: "souradip-banerjee",
    index: "03",
    photo: "/images/leadership/souradip-banerjee.png",
    name: "Souradip Banerjee",
    role: "COO & Director",
    responsibility:
      "Responsible for business operations, organizational efficiency and operational excellence.",
    gradient:
      "linear-gradient(155deg, #1B1C5E 0%, #0A2540 58%, #31337C 100%)",
  },
  {
    id: "chitwan-bansal",
    index: "04",
    photo: "/images/leadership/chitwan-bansal.png",
    name: "Chitwan Bansal",
    role: "National Head – Delivery & Operations",
    responsibility:
      "Responsible for project delivery, infrastructure operations and customer satisfaction.",
    gradient:
      "linear-gradient(155deg, #00527A 0%, #0A2540 58%, #013163 100%)",
  },
] as const;

type RegionFilter = "ALL" | "INDIA" | "INTERNATIONAL";

const OFFICES = [
  { city: "Kolkata", type: "Head Office", region: "INDIA" as const, code: "IN · HQ" },
  { city: "Bengaluru", type: "Branch Office", region: "INDIA" as const, code: "IN · SOUTH" },
  { city: "Mumbai", type: "Branch Office", region: "INDIA" as const, code: "IN · WEST" },
  { city: "Delhi", type: "Branch Office", region: "INDIA" as const, code: "IN · NORTH" },
  { city: "Dubai", type: "Branch Office", region: "INTERNATIONAL" as const, code: "UAE" },
  { city: "Sarjah", type: "Branch Office", region: "INTERNATIONAL" as const, code: "UAE" },
  { city: "Singapore", type: "Branch Office", region: "INTERNATIONAL" as const, code: "SG" },
];

const WHY_CHOOSE = [
  "Experienced and certified engineering professionals",
  "Strong enterprise technology expertise",
  "End-to-end infrastructure solutions",
  "Multi-vendor technology capabilities",
  "Customized solutions based on business requirements",
  "24/7 infrastructure support",
  "Focus on security, reliability and scalability",
  "Long-term customer relationships",
] as const;

const PARTNER_LOGOS = [
  { id: "hpe", name: "HPE", src: "/images/partners/hpe.svg", width: 140, height: 40, className: "h-7 sm:h-8 w-auto" },
  { id: "dell-emc", name: "Dell EMC", src: "/images/partners/dell-emc.svg", width: 196, height: 36, className: "h-7 sm:h-8 w-auto" },
  { id: "lenovo", name: "Lenovo", src: "/images/partners/lenovo.svg", width: 150, height: 44, className: "h-8 sm:h-9 w-auto" },
  { id: "red-hat", name: "Red Hat", src: "/images/partners/redhat.svg", width: 156, height: 44, className: "h-8 sm:h-9 w-auto" },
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

export function AboutContent() {
  const [activeApproach, setActiveApproach] = useState(0);
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("ALL");

  const visibleOffices =
    regionFilter === "ALL"
      ? OFFICES
      : OFFICES.filter((o) => o.region === regionFilter);

  return (
    <>
      {/* 1. ABOUT HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#061527] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 58% 72% at 85% 20%, rgba(0, 212, 255, 0.16) 0%, transparent 65%), radial-gradient(ellipse 50% 60% at 15% 85%, rgba(49, 51, 124, 0.35) 0%, transparent 65%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <div className="max-w-4xl">
            <SectionEyebrow label="About Us" dark />
            <h1 className="text-[36px] sm:text-[48px] lg:text-[58px] font-medium leading-[1.06] tracking-[-0.035em] text-white">
              Engineering the Technology Foundation for a Better Tomorrow
            </h1>
            <div className="mt-7 space-y-4 max-w-2xl text-[16.5px] sm:text-[18px] leading-[1.6] text-slate-300/95">
              <p>
                TIS Labs is an IT infrastructure and technology solutions
                company helping organizations design, build, manage and secure
                their technology environments.
              </p>
              <p className="text-slate-300/80 text-[16px]">
                We combine technical expertise, industry experience and a
                customer-centric approach to deliver reliable, scalable and
                future-ready infrastructure solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE — Asymmetric Editorial Split */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionEyebrow label="Who We Are" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A2540]">
                At TIS Labs, we believe technology should enable progress, not
                limit it.
              </h2>
              <div className="space-y-4 text-[15.5px] sm:text-[16px] leading-[1.68] text-[#475569]">
                <p>
                  We work with organizations to solve complex IT challenges
                  through high-performance computing, AI infrastructure, cloud
                  computing, enterprise storage, networking, information
                  security and managed IT services.
                </p>
                <p>
                  Our team of experienced engineers and technology professionals
                  works closely with clients to understand their requirements
                  and deliver solutions that support their operational and
                  business objectives.
                </p>
                <p className="text-[#334155]">
                  From initial consultation and infrastructure design to
                  implementation and ongoing support, we help organizations
                  build technology environments that are secure, efficient and
                  ready for the future.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-md border border-[#E2E8F0] bg-[#0A2540]">
                <Image
                  src="/images/about/office-architecture.jpg"
                  alt="Modern enterprise architecture symbolizing TIS Labs infrastructure foundations"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TIS LABS IN NUMBERS — 6-Column Architectural Hairline Strip */}
      <section className="bg-[#FAFBFD] border-b border-[#94A3B8]/50">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-14 sm:py-16">
          <div className="mb-10">
            <SectionEyebrow label="TIS Labs in Numbers" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border border-[#E2E8F0] bg-white divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
            {STATS.map((stat, idx) => (
              <div
                key={`${stat.value}-${idx}`}
                className="p-6 sm:p-7 flex flex-col justify-between min-h-[144px] hover:bg-[#F6F9FC] transition-colors"
              >
                <span className="font-mono text-[10px] text-[#0284C7] tracking-[0.08em]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="mt-5">
                  <p className="text-[32px] sm:text-[36px] font-medium tracking-[-0.03em] leading-none text-[#0A2540]">
                    {stat.value}
                  </p>
                  <p className="mt-2.5 text-[12.5px] leading-snug text-[#475569]">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR VISION & OUR MISSION — Dark Architectural Diptych */}
      <section className="bg-[#040D19] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 border-x border-white/[0.08] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
          <div className="px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
            <SectionEyebrow label="Our Vision" dark />
            <p className="mt-4 text-[24px] sm:text-[29px] font-normal leading-[1.32] tracking-[-0.025em] text-white">
              To become a trusted global technology partner that enables
              organizations to innovate, grow and achieve more through reliable
              and intelligent infrastructure.
            </p>
          </div>
          <div className="px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
            <SectionEyebrow label="Our Mission" dark />
            <p className="mt-4 text-[24px] sm:text-[29px] font-normal leading-[1.32] tracking-[-0.025em] text-white">
              To deliver secure, scalable and efficient technology solutions
              that simplify complex IT challenges and create long-term value for
              our clients.
            </p>
          </div>
        </div>
      </section>

      {/* 5. OUR CORE VALUES — 3x2 Sharp Editorial Matrix */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Our Core Values" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A2540]">
              Principles that guide every architecture we deliver.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0]">
            {CORE_VALUES.map((val) => (
              <div
                key={val.index}
                className="group relative border-r border-b border-[#E2E8F0] p-7 sm:p-8 hover:bg-[#FAFBFD] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#013163] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />
                <span className="font-mono text-[11px] font-semibold text-[#0284C7] tracking-[0.08em]">
                  {val.index}
                </span>
                <h3 className="mt-4 text-[20px] font-medium tracking-[-0.015em] text-[#0A2540]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR APPROACH — Interactive 5-Step Bar */}
      <section className="bg-[#FAFBFD] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Our Approach" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A2540]">
              Structured delivery from assessment to optimization.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#E2E8F0] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            {APPROACH_STEPS.map((item, idx) => {
              const isActive = idx === activeApproach;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveApproach(idx)}
                  onMouseEnter={() => setActiveApproach(idx)}
                  className={cn(
                    "relative text-left p-6 sm:p-7 flex flex-col justify-between min-h-[210px] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]",
                    isActive ? "bg-[#061527] text-white" : "hover:bg-[#F6F9FC]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="about-approach-top"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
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
                  <div className="mt-8">
                    <h3
                      className={cn(
                        "text-[20px] font-medium tracking-[-0.015em]",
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

      {/* 7. INDUSTRIES WE SERVE — 4x2 Clean Hairline Grid */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <SectionEyebrow label="Industries We Serve" />
              <h2 className="text-[28px] sm:text-[34px] font-medium leading-[1.15] tracking-[-0.03em] text-[#0A2540]">
                Supporting mission-critical sectors across Asia.
              </h2>
            </div>
            <Link
              href="/#industries"
              className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#0284C7] hover:text-[#013163] transition-colors shrink-0"
            >
              <span>Explore Industries</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E8F0]">
            {INDUSTRIES_SERVED.map((sector, idx) => (
              <div
                key={sector}
                className="border-r border-b border-[#E2E8F0] p-6 hover:bg-[#FAFBFD] transition-colors"
              >
                <span className="font-mono text-[10px] text-[#0284C7] tracking-[0.08em]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="mt-2.5 text-[15.5px] font-medium text-[#0A2540] leading-snug">
                  {sector}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR PEOPLE — Photographic Editorial Feature */}
      <section className="bg-[#FAFBFD] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-[#E2E8F0] bg-[#0A2540]">
                <Image
                  src="/images/about/engineering-team.jpg"
                  alt="TIS Labs engineering and technology professionals collaborating"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <SectionEyebrow label="Our People" />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A2540]">
                Our strength lies in our people.
              </h2>
              <p className="text-[16px] leading-[1.68] text-[#475569]">
                At TIS Labs, our engineers, consultants and technology
                specialists bring together their knowledge and experience to
                solve complex infrastructure challenges.
              </p>
              <p className="text-[16px] leading-[1.68] text-[#334155]">
                We believe in continuous learning, teamwork and technical
                excellence. Our people are committed to delivering reliable
                solutions and building long-term relationships with our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. OUR LEADERSHIP — Dignified Executive Portrait Plates */}
      <section id="leadership" className="bg-white border-b border-[#E2E8F0] scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Our Leadership" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A2540]">
              Guided by experience, accountability and technical depth.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LEADERSHIP.map((leader) => (
              <article
                key={leader.id}
                className="group flex flex-col border border-[#E2E8F0] rounded-md overflow-hidden bg-white hover:border-[#0284C7]/55 hover:shadow-[0_18px_40px_-14px_rgba(1,49,99,0.18)] transition-all duration-300"
              >
                {/* Official Leadership Portrait Frame */}
                <div
                  className="relative aspect-[4/4.2] w-full flex flex-col justify-between p-5 text-white overflow-hidden"
                  style={{ background: leader.gradient }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 tis-grid-overlay opacity-40 pointer-events-none"
                  />
                  <span className="relative z-10 font-mono text-[10.5px] tracking-[0.12em] text-[#00D4FF]/90">
                    {leader.index} / 04
                  </span>

                  <div className="relative z-10 flex items-center justify-center flex-1 py-2">
                    <div className="relative h-[196px] w-[196px] rounded-full overflow-hidden ring-2 ring-white/25 group-hover:ring-[#00D4FF]/75 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.55)] transition-all duration-300 bg-[#0A2540]">
                      <Image
                        src={leader.photo}
                        alt={`${leader.name} — ${leader.role}`}
                        fill
                        sizes="220px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>

                  <div className="relative z-10 h-[2px] w-10 bg-gradient-to-r from-[#00D4FF] to-transparent group-hover:w-20 transition-all duration-300" />
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-[19px] font-medium tracking-[-0.015em] text-[#0A2540]">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-[#0284C7]">
                    {leader.role}
                  </p>
                  <p className="mt-3.5 text-[13.5px] leading-[1.6] text-[#475569]">
                    {leader.responsibility}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. OUR PRESENCE — Interactive Regional Filter & Office Matrix */}
      <section className="bg-[#061527] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Our Presence" dark />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.14] tracking-[-0.03em] text-white">
                Headquartered in Kolkata, connected across Asia.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-slate-300/90">
                Headquartered in Kolkata, TIS Labs operates through three
                offices across India.
              </p>
            </div>

            <div className="flex items-center gap-5 border-b border-white/15 pb-0.5 shrink-0">
              {(
                [
                  { id: "ALL", label: "All (7)" },
                  { id: "INDIA", label: "India (4)" },
                  { id: "INTERNATIONAL", label: "International (3)" },
                ] as const
              ).map((tab) => {
                const isActive = regionFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRegionFilter(tab.id)}
                    className={cn(
                      "relative pb-2.5 text-[13px] font-medium transition-colors cursor-pointer",
                      isActive
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-200"
                    )}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.span
                        layoutId="about-region-tab"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        className="absolute bottom-[-1px] inset-x-0 h-[2px] bg-[#00D4FF]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
            <AnimatePresence mode="popLayout">
              {visibleOffices.map((office) => (
                <motion.div
                  key={office.city}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "border-r border-b border-white/12 p-7 transition-colors hover:bg-white/[0.04]",
                    office.type === "Head Office" && "bg-[#0B223B]/80"
                  )}
                >
                  <span className="font-mono text-[10px] tracking-[0.1em] text-[#00D4FF]">
                    {office.code}
                  </span>
                  <h3 className="mt-3 text-[22px] font-medium tracking-[-0.02em] text-white">
                    {office.city}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-slate-300/85">
                    {office.type}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 11. WHY CHOOSE TIS LABS? — 8-Point Hairline Grid */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Why Choose TIS Labs?" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A2540]">
              Built for reliability, scale and lasting partnerships.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E2E8F0]">
            {WHY_CHOOSE.map((point, idx) => (
              <div
                key={point}
                className="flex items-baseline gap-5 border-r border-b border-[#E2E8F0] p-6 sm:p-7 hover:bg-[#FAFBFD] transition-colors"
              >
                <span className="font-mono text-[11px] font-semibold text-[#0284C7] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-[16px] font-medium text-[#0A2540] leading-snug">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. OUR TECHNOLOGY PARTNERS — Narrative + Official 4 Logos */}
      <section className="bg-[#FAFBFD] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-12">
            <div className="lg:col-span-5">
              <SectionEyebrow label="Our Technology Partners" />
              <h2 className="text-[30px] sm:text-[36px] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A2540]">
                Backed by leading global technology providers.
              </h2>
              <div className="mt-7">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-[15.5px] leading-[1.68] text-[#475569]">
              <p>
                We collaborate with leading global technology providers to
                deliver reliable, scalable and industry-leading solutions to our
                clients.
              </p>
              <p>
                Our technology partnerships enable us to bring together the
                right hardware, software and expertise to address diverse
                infrastructure requirements. By working with established
                technology providers, we ensure that our clients have access to
                proven technologies, technical expertise and continuous
                innovation.
              </p>
              <p className="text-[#334155]">
                These partnerships strengthen our capabilities across
                high-performance computing, AI infrastructure, cloud computing,
                enterprise storage, networking, cybersecurity and managed IT
                services.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 border border-[#E2E8F0] bg-white divide-x divide-y md:divide-y-0 divide-[#E2E8F0]">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.id}
                className="flex h-28 items-center justify-center p-6 hover:bg-[#F6F9FC] transition-colors"
              >
                <Image
                  src={partner.src}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  unoptimized={partner.src.endsWith(".svg")}
                  className={`object-contain ${partner.className}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FINAL CTA — Let's Build the Future Together */}
      <section className="relative overflow-hidden bg-[#040D19] text-white py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(2, 132, 199, 0.22) 0%, transparent 68%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl px-6 md:px-8 text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF] mb-4">
            Get Started
          </p>
          <h2 className="text-[34px] sm:text-[44px] font-medium leading-[1.08] tracking-[-0.03em] text-white">
            Let&apos;s Build the Future Together
          </h2>
          <p className="mt-5 text-[16.5px] sm:text-[17.5px] leading-[1.6] text-slate-300/90 max-w-2xl mx-auto">
            Whether you are looking to modernize your existing infrastructure,
            deploy new technology or manage your IT operations, TIS Labs is here
            to help. Connect with our team to discuss your technology
            requirements and explore how we can support your organization.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.04] px-7 py-3 text-[14.5px] font-medium text-white hover:bg-white/12 transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4 opacity-80 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
