"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { CoreValuesShowcase } from "./CoreValuesShowcase";

const STATS = [
  { value: "17+", label: "Years of experience" },
  { value: "135+", label: "Certified IT engineers" },
  { value: "601+", label: "Projects completed" },
  { value: "222+", label: "Clients served" },
  { value: "24/7", label: "Infrastructure support" },
  { value: "7+", label: "Offices across Asia" },
] as const;

const APPROACH_STEPS = [
  {
    title: "Understand",
    description:
      "We assess your business objectives, technical requirements and existing IT environment.",
    image: "/images/about/approach-understand.jpg",
  },
  {
    title: "Design",
    description:
      "We develop infrastructure architectures aligned with performance, security and scalability goals.",
    image: "/images/about/approach-design.jpg",
  },
  {
    title: "Implement",
    description:
      "We deploy and integrate enterprise systems with minimal disruption to your operations.",
    image: "/images/about/approach-implement.jpg",
  },
  {
    title: "Manage",
    description:
      "We provide round-the-clock monitoring, lifecycle maintenance and responsive technical support.",
    image: "/images/about/approach-manage.jpg",
  },
  {
    title: "Optimize",
    description:
      "We continuously tune and evolve your infrastructure as business demands change.",
    image: "/images/about/approach-optimize.jpg",
  },
] as const;

const INDUSTRIES_SERVED = [
  { name: "Government & Public Sector", image: "/images/about/ind-govt.jpg" },
  { name: "Research & Academia", image: "/images/about/ind-research.jpg" },
  { name: "Manufacturing", image: "/images/about/ind-mfg.jpg" },
  { name: "Banking & Financial Services", image: "/images/about/ind-bfsi.jpg" },
  { name: "Information Technology", image: "/images/about/ind-it.jpg" },
  { name: "Healthcare", image: "/images/about/ind-health.jpg" },
  { name: "AI & Technology Companies", image: "/images/about/ind-ai.jpg" },
  { name: "Enterprise Organizations", image: "/images/about/ind-enterprise.jpg" },
] as const;

const LEADERSHIP: readonly {
  id: string;
  photo: string;
  name: string;
  role: string;
  responsibility: string;
  linkedin?: string;
}[] = [
  {
    id: "sreeram-pa",
    photo: "/images/leadership/sreeram-pa-studio.jpg",
    name: "Sreeram P. A.",
    role: "CEO & Director",
    responsibility:
      "Company strategic vision, business direction and technology initiatives.",
    linkedin: "https://www.linkedin.com/in/sreerampa/",
  },
  {
    id: "souradip-banerjee",
    photo: "/images/leadership/souradip-banerjee-studio.jpg",
    name: "Souradip Banerjee",
    role: "COO & Director",
    responsibility:
      "Business operations, organizational efficiency and operational excellence.",
    linkedin: "https://www.linkedin.com/in/souradip-banerjee-64706422/",
  },
  {
    id: "ashish-kumar",
    photo: "/images/leadership/ashish-kumar-studio.jpg",
    name: "Ashish Kumar",
    role: "CFO & Director",
    responsibility:
      "Financial management, strategic planning and sustainable organizational growth.",
    linkedin: "https://www.linkedin.com/in/ashish-kumar-3b5a3016/",
  },
  {
    id: "chitwan-bansal",
    photo: "/images/leadership/chitwan-bansal-studio.jpg",
    name: "Chitwan Bansal",
    role: "National Head – Delivery & Operations",
    responsibility:
      "Project delivery, infrastructure operations and customer satisfaction.",
  },
] as const;

type RegionFilter = "ALL" | "INDIA" | "UAE" | "SINGAPORE";

const OFFICES = [
  { city: "Kolkata", type: "Head Office · India", region: "INDIA" as const, image: "/images/offices/kolkata.jpg" },
  { city: "Bengaluru", type: "Branch Office · India", region: "INDIA" as const, image: "/images/offices/bengaluru.jpg" },
  { city: "Mumbai", type: "Branch Office · India", region: "INDIA" as const, image: "/images/offices/mumbai.jpg" },
  { city: "Delhi", type: "Branch Office · India", region: "INDIA" as const, image: "/images/offices/delhi.jpg" },
  { city: "Dubai", type: "Branch Office · UAE", region: "UAE" as const, image: "/images/offices/dubai.jpg" },
  { city: "Sharjah", type: "Branch Office · UAE", region: "UAE" as const, image: "/images/offices/sharjah.jpg" },
  { city: "Singapore", type: "Branch Office · Singapore", region: "SINGAPORE" as const, image: "/images/offices/singapore.jpg" },
];

