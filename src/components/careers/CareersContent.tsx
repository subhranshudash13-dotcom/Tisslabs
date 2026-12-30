"use client";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, FileText, Upload, X } from "lucide-react";
import { TisLogo } from "@/components/brand/TisLogo";
import { cn } from "@/lib/utils";

const WHY_CARDS = [
  {
    index: "01",
    tag: "AI · HPC · Cloud · Security",
    title: "Work with Emerging Technology",
    description:
      "Get exposure to AI infrastructure, high-performance computing, cloud, security and enterprise technologies.",
    image: "/images/careers/why-tech.jpg",
  },
  {
    index: "02",
    tag: "Hands-on Mastery",
    title: "Keep Growing",
    description:
      "Develop your skills through hands-on experience and challenging projects.",
    image: "/images/careers/why-grow.jpg",
  },
  {
    index: "03",
    tag: "Collaborative Culture",
    title: "Work Together",
    description:
      "Be part of a collaborative team where ideas, initiative and problem-solving matter.",
    image: "/images/careers/why-together.jpg",
  },
  {
    index: "04",
    tag: "Enterprise Scale",
    title: "Make an Impact",
    description:
      "Work on technology solutions that help organisations achieve more.",
    image: "/images/careers/why-impact.jpg",
  },
] as const;

const COUNTRY_CARDS = [
  {
    id: "india",
    name: "India",
    cities: "Kolkata (HQ) · Bengaluru · Mumbai · Delhi",
    flag: "/images/flags/in.svg",
    maskUrl: "/images/maps/india.svg?v=2",
    gradient: "linear-gradient(125deg, #00D4FF 0%, #0284C7 55%, #1B1C5E 100%)",
    width: 140,
    height: 150,
    roleCount: "Engineering · Delivery · Sales",
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    cities: "Dubai · Sharjah",
    flag: "/images/flags/ae.svg",
    maskUrl: "/images/maps/uae.svg?v=4",
    gradient: "linear-gradient(125deg, #00D4FF 0%, #00B4D8 48%, #31337C 100%)",
    width: 190,
    height: 150,
    roleCount: "Solutions · Cloud · Account Growth",
  },
  {
    id: "singapore",
    name: "Singapore",
    cities: "Regional Office · Singapore",
    flag: "/images/flags/sg.svg",
    maskUrl: "/images/maps/singapore.svg?v=2",
    gradient: "linear-gradient(125deg, #0284C7 0%, #00D4FF 55%, #059669 100%)",
    width: 190,
    height: 150,
    roleCount: "Regional Strategy · Enterprise",
  },
] as const;

const AREA_OF_INTEREST_OPTIONS = [
  "High-Performance Computing and AI",
  "Cloud and Virtualisation",
  "Linux and Open-Source Technologies",
  "Storage and Data Infrastructure",
  "Cybersecurity and Information Security",
  "Infrastructure Support and Managed Services",
  "Sales and Business Development",
  "Marketing",
  "Operations",
  "Other",
] as const;

const EXPERIENCE_OPTIONS = [
  "Fresher / Student",
  "0–2 Years",
  "2–5 Years",
  "5–10 Years",
  "10+ Years",
] as const;

const HIRING_STEPS = [
  {
    step: "01",
    label: "Step 1",
    title: "Apply",
    description: "Submit your application through our careers page.",
  },
  {
    step: "02",
    label: "Step 2",
    title: "Connect",
    description: "Get to know us through an initial conversation.",
  },
  {
    step: "03",
    label: "Step 3",
    title: "Assess",
    description: "Participate in role-specific discussions and assessments.",
  },
  {
    step: "04",
    label: "Step 4",
    title: "Join",
    description: "Take the next step in your professional journey with TIS Labs.",
  },
] as const;

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ACCEPTED_EXTENSIONS = [".pdf", ".docx"];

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

