"use client";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  FileText,
  MessageSquare,
  Rocket,
  Send,
  TrendingUp,
  Upload,
  Users,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { CareersHeroCanvas } from "@/components/careers/CareersHeroCanvas";
import {
  IndiaFlagCircle,
  SingaporeFlagCircle,
  UaeFlagCircle,
} from "@/components/careers/CountryFlags";
import { TisLogo } from "@/components/brand/TisLogo";
import { cn } from "@/lib/utils";

const WHY_CARDS: {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Work with Emerging Technology",
    description:
      "Get exposure to AI infrastructure, high-performance computing, cloud, security and enterprise technologies.",
    image: "/images/careers/why-tech.jpg",
    icon: Cpu,
  },
  {
    title: "Keep Growing",
    description:
      "Develop your skills through hands-on experience and challenging projects.",
    image: "/images/careers/why-grow.jpg",
    icon: TrendingUp,
  },
  {
    title: "Work Together",
    description:
      "Be part of a collaborative team where ideas, initiative and problem-solving matter.",
    image: "/images/careers/why-together.jpg",
    icon: Users,
  },
  {
    title: "Make an Impact",
    description:
      "Work on technology solutions that help organisations achieve more.",
    image: "/images/careers/why-impact.jpg",
    icon: Zap,
  },
];

const COUNTRY_CARDS = [
  {
    id: "india",
    name: "India",
    image: "/images/careers/country-india.jpg",
    Flag: IndiaFlagCircle,
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    image: "/images/careers/country-uae.jpg",
    Flag: UaeFlagCircle,
  },
  {
    id: "singapore",
    name: "Singapore",
    image: "/images/careers/country-singapore.jpg",
    Flag: SingaporeFlagCircle,
  },
] as const;