const COUNTRY_MAPS = [
  {
    id: "INDIA" as const,
    name: "India",
    count: "4 Offices · HQ Kolkata",
    maskUrl: "/images/maps/india.svg?v=2",
    gradient: "linear-gradient(125deg, #00D4FF 0%, #0284C7 55%, #1B1C5E 100%)",
    width: 156,
    height: 168,
  },
  {
    id: "UAE" as const,
    name: "United Arab Emirates",
    count: "2 Offices · Dubai & Sharjah",
    maskUrl: "/images/maps/uae.svg?v=4",
    gradient: "linear-gradient(125deg, #00D4FF 0%, #00B4D8 48%, #31337C 100%)",
    width: 205,
    height: 168,
  },
  {
    id: "SINGAPORE" as const,
    name: "Singapore",
    count: "1 Office · Regional Hub",
    maskUrl: "/images/maps/singapore.svg?v=2",
    gradient: "linear-gradient(125deg, #0284C7 0%, #00D4FF 55%, #059669 100%)",
    width: 210,
    height: 168,
  },
] as const;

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
  { id: "hpe", name: "HPE", src: "/images/partners/hpe.svg", width: 140, height: 40, className: "h-7 w-auto" },
  { id: "dell-emc", name: "Dell EMC", src: "/images/partners/dell-emc.svg", width: 196, height: 36, className: "h-6 w-auto" },
  { id: "lenovo", name: "Lenovo", src: "/images/partners/lenovo.svg", width: 150, height: 44, className: "h-7 w-auto" },
  { id: "red-hat", name: "Red Hat", src: "/images/partners/redhat.svg", width: 156, height: 44, className: "h-7 w-auto" },
] as const;