export function CareersContent() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");
  const [experience, setExperience] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [about, setAbout] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [activeWhy, setActiveWhy] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateAndSetFile = (file: File | undefined) => {
    setResumeError("");
    if (!file) return;

    const lower = file.name.toLowerCase();
    const validExt = ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setResumeFile(null);
      setResumeError("Unsupported format. Please upload a PDF or DOCX file.");
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      setResumeFile(null);
      setResumeError("File exceeds the 5 MB maximum size limit.");
      return;
    }

    setResumeFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateAndSetFile(file);
  };

  const scrollToForm = (prefillCountry?: string) => {
    if (prefillCountry) {
      setLocation(prefillCountry);
    }
    setSubmitted(false);
    const target = document.getElementById("apply-form");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    if (!fullName.trim() || !email.trim() || !phone.trim() || !area || !experience) {
      setFormError("Please complete all required fields marked with *.");
      return;
    }
    if (!resumeFile) {
      setResumeError("Please upload your resume (PDF or DOCX, max 5 MB).");
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setLocation("");
    setArea("");
    setExperience("");
    setPortfolioUrl("");
    setAbout("");
    setResumeFile(null);
    setResumeError("");
    setFormError("");
    setSubmitted(false);
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[480px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]"
        >
          <Image
            src="/images/careers/hero.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #040D19 0%, rgba(4,13,25,0.88) 34%, rgba(1,49,99,0.34) 100%)",
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-35"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-20 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <SectionEyebrow label="Careers" dark />
            <h1 className="text-[36px] sm:text-[48px] lg:text-[54px] font-medium leading-[1.06] tracking-[-0.035em] text-white">
              Build the technology behind tomorrow.
            </h1>
            <p className="mt-6 text-[16px] sm:text-[17.5px] leading-[1.6] text-slate-200/95">
              Work on meaningful infrastructure, solve complex technology
              challenges and grow alongside a team that is building what comes
              next.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. WHY TIS LABS? — Clean Interactive Photo Spotlight + Editorial Index */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Why TIS Labs?" />
            <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Good work. Meaningful challenges. Real growth.
            </h2>
            <div className="mt-4 space-y-2.5 text-[15.5px] sm:text-[16.5px] leading-[1.62] text-[#475569]">
              <p>
                At TIS Labs, we bring together people who are curious about
                technology, passionate about solving problems and willing to
                keep learning.
              </p>
              <p>
                Whether your expertise lies in engineering, infrastructure,
                cybersecurity or business, there is always something meaningful
                to build.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-md overflow-hidden border border-[#E2E8F0] bg-white">
            {/* Left Clean Crossfading Photograph (no cluttered overlay text) */}
            <div className="relative lg:col-span-5 min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] overflow-hidden bg-[#061527]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={WHY_CARDS[activeWhy].image}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={WHY_CARDS[activeWhy].image}
                    alt={WHY_CARDS[activeWhy].title}
                    fill
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Interactive 4-Row Editorial Index */}
            <div className="lg:col-span-7 divide-y divide-[#E2E8F0] border-t lg:border-t-0 lg:border-l border-[#E2E8F0] flex flex-col">
              {WHY_CARDS.map((card, idx) => {
                const isActive = idx === activeWhy;
                return (
                  <button
                    key={card.title}
                    type="button"
                    onMouseEnter={() => setActiveWhy(idx)}
                    onClick={() => setActiveWhy(idx)}
                    className={cn(
                      "relative flex-1 text-left px-7 sm:px-9 py-6 transition-colors cursor-pointer",
                      isActive ? "bg-[#F6F9FC]" : "hover:bg-[#FAFBFD]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="careers-why-bar"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#013163] to-[#00D4FF]"
                      />
                    )}
                    <div className="flex items-center justify-between gap-4 mb-1.5">
                      <span
                        className={cn(
                          "font-mono text-[11px] font-semibold tracking-[0.08em]",
                          isActive ? "text-[#0284C7]" : "text-slate-400"
                        )}
                      >
                        {card.index}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#64748B]">
                        {card.tag}
                      </span>
                    </div>
                    <h3
                      className={cn(
                        "text-[20px] sm:text-[21px] font-medium tracking-[-0.015em] transition-colors",
                        isActive ? "text-[#0A2540]" : "text-[#334155]"
                      )}
                    >
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.58] text-[#475569] max-w-xl">
                      {card.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR GLOBAL TEAM — Signature HPE-Style Country Map Silhouette Cards */}
      <section className="relative overflow-hidden bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 60% at 50% 60%, rgba(0, 212, 255, 0.1) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Our Global Team" dark />
            <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
              Different locations. One shared vision.
            </h2>
            <div className="mt-4 space-y-2.5 text-[15.5px] sm:text-[16.5px] leading-[1.62] text-slate-300/95">
              <p>
                Great technology is built by bringing different perspectives,
                experiences and ideas together. At TIS Labs, we believe in
                creating opportunities for talented people to collaborate,
                innovate and make an impact.
              </p>
              <p className="text-slate-300/80">
                Wherever you are, your next opportunity could start here.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COUNTRY_CARDS.map((country) => (
              <div
                key={country.id}
                onClick={() => scrollToForm(country.name)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    scrollToForm(country.name);
                  }
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-md border border-white/15 bg-[#0A1D33]/90 backdrop-blur-sm p-7 hover:border-[#00D4FF]/65 hover:-translate-y-1 hover:shadow-[0_24px_54px_-16px_rgba(0,212,255,0.28)] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
              >
                {/* Hover top accent line */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#0284C7] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />

                {/* Top row: Circular Country Flag + Official TIS Labs Logo */}
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div className="relative h-11 w-11 shrink-0 rounded-full overflow-hidden ring-2 ring-white/25 shadow-lg bg-white">
                    <Image
                      src={country.flag}
                      alt={`${country.name} flag`}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <TisLogo variant="light" layout="horizontal" size="sm" />
                </div>

                {/* Center: Glowing Gradient Country Silhouette Map */}
                <div className="relative flex items-center justify-center py-9 min-h-[210px]">
                  <div
                    aria-hidden="true"
                    className="shrink-0 transition-all duration-500 group-hover:scale-[1.07]"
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
                      filter: "drop-shadow(0 0 22px rgba(0, 212, 255, 0.25))",
                    }}
                  />
                </div>

                {/* Bottom Details + Explore CTA */}
                <div className="pt-5 border-t border-white/10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#00D4FF]/90 mb-1.5">
                    {country.roleCount}
                  </p>
                  <h3 className="text-[24px] font-medium tracking-[-0.02em] text-white">
                    {country.name}
                  </h3>
                  <p className="mt-1 text-[13px] text-slate-300/85">
                    {country.cities}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-white group-hover:text-[#00D4FF] transition-colors">
                    <span>Explore Opportunities</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. APPLICATION FORM */}
      <section
        id="apply-form"
        className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Intro */}
            <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <SectionEyebrow label="Application Form" />
              <h2 className="text-[30px] sm:text-[36px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Let&apos;s build something together.
              </h2>
              <p className="text-[15.5px] leading-[1.65] text-[#475569]">
                Interested in working with us? Share your details and tell us a
                little about yourself.
              </p>

              <div className="pt-5 border-t border-[#E2E8F0] space-y-2.5 text-[13.5px] text-[#334155]">
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#0284C7]">
                  Hiring Hubs
                </p>
                <p>India — Kolkata, Bengaluru, Mumbai, Delhi</p>
                <p>UAE — Dubai, Sharjah</p>
                <p>Singapore</p>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-8">
              <div className="rounded-md border border-[#E2E8F0] bg-[#FAFBFD] p-6 sm:p-9">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-10 text-center max-w-lg mx-auto"
                  >
                    <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#059669]/12 text-[#059669]">
                      <CheckCircle2 className="h-6 w-6" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-[22px] font-medium text-[#0A2540]">
                      Application Received
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[#475569]">
                      Thank you for your interest in TIS Labs. Your application
                      has been submitted successfully.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-7 inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#013163] hover:border-[#0284C7] transition-colors cursor-pointer"
                    >
                      Submit another application
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {formError && (
                      <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="full-name"
                          className="block text-[13px] font-medium text-[#0A2540] mb-1.5"
                        >
                          Full Name<span className="text-[#0284C7]">*</span>
                        </label>
                        <input
                          id="full-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[13px] font-medium text-[#0A2540] mb-1.5"
                        >
                          Email Address<span className="text-[#0284C7]">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-[13px] font-medium text-[#0A2540] mb-1.5"
                        >
                          Phone Number<span className="text-[#0284C7]">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="location"
                          className="block text-[13px] font-medium text-[#0A2540] mb-1.5"
                        >
                          Current Location
                        </label>
                        <input
                          id="location"
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="City, Country"
                          className="w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="area"
                          className="block text-[13px] font-medium text-[#0A2540] mb-1.5"
                        >
                          Area of Interest<span className="text-[#0284C7]">*</span>
                        </label>
                        <select
                          id="area"
                          required
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          className="w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A2540] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 cursor-pointer"
                        >
                          <option value="">Select an area of interest</option>
                          {AREA_OF_INTEREST_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="experience"
                          className="block text-[13px] font-medium text-[#0A2540] mb-1.5"
                        >
                          Years of Experience<span className="text-[#0284C7]">*</span>
                        </label>
                        <select
                          id="experience"
                          required
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          className="w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A2540] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 cursor-pointer"
                        >
                          <option value="">Select experience level</option>
                          {EXPERIENCE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="portfolio"
                        className="block text-[13px] font-medium text-[#0A2540] mb-1.5"
                      >
                        LinkedIn / Portfolio URL
                      </label>
                      <input
                        id="portfolio"
                        type="url"
                        value={portfolioUrl}
                        onChange={(e) => setPortfolioUrl(e.target.value)}
                        placeholder="https://linkedin.com/in/yourprofile"
                        className="w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                      />
                    </div>

                    {/* Drag & Drop Resume Upload */}
                    <div>
                      <label className="block text-[13px] font-medium text-[#0A2540] mb-1.5">
                        Upload Your Resume<span className="text-[#0284C7]">*</span>
                      </label>
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragging(true);
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            fileInputRef.current?.click();
                          }
                        }}
                        className={cn(
                          "rounded-sm border border-dashed px-5 py-6 text-center transition-colors cursor-pointer",
                          isDragging
                            ? "border-[#0284C7] bg-[#0284C7]/6"
                            : resumeError
                              ? "border-red-400 bg-red-50/40"
                              : "border-[#94A3B8] bg-white hover:border-[#0284C7]"
                        )}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,.docx"
                          className="hidden"
                          onChange={(e) =>
                            validateAndSetFile(e.target.files?.[0])
                          }
                        />
                        {resumeFile ? (
                          <div className="inline-flex items-center gap-3 text-[13.5px] text-[#0A2540]">
                            <FileText className="h-4 w-4 text-[#0284C7]" />
                            <span className="font-medium">{resumeFile.name}</span>
                            <span className="font-mono text-[11px] text-slate-500">
                              ({(resumeFile.size / 1024 / 1024).toFixed(2)} MB)
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setResumeFile(null);
                                if (fileInputRef.current) fileInputRef.current.value = "";
                              }}
                              aria-label="Remove resume"
                              className="p-0.5 text-slate-400 hover:text-red-600 cursor-pointer"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <Upload className="h-5 w-5 text-[#0284C7] mx-auto mb-1.5" strokeWidth={1.75} />
                            <p className="text-[14px] font-medium text-[#0A2540]">
                              Click to upload or drag and drop your resume.
                            </p>
                            <p className="text-[12px] text-[#64748B]">
                              Supported Formats: PDF or DOCX, maximum 5 MB.
                            </p>
                          </div>
                        )}
                      </div>
                      {resumeError && (
                        <p className="mt-1.5 text-[12.5px] text-red-600">
                          {resumeError}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="about"
                        className="block text-[13px] font-medium text-[#0A2540] mb-1.5"
                      >
                        Tell Us About Yourself
                      </label>
                      <textarea
                        id="about"
                        rows={4}
                        value={about}
                        onChange={(e) => setAbout(e.target.value)}
                        placeholder="Tell us about your skills, experience and what interests you about TIS Labs."
                        className="w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 resize-y"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer"
                      >
                        <span>Submit Application</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHAT HAPPENS NEXT? */}
      <section className="bg-[#FAFBFD] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="What Happens Next?" />
            <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              A simple hiring process.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2E8F0] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            {HIRING_STEPS.map((item, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={cn(
                    "relative text-left p-7 flex flex-col justify-between min-h-[195px] transition-colors cursor-pointer",
                    isActive ? "bg-[#061527] text-white" : "hover:bg-[#F6F9FC]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="careers-step-top"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                    />
                  )}
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-[11px] font-semibold tracking-[0.08em]",
                        isActive ? "text-[#00D4FF]" : "text-[#0284C7]"
                      )}
                    >
                      {item.label}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[10px]",
                        isActive ? "text-slate-400" : "text-slate-400"
                      )}
                    >
                      {item.step}
                    </span>
                  </div>
                  <div className="mt-7">
                    <h3
                      className={cn(
                        "text-[21px] font-medium tracking-[-0.02em]",
                        isActive ? "text-white" : "text-[#0A2540]"
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-[14px] leading-[1.58]",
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

          <p className="mt-5 text-[13px] text-[#64748B]">
            Our hiring process may vary depending on the role and its
            requirements.
          </p>
        </div>
      </section>

      {/* 6. FINAL CTA SECTION */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[420px] flex items-center">
        <Image
          src="/images/careers/cta-careers.jpg"
          alt="Collaborating engineers building enterprise infrastructure"
          fill
          sizes="100vw"
          className="object-cover object-center scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(108deg, rgba(4, 13, 25, 0.94) 0%, rgba(1, 49, 99, 0.78) 54%, rgba(4, 13, 25, 0.88) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-30"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <SectionEyebrow label="Careers at TIS Labs" dark />
              <h2 className="text-[36px] sm:text-[48px] font-medium leading-[1.06] tracking-[-0.035em] text-white max-w-[16ch]">
                Your next chapter starts here.
              </h2>
              <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.6] text-slate-200/90 max-w-xl">
                We are always interested in meeting people who want to learn,
                build and make a difference.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-[14.5px] font-medium text-[#040D19] hover:bg-[#E2E8F0] transition-colors shadow-xl cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