const AREAS_OF_INTEREST = [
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

const HIRING_STEPS: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Apply",
    description: "Submit your application through our careers page.",
    icon: Send,
  },
  {
    title: "Connect",
    description: "Get to know us through an initial conversation.",
    icon: MessageSquare,
  },
  {
    title: "Assess",
    description: "Participate in role-specific discussions and assessments.",
    icon: ClipboardCheck,
  },
  {
    title: "Join",
    description: "Take the next step in your professional journey with TIS Labs.",
    icon: Rocket,
  },
];

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTS = [".pdf", ".docx"];

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function SectionEyebrow({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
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

export function CareersContent() {
  const heroRef = useRef<HTMLElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);

  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [interest, setInterest] = useState("");
  const [experience, setExperience] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [about, setAbout] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const scrollToApply = (preselectedLocation?: string) => {
    if (preselectedLocation) {
      setLocation(preselectedLocation);
    }
    const el = document.getElementById("apply");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const validateAndSetResume = (file: File | null) => {
    setResumeError("");
    if (!file) {
      setResume(null);
      return;
    }
    const lower = file.name.toLowerCase();
    const validExt = ALLOWED_EXTS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setResume(null);
      setResumeError("Supported Formats: PDF or DOCX, maximum 5 MB.");
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setResume(null);
      setResumeError("Supported Formats: PDF or DOCX, maximum 5 MB.");
      return;
    }
    setResume(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] ?? null;
    validateAndSetResume(file);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!resume) {
      setResumeError("Supported Formats: PDF or DOCX, maximum 5 MB.");
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 550);
  };

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative mt-16 overflow-hidden bg-[#061527] text-white border-b border-white/10 min-h-[calc(100svh-4rem)] lg:max-h-[680px] flex items-center"
      >
        {/* Dynamic mesh gradients */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.12, 1], opacity: [0.65, 0.95, 0.65] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-[4%] h-[480px] w-[520px] rounded-full bg-[#00D4FF]/18 blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1.05, 0.95, 1.05], opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 left-[8%] h-[420px] w-[460px] rounded-full bg-[#31337C]/40 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-35"
        />

        {/* Kinetic Constellation & Orbit Canvas */}
        <CareersHeroCanvas />

        <motion.div
          style={{ y: heroParallaxY, opacity: heroOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8"
            >
              <SectionEyebrow label="Careers" dark />
              <h1 className="font-display text-[38px] sm:text-[54px] lg:text-[64px] font-bold leading-[1.05] tracking-[-0.03em] text-white">
                Build the technology behind tomorrow.
              </h1>
              <p className="mt-6 max-w-2xl text-[17px] sm:text-[19px] leading-[1.6] text-slate-200/95">
                Work on meaningful infrastructure, solve complex technology
                challenges and grow alongside a team that is building what comes
                next.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToApply()}
                  className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3 text-[15px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_8px_22px_-6px_rgba(2,132,199,0.55)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </button>
                <a
                  href="#global-team"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-sm px-6 py-3 text-[15px] font-medium text-white hover:bg-white/20 transition-colors"
                >
                  Explore Opportunities
                </a>
              </div>
            </motion.div>

            {/* Right: Floating Circular Brand & Country Emblem Constellation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:flex lg:col-span-4 items-center justify-center relative h-[320px]"
            >
              {/* Spinning dashed rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                className="absolute h-[260px] w-[260px] rounded-full border border-dashed border-[#00D4FF]/25"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                className="absolute h-[190px] w-[190px] rounded-full border border-white/15"
              />

              {/* Central glowing TIS Labs symbol hub */}
              <motion.div
                animate={{ scale: [1, 1.32], opacity: [0.45, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
                className="absolute h-28 w-28 rounded-full border border-[#00D4FF]/60"
              />
              <div
                className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-[#00D4FF]/55 shadow-[0_0_60px_-8px_rgba(0,212,255,0.55)]"
                style={{
                  background:
                    "radial-gradient(circle at 30% 25%, #00527A 0%, #013163 65%, #0A2540 100%)",
                }}
              >
                <TisLogo variant="light" layout="symbol" size="md" />
              </div>

              {/* 3 Orbiting Circular Country Flags */}
              {[
                { Flag: IndiaFlagCircle, className: "top-2 left-1/2 -translate-x-1/2", delay: 0 },
                { Flag: UaeFlagCircle, className: "bottom-7 left-7", delay: 0.7 },
                { Flag: SingaporeFlagCircle, className: "bottom-7 right-7", delay: 1.4 },
              ].map(({ Flag, className, delay }, idx) => (
                <motion.div
                  key={idx}
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay }}
                  className={cn(
                    "absolute z-20 rounded-full p-1 bg-[#0A2540]/85 border border-white/25 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.55)] backdrop-blur-sm",
                    className
                  )}
                >
                  <Flag className="h-11 w-11" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 2. WHY TIS LABS? */}
      <section className="relative bg-white border-b border-[#E2E8F0] py-14 sm:py-16 lg:min-h-[calc(100svh-4rem)] lg:max-h-[720px] flex items-center">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9"
          >
            <div className="max-w-2xl">
              <SectionEyebrow label="Why TIS Labs?" />
              <h2 className="font-display text-[30px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0A2540]">
                Good work. Meaningful challenges. Real growth.
              </h2>
            </div>
            <p className="max-w-xl text-[15px] sm:text-[15.5px] leading-[1.6] text-[#475569]">
              At TIS Labs, we bring together people who are curious about
              technology, passionate about solving problems and willing to keep
              learning. Whether your expertise lies in engineering,
              infrastructure, cybersecurity or business, there is always
              something meaningful to build.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHY_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    delay: idx * 0.08,
                    duration: 0.48,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#061527] min-h-[300px] sm:min-h-[325px] flex flex-col justify-end shadow-[0_18px_40px_-20px_rgba(1,49,99,0.28)]"
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#061527]/96 via-[#013163]/65 to-[#0A2540]/20"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />

                  <div className="relative z-10 p-5 sm:p-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/12 text-[#00D4FF] backdrop-blur-md border border-white/20 mb-4 group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-display text-[19px] font-bold leading-[1.2] tracking-[-0.015em] text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.52] text-slate-200/92">
                      {card.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR GLOBAL TEAM — HPE Careers-Inspired Country Cards */}
      <section
        id="global-team"
        className="relative overflow-hidden bg-[#F6F9FC] border-b border-[#E2E8F0] py-14 sm:py-16 lg:min-h-[calc(100svh-4rem)] lg:max-h-[720px] flex items-center scroll-mt-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[6%] h-[360px] w-[360px] rounded-full bg-[#0284C7]/10 blur-[100px]"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9"
          >
            <div className="max-w-2xl">
              <SectionEyebrow label="Our Global Team" />
              <h2 className="font-display text-[30px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0A2540]">
                Different locations. One shared vision.
              </h2>
            </div>
            <p className="max-w-xl text-[15px] sm:text-[15.5px] leading-[1.6] text-[#475569]">
              Great technology is built by bringing different perspectives,
              experiences and ideas together. At TIS Labs, we believe in
              creating opportunities for talented people to collaborate,
              innovate and make an impact. Wherever you are, your next
              opportunity could start here.
            </p>
          </motion.div>

          {/* 3 Country Cards — horizontal on desktop, vertical on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COUNTRY_CARDS.map(({ id, name, image, Flag }, idx) => (
              <motion.button
                key={id}
                type="button"
                onClick={() => scrollToApply(name)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: idx * 0.1,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#061527] text-left h-[340px] sm:h-[360px] flex flex-col justify-between p-6 sm:p-7 shadow-[0_22px_50px_-22px_rgba(1,49,99,0.34)] hover:border-[#00D4FF]/60 hover:shadow-[0_28px_60px_-20px_rgba(2,132,199,0.42)] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
              >
                {/* Full-bleed country photo */}
                <Image
                  src={image}
                  alt={name}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                />
                {/* Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061527]/95 via-[#013163]/55 to-[#061527]/45 group-hover:via-[#013163]/45 transition-colors duration-300"
                />
                {/* Animated top cyan shine */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500"
                />

                {/* Top row: Circular Country Flag + Official TIS Labs Logo */}
                <div className="relative z-10 flex items-center justify-between gap-4 w-full">
                  <div className="flex items-center gap-3">
                    <motion.div
                      whileHover={{ rotate: [0, -6, 6, 0] }}
                      transition={{ duration: 0.45 }}
                      className="rounded-full p-1 bg-white/15 backdrop-blur-md border border-white/30 shadow-lg"
                    >
                      <Flag className="h-12 w-12" />
                    </motion.div>
                  </div>

                  <div className="rounded-lg bg-[#0A2540]/65 backdrop-blur-md border border-white/20 px-3 py-1.5 shadow-sm">
                    <TisLogo variant="light" layout="horizontal" size="sm" />
                  </div>
                </div>

                {/* Bottom row: Country name + Explore Opportunities button */}
                <div className="relative z-10 w-full">
                  <h3 className="font-display text-[26px] sm:text-[28px] font-bold tracking-[-0.025em] text-white leading-tight">
                    {name}
                  </h3>

                  <span className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/20 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] group-hover:from-white group-hover:to-white group-hover:text-[#0A2540] transition-all">
                    <span>Explore Opportunities</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. APPLICATION FORM */}
      <section
        id="apply"
        className="relative bg-white border-b border-[#E2E8F0] py-14 sm:py-16 scroll-mt-16"
      >
        <div className="mx-auto max-w-4xl px-6 md:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="text-center max-w-2xl mx-auto mb-9"
          >
            <div className="flex justify-center">
              <SectionEyebrow label="Application Form" />
            </div>
            <h2 className="font-display text-[30px] sm:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0A2540]">
              Let&apos;s build something together.
            </h2>
            <p className="mt-3 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#475569]">
              Interested in working with us? Share your details and tell us a
              little about yourself.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_-24px_rgba(1,49,99,0.18)]"
          >
            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
            />

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="p-10 sm:p-14 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.1 }}
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#059669]/12 text-[#059669] mb-5"
                  >
                    <CheckCircle2 className="h-9 w-9" strokeWidth={1.75} />
                  </motion.div>
                  <p className="font-display text-[20px] sm:text-[22px] font-bold text-[#0A2540] max-w-lg mx-auto leading-snug">
                    Thank you for your interest in TIS Labs. Your application
                    has been submitted successfully.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="p-6 sm:p-9 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="block text-[13.5px] font-semibold text-[#0A2540] mb-1.5"
                      >
                        Full Name<span className="text-[#0284C7]">*</span>
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3.5 py-2.5 text-[14.5px] text-[#0A2540] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[13.5px] font-semibold text-[#0A2540] mb-1.5"
                      >
                        Email Address<span className="text-[#0284C7]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3.5 py-2.5 text-[14.5px] text-[#0A2540] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[13.5px] font-semibold text-[#0A2540] mb-1.5"
                      >
                        Phone Number<span className="text-[#0284C7]">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3.5 py-2.5 text-[14.5px] text-[#0A2540] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="location"
                        className="block text-[13.5px] font-semibold text-[#0A2540] mb-1.5"
                      >
                        Current Location
                      </label>
                      <input
                        id="location"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3.5 py-2.5 text-[14.5px] text-[#0A2540] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="area-of-interest"
                        className="block text-[13.5px] font-semibold text-[#0A2540] mb-1.5"
                      >
                        Area of Interest<span className="text-[#0284C7]">*</span>
                      </label>
                      <select
                        id="area-of-interest"
                        required
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3.5 py-2.5 text-[14.5px] text-[#0A2540] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 transition-all"
                      >
                        <option value="" disabled>
                          Select an option
                        </option>
                        {AREAS_OF_INTEREST.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="experience"
                        className="block text-[13.5px] font-semibold text-[#0A2540] mb-1.5"
                      >
                        Years of Experience
                        <span className="text-[#0284C7]">*</span>
                      </label>
                      <select
                        id="experience"
                        required
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3.5 py-2.5 text-[14.5px] text-[#0A2540] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 transition-all"
                      >
                        <option value="" disabled>
                          Select an option
                        </option>
                        {EXPERIENCE_OPTIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="portfolio"
                      className="block text-[13.5px] font-semibold text-[#0A2540] mb-1.5"
                    >
                      LinkedIn / Portfolio URL
                    </label>
                    <input
                      id="portfolio"
                      type="url"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3.5 py-2.5 text-[14.5px] text-[#0A2540] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 transition-all"
                    />
                  </div>

                  {/* Drag-and-Drop Resume Upload */}
                  <div>
                    <label
                      htmlFor="resume-upload"
                      className="block text-[13.5px] font-semibold text-[#0A2540] mb-1.5"
                    >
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
                        "relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-7 text-center transition-all cursor-pointer",
                        isDragging
                          ? "border-[#0284C7] bg-[#0284C7]/6"
                          : resume
                            ? "border-[#059669]/50 bg-[#059669]/[0.04]"
                            : "border-[#CBD5E1] bg-[#FAFBFD] hover:border-[#0284C7]/65 hover:bg-[#F6F9FC]"
                      )}
                    >
                      <input
                        ref={fileInputRef}
                        id="resume-upload"
                        type="file"
                        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={(e) =>
                          validateAndSetResume(e.target.files?.[0] ?? null)
                        }
                        className="sr-only"
                      />

                      {resume ? (
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#059669]/12 text-[#059669]">
                            <FileText className="h-5 w-5" strokeWidth={1.75} />
                          </span>
                          <div className="text-left">
                            <p className="text-[14px] font-semibold text-[#0A2540]">
                              {resume.name}
                            </p>
                            <p className="text-[12.5px] text-[#475569]">
                              {formatBytes(resume.size)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setResume(null);
                              if (fileInputRef.current) {
                                fileInputRef.current.value = "";
                              }
                            }}
                            aria-label="Remove resume"
                            className="ml-2 rounded-full p-1.5 text-[#475569] hover:bg-white hover:text-[#0A2540] cursor-pointer"
                          >
                            <X className="h-4 w-4" strokeWidth={1.75} />
                          </button>
                        </div>
                      ) : (
                        <>
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#013163] to-[#0284C7] text-white shadow-sm mb-3">
                            <Upload className="h-5 w-5" strokeWidth={1.75} />
                          </span>
                          <p className="text-[14.5px] font-semibold text-[#0A2540]">
                            Click to upload or drag and drop your resume.
                          </p>
                          <p className="mt-1 text-[13px] text-[#475569]">
                            Supported Formats: PDF or DOCX, maximum 5 MB.
                          </p>
                        </>
                      )}
                    </div>
                    {resumeError && (
                      <p className="mt-1.5 text-[13px] font-medium text-[#D97706]">
                        {resumeError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="about"
                      className="block text-[13.5px] font-semibold text-[#0A2540] mb-1.5"
                    >
                      Tell Us About Yourself
                    </label>
                    <textarea
                      id="about"
                      rows={4}
                      value={about}
                      onChange={(e) => setAbout(e.target.value)}
                      placeholder="Tell us about your skills, experience and what interests you about TIS Labs."
                      className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3.5 py-2.5 text-[14.5px] text-[#0A2540] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 transition-all resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-8 py-3 text-[15px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-[#0A2540] hover:to-[#013163] disabled:opacity-70 transition-all cursor-pointer"
                    >
                      <span>Submit Application</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                      />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 5. WHAT HAPPENS NEXT? — Animated Horizontal Process Rail */}
      <section className="relative bg-[#F6F9FC] border-b border-[#E2E8F0] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <div className="flex justify-center">
              <SectionEyebrow label="What Happens Next?" />
            </div>
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0A2540]">
              A simple hiring process.
            </h2>
          </motion.div>

          <div className="relative">
            {/* Animated connecting rail line (desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-8 left-[12%] right-[12%] h-[2px] bg-[#CBD5E1]/70 overflow-hidden rounded-full"
            >
              <motion.div
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
                className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#0284C7] to-transparent"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
              {HIRING_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isActive = idx === activeStep;
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.1, duration: 0.45 }}
                    onMouseEnter={() => setActiveStep(idx)}
                    className="group flex flex-col items-center text-center"
                  >
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      className={cn(
                        "relative flex h-16 w-16 items-center justify-center rounded-2xl border transition-all duration-300 mb-5",
                        isActive
                          ? "bg-gradient-to-br from-[#013163] to-[#0284C7] border-transparent text-white shadow-[0_14px_30px_-10px_rgba(2,132,199,0.5)]"
                          : "bg-white border-[#E2E8F0] text-[#013163] shadow-sm group-hover:border-[#0284C7]/60"
                      )}
                    >
                      <Icon className="h-7 w-7" strokeWidth={1.75} />
                    </motion.div>

                    <div className="w-full rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 h-full shadow-[0_12px_28px_-18px_rgba(1,49,99,0.12)] group-hover:border-[#0284C7]/45 transition-all">
                      <h3 className="font-display text-[19px] font-bold tracking-[-0.015em] text-[#0A2540]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.55] text-[#475569]">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <p className="mt-8 text-center text-[13.5px] leading-[1.5] text-[#475569]">
            Our hiring process may vary depending on the role and its
            requirements.
          </p>
        </div>
      </section>

      {/* 6. FINAL CTA SECTION */}
      <section className="relative overflow-hidden bg-[#061527] text-white py-16 sm:py-20">
        <Image
          src="/images/careers/cta-careers.jpg"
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
              "linear-gradient(125deg, rgba(6,21,39,0.92) 0%, rgba(1,49,99,0.82) 55%, rgba(27,28,94,0.88) 100%)",
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[520px] rounded-full bg-[#00D4FF]/15 blur-[110px]"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="relative z-10 mx-auto max-w-3xl px-6 md:px-8 text-center"
        >
          <h2 className="font-display text-[32px] sm:text-[44px] font-bold leading-[1.08] tracking-[-0.03em] text-white">
            Your next chapter starts here.
          </h2>
          <p className="mt-4 text-[16.5px] sm:text-[18px] leading-[1.6] text-slate-200/95">
            We are always interested in meeting people who want to learn, build
            and make a difference.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => scrollToApply()}
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-8 py-3.5 text-[15px] font-medium text-white ring-1 ring-inset ring-white/20 shadow-[0_8px_22px_-6px_rgba(2,132,199,0.55)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