function SectionLabel({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 mb-2.5">
      <span
        aria-hidden="true"
        className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
      />
      <span
        className={cn(
          "font-display text-[13px] font-semibold tracking-[0.02em]",
          dark ? "text-[#00D4FF]" : "text-[#0284C7]"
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
  const prefersReducedMotion = useReducedMotion();

  const visibleOffices =
    regionFilter === "ALL"
      ? OFFICES
      : OFFICES.filter((o) => o.region === regionFilter);

  return (
    <div className="bg-white">
      {/* 1. FULL-BLEED PHOTO HERO + INTEGRATED STATS — Fits under ONE fold */}
      <section className="relative mt-16 overflow-hidden bg-[#0A2540] text-white min-h-[calc(100svh-4rem)] lg:max-h-[700px] flex flex-col justify-between">
        <Image
          src="/images/about/office-architecture.jpg"
          alt="Modern enterprise architecture symbolizing TIS Labs"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(10,37,64,0.95) 0%, rgba(1,49,99,0.82) 48%, rgba(10,37,64,0.48) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 pt-14 sm:pt-20 pb-10 flex-1 flex items-center">
          <div className="max-w-3xl">
            <SectionLabel label="About TIS Labs" dark />
            <h1 className="font-display text-[34px] sm:text-[46px] lg:text-[56px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Engineering the technology foundation for a better tomorrow.
            </h1>
            <p className="mt-5 max-w-2xl text-[16px] sm:text-[18px] leading-[1.6] text-slate-200">
              TIS Labs helps organizations design, build, manage and secure
              mission-critical IT environments — combining deep engineering
              experience with reliable, scalable and future-ready solutions.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="#leadership"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
              >
                <span>Meet Our Leadership</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
              </Link>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-sm px-6 py-3 text-[14.5px] font-medium text-white hover:bg-white/20 transition-colors"
              >
                <span>Explore Services</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Integrated Compact Stats Bar right inside the hero fold */}
        <div className="relative z-10 border-t border-white/15 bg-[#0A2540]/65 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-white/10 lg:divide-x">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="px-3 sm:px-4 py-4 sm:py-5 text-center sm:text-left lg:first:pl-0 border-b border-white/10 lg:border-b-0 odd:border-r sm:odd:border-r-0 lg:odd:border-r"
              >
                <p className="font-display text-[24px] sm:text-[30px] font-bold tracking-[-0.03em] leading-none text-white">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[11.5px] sm:text-[12px] text-slate-300 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE + VISION & MISSION — Compact Photo Collage + Dual Image Cards */}
      <section className="bg-white border-b border-[#E2E8F0] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-3.5">
              <SectionLabel label="Who We Are" />
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
                Technology should enable progress, not limit it.
              </h2>
              <p className="text-[15px] sm:text-[15.5px] leading-[1.62] text-[#475569]">
                We solve complex IT challenges across high-performance
                computing, AI infrastructure, cloud, enterprise storage,
                networking, cybersecurity and managed IT services — partnering
                closely from consultation and design through deployment and
                ongoing operations.
              </p>
            </div>

            {/* Dual Photo Collage */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-3 h-[210px] sm:h-[235px]">
              <div className="col-span-7 relative overflow-hidden rounded-md bg-[#0A2540]">
                <Image
                  src="/images/about/engineering-team.jpg"
                  alt="TIS Labs engineers collaborating"
                  fill
                  sizes="(min-width: 1024px) 28vw, 60vw"
                  className="object-cover object-center hover:scale-[1.04] transition-transform duration-700"
                />
              </div>
              <div className="col-span-5 relative overflow-hidden rounded-md bg-[#0A2540]">
                <Image
                  src="/images/about/who-datacenter.jpg"
                  alt="Enterprise data center racks"
                  fill
                  sizes="(min-width: 1024px) 20vw, 40vw"
                  className="object-cover object-center hover:scale-[1.04] transition-transform duration-700"
                />
              </div>
            </div>
          </div>

          {/* Vision & Mission — Crisp Dark Architectural Diptych (breaks photo repetition) */}
          <div className="grid grid-cols-1 md:grid-cols-2 rounded-md overflow-hidden border border-[#013163]/20 bg-[#061527] text-white divide-y md:divide-y-0 md:divide-x divide-white/12">
            <article className="relative p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="h-[2px] w-12 bg-gradient-to-r from-[#0284C7] to-[#00D4FF] mb-5"
              />
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF] mb-3">
                Our Vision
              </p>
              <p className="font-display text-[20px] sm:text-[22px] font-medium leading-[1.38] tracking-[-0.015em] text-white">
                To become a trusted global technology partner enabling
                organizations to innovate, grow and achieve more through
                reliable, intelligent infrastructure.
              </p>
            </article>

            <article className="relative p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="h-[2px] w-12 bg-gradient-to-r from-[#0284C7] to-[#00D4FF] mb-5"
              />
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF] mb-3">
                Our Mission
              </p>
              <p className="font-display text-[20px] sm:text-[22px] font-medium leading-[1.38] tracking-[-0.015em] text-white">
                To deliver secure, scalable and efficient technology solutions
                that simplify complex IT challenges and create long-term value
                for our clients.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES — Stripe-Inspired Floating Card Cascade */}
      <CoreValuesShowcase />

      {/* 4. OUR APPROACH — Compact Interactive Photographic Showcase */}
      <section id="approach" className="bg-white border-b border-[#E2E8F0] py-12 sm:py-14 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-7">
            <SectionLabel label="Our Approach" />
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
              Structured delivery from assessment to optimization.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex flex-col divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {APPROACH_STEPS.map((item, idx) => {
                const isActive = idx === activeApproach;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveApproach(idx)}
                    onMouseEnter={() => setActiveApproach(idx)}
                    className={cn(
                      "group text-left py-4 px-3 flex items-start gap-4 transition-colors cursor-pointer",
                      isActive ? "bg-[#F6F9FC]" : "hover:bg-[#F6F9FC]/60"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-2 h-2 w-2 rounded-full shrink-0 transition-colors",
                        isActive ? "bg-[#0284C7]" : "bg-[#E2E8F0] group-hover:bg-[#0284C7]/50"
                      )}
                    />
                    <div>
                      <h3
                        className={cn(
                          "font-display text-[17px] font-bold tracking-[-0.015em] transition-colors",
                          isActive ? "text-[#013163]" : "text-[#0A2540]"
                        )}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] leading-[1.5] text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[360px] overflow-hidden rounded-2xl bg-[#0A2540]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={APPROACH_STEPS[activeApproach].title}
                  initial={{ opacity: 0.35, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={APPROACH_STEPS[activeApproach].image}
                    alt={APPROACH_STEPS[activeApproach].title}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/88 via-[#013163]/20 to-transparent"
                  />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="font-display text-[24px] sm:text-[28px] font-bold text-white">
                      {APPROACH_STEPS[activeApproach].title}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-[15px] text-slate-200 leading-[1.55]">
                      {APPROACH_STEPS[activeApproach].description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES (8 Photo Tiles) + OUR PEOPLE Banner — One Scroll */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <SectionLabel label="Industries We Serve" />
              <h2 className="font-display text-[26px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
                Supporting mission-critical sectors across Asia.
              </h2>
            </div>
            <Link
              href="/#industries"
              className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0284C7] hover:text-[#013163] transition-colors shrink-0"
            >
              <span>Explore Industries</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {INDUSTRIES_SERVED.map((sector) => (
              <div
                key={sector.name}
                className="group relative overflow-hidden rounded-xl h-[132px] sm:h-[146px] flex items-end bg-[#0A2540]"
              >
                <Image
                  src={sector.image}
                  alt={sector.name}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-[#013163]/35 to-transparent"
                />
                <p className="relative z-10 p-3.5 font-display text-[13.5px] sm:text-[14.5px] font-semibold leading-snug text-white">
                  {sector.name}
                </p>
              </div>
            ))}
          </div>

          {/* Full-Bleed Our People Feature Banner */}
          <div className="relative overflow-hidden rounded-2xl min-h-[190px] sm:min-h-[210px] flex items-center bg-[#0A2540]">
            <Image
              src="/images/about/our-people.jpg"
              alt="TIS Labs engineering and technology professionals"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center sm:object-[70%_center]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(95deg, rgba(10,37,64,0.95) 0%, rgba(1,49,99,0.82) 48%, rgba(10,37,64,0.28) 100%)",
              }}
            />
            <div className="relative z-10 p-7 sm:p-9 max-w-2xl">
              <p className="font-display text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00D4FF] mb-2">
                Our People
              </p>
              <h3 className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-white">
                Our strength lies in our people.
              </h3>
              <p className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.58] text-slate-200">
                Over 135 certified engineers, consultants and specialists driven
                by continuous learning, teamwork and technical excellence —
                delivering dependable outcomes and lasting client relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR LEADERSHIP — Dignified Portrait Gallery (One Scroll) */}
      <section id="leadership" className="bg-white border-b border-[#E2E8F0] py-12 sm:py-14 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-8">
            <SectionLabel label="Our Leadership" />
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
              Guided by experience, accountability and technical depth.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LEADERSHIP.map((leader, idx) => (
              <article
                key={leader.id}
                className="group relative overflow-hidden rounded-sm border border-[#E2E8F0] bg-white hover:border-[#0284C7]/55 hover:shadow-[0_18px_40px_-16px_rgba(1,49,99,0.18)] transition-all duration-300 flex flex-col"
              >
                {/* Hover top accent hairline */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 z-10 h-[2px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />

                {/* Clean light portrait showcase with large circular photo */}
                <div className="relative bg-[#F6F9FC] border-b border-[#E2E8F0] px-6 pt-8 pb-7 flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-4 font-mono text-[10.5px] font-medium text-slate-400"
                  >
                    0{idx + 1}
                  </span>
                  <div className="rounded-full p-1 bg-white ring-1 ring-[#CBD5E1] group-hover:ring-[#0284C7]/60 shadow-[0_12px_28px_-12px_rgba(1,49,99,0.28)] transition-all duration-300">
                    <Image
                      src={leader.photo}
                      alt={`${leader.name} — ${leader.role}`}
                      width={176}
                      height={176}
                      className="h-[176px] w-[176px] rounded-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Executive bio block */}
                <div className="p-5 flex-1 flex flex-col items-center text-center">
                  <h3 className="font-display text-[19px] font-bold tracking-[-0.015em] text-[#0A2540]">
                    {leader.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0284C7]">
                    {leader.role}
                  </p>
                  <p className="mt-3 pt-3 border-t border-[#F1F5F9] text-[13.5px] leading-[1.58] text-[#475569] flex-1">
                    {leader.responsibility}
                  </p>
                  {leader.linkedin && (
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-sm border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-[12px] font-medium text-[#0A2540] hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-colors"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 fill-current"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR PRESENCE — Photographic Global Office Gallery (One Scroll) */}
      <section className="bg-[#0A2540] text-white border-b border-white/10 py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div className="max-w-2xl">
              <SectionLabel label="Our Presence" dark />
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                Headquartered in Kolkata, connected across Asia.
              </h2>
              <p className="mt-2 text-[15px] leading-[1.58] text-slate-300">
                Four offices across India and three international branches
                serving enterprise clients across the region.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {(
                [
                  { id: "ALL", label: "All (7)" },
                  { id: "INDIA", label: "India (4)" },
                  { id: "UAE", label: "UAE (2)" },
                  { id: "SINGAPORE", label: "Singapore (1)" },
                ] as const
              ).map((tab) => {
                const isActive = regionFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRegionFilter(tab.id)}
                    className={cn(
                      "rounded-lg px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer",
                      isActive
                        ? "bg-[#0284C7] text-white"
                        : "bg-white/8 text-slate-300 hover:bg-white/16 hover:text-white"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* HPE-Inspired Interactive Gradient Country Silhouettes */}
          <div className="mb-10 grid grid-cols-1 md:grid-cols-3 gap-6 rounded-md border border-white/10 bg-[#0A1624]/75 p-7 sm:p-9">
            {COUNTRY_MAPS.map((country) => {
              const isSelected = regionFilter === country.id;
              const isDimmed = regionFilter !== "ALL" && !isSelected;
              return (
                <button
                  key={country.id}
                  type="button"
                  onClick={() =>
                    setRegionFilter(isSelected ? "ALL" : country.id)
                  }
                  aria-pressed={isSelected}
                  className={cn(
                    "group flex flex-col items-center text-center cursor-pointer transition-all duration-300 focus:outline-none",
                    isDimmed ? "opacity-40 hover:opacity-85" : "opacity-100"
                  )}
                >
                  <div className="relative flex items-center justify-center h-[180px] w-full mb-4">
                    <div
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 transition-transform duration-300 group-hover:scale-105",
                        isSelected && "scale-105"
                      )}
                      style={{
                        width: `${country.width}px`,
                        height: `${country.height}px`,
                        background: country.gradient,
                        WebkitMaskImage: `url(${country.maskUrl})`,
                        maskImage: `url(${country.maskUrl})`,
                        WebkitMaskSize: "contain",
                        maskSize: "contain",
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                        WebkitMaskPosition: "center",
                        maskPosition: "center",
                        maskMode: "alpha",
                        filter: isSelected
                          ? "drop-shadow(0 0 22px rgba(0,212,255,0.45))"
                          : "none",
                      }}
                    />
                  </div>
                  <h3 className="font-display text-[22px] font-bold tracking-[-0.015em] text-white">
                    {country.name}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-[#00D4FF] group-hover:text-white transition-colors">
                    {country.count} &rsaquo;
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {visibleOffices.map((office) => (
                <motion.div
                  key={office.city}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                  className={cn(
                    "group relative overflow-hidden rounded-md h-[175px] flex items-end bg-[#013163]",
                    office.city === "Kolkata" && regionFilter === "ALL" && "lg:col-span-2"
                  )}
                >
                  <Image
                    src={office.image}
                    alt={`${office.city} skyline`}
                    fill
                    sizes={
                      office.city === "Kolkata"
                        ? "(min-width: 1024px) 50vw, 100vw"
                        : "(min-width: 1024px) 25vw, 50vw"
                    }
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/92 via-[#0A2540]/38 to-transparent"
                  />
                  <div className="relative z-10 p-5 flex items-end justify-between w-full">
                    <div>
                      <h3 className="font-display text-[20px] font-bold tracking-[-0.015em] text-white">
                        {office.city}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-slate-200">
                        <MapPin className="h-3.5 w-3.5 text-[#00D4FF]" strokeWidth={1.75} />
                        {office.type}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE + PARTNERS + FINAL CTA — Compact Wrap-Up */}
      <section className="bg-white border-b border-[#E2E8F0] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 space-y-10">
          {/* Why Choose Split with Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[300px] overflow-hidden rounded-2xl bg-[#0A2540]">
              <Image
                src="/images/about/why-choose.jpg"
                alt="Modern enterprise workspace reflecting TIS Labs reliability"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/80 via-transparent to-transparent"
              />
              <div className="relative z-10 h-full flex flex-col justify-end p-6">
                <p className="font-display text-[22px] font-bold text-white leading-snug">
                  Why Choose TIS Labs?
                </p>
                <p className="mt-1 text-[14px] text-slate-200">
                  Built for reliability, scale and lasting partnerships.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WHY_CHOOSE.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-xl bg-[#F6F9FC] border border-[#E2E8F0] px-4 py-3.5"
                >
                  <Check
                    className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5"
                    strokeWidth={2}
                  />
                  <span className="text-[14px] font-medium text-[#0A2540] leading-snug">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Partners Bar */}
          <div className="pt-8 border-t border-[#E2E8F0]">
            <p className="text-center font-display text-[12px] font-semibold uppercase tracking-[0.08em] text-[#475569] mb-6">
              Backed by leading global technology providers
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center">
              {PARTNER_LOGOS.map((partner) => (
                <Link
                  key={partner.id}
                  href="/ecosystem#partners"
                  aria-label={`View ${partner.name} in our ecosystem`}
                  className="transition-transform hover:scale-[1.06]"
                >
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    width={partner.width}
                    height={partner.height}
                    unoptimized={partner.src.endsWith(".svg")}
                    className={`object-contain ${partner.className}`}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL ARCHITECTURAL CTA */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[420px] sm:min-h-[460px] flex items-center">
        {/* Full-bleed architectural image with subtle Ken Burns breath */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion ? undefined : { scale: [1.02, 1.065, 1.02] }
          }
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/about/cta-architecture-banner.jpg"
            alt="Soaring glass and steel enterprise headquarters atrium at blue hour"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Directional sapphire vignette preserving crisp left contrast & glowing right architecture */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(4,13,25,0.92) 0%, rgba(4,19,38,0.78) 44%, rgba(1,49,99,0.34) 78%, rgba(4,13,25,0.58) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040D19]/60 via-transparent to-[#040D19]/35"
        />

        {/* Soft luminous cyan drift glow */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.35, 0.58, 0.35], x: [0, 18, 0] }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-[14%] h-[280px] w-[420px] rounded-full bg-[#00D4FF]/20 blur-3xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Block */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                />
                <span className="font-sans text-[12.5px] font-semibold tracking-[0.08em] uppercase text-[#00D4FF]">
                  Consult · Create · Commit
                </span>
              </div>

              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-white text-balance max-w-[14ch]">
                Let&apos;s build the future together.
              </h2>

              <p className="mt-5 font-sans text-[15.5px] sm:text-[17px] leading-[1.62] text-slate-200/92 max-w-[54ch]">
                Whether you are modernizing existing infrastructure, deploying new
                technology or managing IT operations, connect with our team to
                explore how TIS Labs can support your organization.
              </p>
            </motion.div>

            {/* Right Frosted Glass Action Panel */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 lg:flex lg:justify-end"
            >
              <div className="relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/18 bg-[#041326]/58 backdrop-blur-xl p-6 sm:p-7 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.72)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-transparent"
                />

                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact-us#contact-form"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)] hover:bg-[#E0F2FE] transition-all"
                  >
                    <span>Book a Consultation</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </Link>
                  <Link
                    href="/contact-us"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.08] px-6 py-3.5 font-sans text-[14.5px] font-medium text-white hover:bg-white/[0.16] transition-all"
                  >
                    <span>Contact Us</span>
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
