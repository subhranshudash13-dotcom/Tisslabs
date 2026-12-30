"use client";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Boxes,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Cpu,
  FileText,
  GraduationCap,
  HardDrive,
  Headphones,
  Layers,
  Mail,
  Network,
  Phone,
  Server,
  ShieldCheck,
  Terminal,
  Ticket,
  Upload,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { SupportPulseCanvas } from "@/components/support/SupportPulseCanvas";
import { cn } from "@/lib/utils";

const HELP_CARDS: {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  cta?: string;
}[] = [
  {
    title: "Technical Support",
    description:
      "Get assistance from experienced engineers to diagnose, troubleshoot and resolve technical issues across your IT infrastructure.",
    icon: Wrench,
    href: "#support-request",
  },
  {
    title: "Managed Infrastructure Support",
    description:
      "Access ongoing infrastructure management, monitoring and operational support through our managed services.",
    icon: Activity,
    href: "#support-services",
  },
  {
    title: "Product Support",
    description:
      "Find assistance for enterprise hardware, software, servers, storage and networking products.",
    icon: Boxes,
    href: "#support-request",
  },
  {
    title: "Resource Center",
    description:
      "Access technical articles, implementation guides, troubleshooting resources and case studies.",
    icon: BookOpen,
    href: "/#resources",
    cta: "Visit Resource Center",
  },
];

const SUPPORTED_ENV: { label: string; icon: LucideIcon }[] = [
  { label: "High-performance computing and AI infrastructure", icon: Cpu },
  { label: "Servers and enterprise computing", icon: Server },
  { label: "Storage and parallel file systems", icon: HardDrive },
  { label: "Networking infrastructure", icon: Network },
  { label: "Private cloud and virtualization", icon: Cloud },
  { label: "Linux and open-source infrastructure", icon: Terminal },
  { label: "Data center infrastructure", icon: Layers },
  { label: "Information security", icon: ShieldCheck },
];

const SUPPORT_CATEGORIES = [
  "Hardware Support",
  "Software Support",
  "HPC and AI Infrastructure",
  "Storage Support",
  "Networking Support",
  "Cloud and Virtualization Support",
  "Linux and Open Source Support",
  "Managed Services",
  "Other",
] as const;

const ISSUE_SEVERITIES = [
  { label: "Critical – Major service disruption", dot: "bg-red-500" },
  { label: "High – Significant operational impact", dot: "bg-[#D97706]" },
  { label: "Medium – Limited operational impact", dot: "bg-[#0284C7]" },
  { label: "Low – General assistance or technical query", dot: "bg-[#059669]" },
] as const;

const CHECKLIST_ITEMS = [
  "Product name and model",
  "Serial number",
  "Operating system and version",
  "Software or firmware version",
  "Description of the issue",
  "Error messages",
  "Troubleshooting steps already performed",
  "Relevant logs or screenshots",
  "Business impact of the issue",
] as const;

interface SupportServiceTab {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  icon: LucideIcon;
  tiers?: boolean;
}

const SUPPORT_SERVICE_TABS: SupportServiceTab[] = [
  {
    id: "noc",
    tabLabel: "24×7 NOC",
    title: "24×7 Network Operations Center (NOC)",
    description:
      "Our NOC team provides continuous monitoring and management of enterprise infrastructure, helping organizations identify potential issues and maintain operational stability.",
    items: [
      "Infrastructure monitoring and alerting",
      "Incident detection and escalation",
      "Network and system monitoring",
      "Performance reporting",
      "Proactive infrastructure management",
    ],
    image: "/images/support/noc-fiber.jpg",
    icon: Activity,
  },
  {
    id: "technical",
    tabLabel: "Technical Support",
    title: "Technical Support",
    description:
      "Our multi-level technical support model ensures that issues are directed to engineers with the appropriate expertise.",
    items: [
      "Tier 1: Basic troubleshooting and end-user assistance",
      "Tier 2: Advanced troubleshooting and configuration",
      "Tier 3: Complex technical issues and vendor escalations",
    ],
    image: "/images/support/tech-support.jpg",
    icon: Headphones,
    tiers: true,
  },
  {
    id: "managed",
    tabLabel: "Managed Services",
    title: "Managed Services",
    description:
      "We provide ongoing management and maintenance of enterprise IT environments, allowing internal teams to focus on strategic business priorities.",
    items: [
      "Infrastructure management",
      "Network management",
      "Database administration",
      "Security management",
      "Preventive maintenance",
    ],
    image: "/images/support/managed-hardware.jpg",
    icon: Server,
  },
  {
    id: "training",
    tabLabel: "Training Services",
    title: "Training Services",
    description:
      "We provide customized training programs to help IT teams develop the knowledge and practical skills required to manage enterprise infrastructure.",
    items: [
      "Linux and open-source technologies",
      "Cloud and virtualization",
      "Servers and networking",
      "Storage infrastructure",
      "Information security",
    ],
    image: "/images/support/network-switch.jpg",
    icon: GraduationCap,
  },
];

const HELPDESK_POINTS = [
  "Submit a new support ticket",
  "Receive a unique ticket number",
  "Track existing support requests",
  "View responses from support engineers",
  "Access your previous support request history",
] as const;

const RESOURCE_CARDS = [
  {
    title: "Articles",
    description:
      "Explore technical insights, best practices and industry developments.",
    image: "/images/support/res-articles.jpg",
    imageAlt: "Author writing technical insights and articles",
  },
  {
    title: "Guides",
    description:
      "Access practical implementation, configuration and infrastructure management guides.",
    image: "/images/support/res-guides.jpg",
    imageAlt: "Engineers reviewing practical implementation guides and documentation",
  },
  {
    title: "Case Studies",
    description:
      "Discover how organizations have implemented enterprise infrastructure with TIS Labs.",
    image: "/images/support/res-case-studies.jpg",
    imageAlt: "Enterprise team briefing on infrastructure implementation outcomes",
  },
] as const;

const FAQS = [
  {
    q: "How do I raise a technical support request?",
    a: "You can submit a request through the TIS Labs Helpdesk or use the support request form on this page.",
  },
  {
    q: "How can I track my existing support ticket?",
    a: "Use your registered email address and ticket number to access your request through the helpdesk.",
  },
  {
    q: "Does TIS Labs provide 24×7 support?",
    a: "Yes. TIS Labs provides round-the-clock NOC and technical support services, subject to the applicable service agreement.",
  },
  {
    q: "Can TIS Labs support infrastructure deployed by another vendor?",
    a: "Support can be evaluated based on the technologies, infrastructure environment and required scope of services.",
  },
  {
    q: "Where can I access product documentation?",
    a: "You can explore our Resource Center or contact our support team for relevant technical assistance.",
  },
  {
    q: "What happens if my issue requires vendor intervention?",
    a: "Our engineers coordinate technical escalations with the relevant technology vendor wherever applicable.",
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

export function CustomerSupportContent() {
  const fileRef = useRef<HTMLInputElement | null>(null);

  // Support Request Form
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [product, setProduct] = useState("");
  const [severity, setSeverity] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Interactive Tabs / Accordions
  const [activeEnvIdx, setActiveEnvIdx] = useState(0);
  const [serviceTab, setServiceTab] = useState(SUPPORT_SERVICE_TABS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showStatusCheck, setShowStatusCheck] = useState(false);
  const [statusEmail, setStatusEmail] = useState("");
  const [statusTicket, setStatusTicket] = useState("");
  const [statusChecked, setStatusChecked] = useState(false);

  const activeService =
    SUPPORT_SERVICE_TABS.find((t) => t.id === serviceTab) ??
    SUPPORT_SERVICE_TABS[0];

  const activeSeverityDot = ISSUE_SEVERITIES.find(
    (s) => s.label === severity
  )?.dot;

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files?.[0] ?? null;
    if (f) setAttachment(f);
  };

  const handleRequestSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="overflow-x-clip">
      {/* 1. HOW CAN WE HELP? (Refined Light Stripe-Inspired Hero + 4 Cards in One Fold) */}
      <section className="relative mt-16 overflow-hidden bg-white text-[#0A2540] border-b border-[#E2E8F0] py-10 sm:py-12 lg:min-h-[calc(100svh-4rem)] lg:max-h-[670px] flex items-center">
        {/* Soft atmospheric brand mesh glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 88% 12%, rgba(0, 212, 255, 0.13) 0%, transparent 65%), radial-gradient(ellipse 55% 60% at 10% 88%, rgba(1, 49, 99, 0.06) 0%, transparent 65%)",
          }}
        />
        {/* Crisp ultra-subtle architectural dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(1, 49, 99, 0.16) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.12) 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.12) 100%)",
          }}
        />
        <SupportPulseCanvas variant="light" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9 lg:mb-11"
          >
            <div className="max-w-2xl">
              <SectionEyebrow label="Customer Support" />
              <h1 className="font-display text-[38px] sm:text-[52px] lg:text-[60px] font-bold leading-[1.04] tracking-[-0.035em] text-[#0A2540]">
                How can we help?
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-end">
              <button
                type="button"
                onClick={() => scrollToSection("support-request")}
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer"
              >
                <span>Submit a Support Request</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("support-services")}
                className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-[14px] font-medium text-[#0A2540] hover:border-[#0284C7] hover:text-[#013163] transition-colors cursor-pointer"
              >
                Explore Support Services
              </button>
            </div>
          </motion.div>

          {/* Architectural Unified 4-Column Light Bento Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_-28px_rgba(10,37,64,0.16)] divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            {HELP_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: idx * 0.06,
                    duration: 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col justify-between p-6 sm:p-7 min-h-[250px] lg:min-h-[275px] bg-white hover:bg-[#F8FBFE] transition-colors duration-300"
                >
                  {/* Precision animated brand gradient top hairline */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />

                  {/* Subtle corner mesh wash on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#00D4FF]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="relative z-10">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F9FC] text-[#013163] shadow-[0_2px_6px_-2px_rgba(10,37,64,0.06)] group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white group-hover:shadow-[0_10px_22px_-8px_rgba(2,132,199,0.5)] transition-all duration-300 mb-6">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>

                    <h2 className="font-display text-[19px] font-bold leading-[1.22] tracking-[-0.015em] text-[#0A2540] group-hover:text-[#013163] transition-colors">
                      {card.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.58] text-[#475569]">
                      {card.description}
                    </p>
                  </div>

                  {card.cta && (
                    <div className="relative z-10 mt-6 pt-4 border-t border-[#E2E8F0]/80">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0284C7] hover:text-[#013163] transition-colors"
                      >
                        <span>{card.cta}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          strokeWidth={1.75}
                        />
                      </Link>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. SUPPORT ACROSS YOUR IT ENVIRONMENT — Flush Full-Width 4x2 Interactive Matrix */}
      <section className="relative bg-[#F6F9FC] border-b border-[#E2E8F0] py-14 sm:py-16 lg:min-h-[calc(100svh-4rem)] lg:max-h-[640px] flex items-center">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          {/* Pixel-Aligned Split Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10"
          >
            <div className="lg:col-span-6">
              <SectionEyebrow label="Environment Coverage" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0A2540]">
                Support across your IT environment
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-2.5 lg:pb-1">
              <p className="text-[15px] sm:text-[15.5px] leading-[1.58] text-[#475569]">
                TIS Labs supports organizations across a wide range of
                enterprise technologies, including:
              </p>
              <p className="text-[14.5px] leading-[1.58] text-[#334155]">
                Our engineers work across enterprise and open-source
                technologies to help customers maintain reliable, secure and
                high-performing infrastructure environments.
              </p>
            </div>
          </motion.div>

          {/* Flush, Full-Width 4x2 Hairline Architectural Matrix (zero misalignment, zero icons/emojis) */}
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_-28px_rgba(10,37,64,0.16)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 -mr-px -mb-px">
              {SUPPORTED_ENV.map((env, idx) => {
                const isActive = idx === activeEnvIdx;
                return (
                  <button
                    key={env.label}
                    type="button"
                    onMouseEnter={() => setActiveEnvIdx(idx)}
                    onFocus={() => setActiveEnvIdx(idx)}
                    onClick={() => setActiveEnvIdx(idx)}
                    aria-pressed={isActive}
                    className="group relative flex flex-col justify-between text-left min-h-[144px] sm:min-h-[156px] p-6 sm:p-7 border-r border-b border-[#E2E8F0] cursor-pointer focus:outline-none focus-visible:z-20 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0284C7] overflow-hidden"
                  >
                    {/* Fluid Shared-Element Luminous Brand Fill (no layout shift!) */}
                    {isActive && (
                      <motion.span
                        layoutId="env-active-tile"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-br from-[#013163] via-[#00527A] to-[#0284C7] z-0"
                      />
                    )}

                    {/* Delicate Cyan Radial Sheen on Active Tile */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#00D4FF]/28 blur-2xl z-0"
                      />
                    )}

                    {/* Top precision hairline indicator */}
                    <div className="relative z-10 flex items-center justify-between w-full">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-[2.5px] rounded-full transition-all duration-300",
                          isActive
                            ? "w-10 bg-[#00D4FF] shadow-[0_0_10px_rgba(0,212,255,0.85)]"
                            : "w-5 bg-[#CBD5E1] group-hover:w-8 group-hover:bg-[#0284C7]"
                        )}
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition-colors duration-300",
                          isActive
                            ? "bg-[#00D4FF]"
                            : "bg-[#E2E8F0] group-hover:bg-[#0284C7]"
                        )}
                      />
                    </div>

                    {/* Crisp Bottom-Aligned Title */}
                    <span
                      className={cn(
                        "relative z-10 font-display text-[17px] sm:text-[18px] font-semibold leading-[1.28] tracking-[-0.015em] transition-colors duration-200 mt-8",
                        isActive
                          ? "text-white"
                          : "text-[#0A2540] group-hover:text-[#013163]"
                      )}
                    >
                      {env.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SUBMIT A SUPPORT REQUEST + 4. WHAT INFORMATION SHOULD I PROVIDE? (Single-Fold) */}
      <section
        id="support-request"
        className="relative bg-white border-b border-[#E2E8F0] py-8 sm:py-9 lg:min-h-[calc(100svh-4rem)] lg:max-h-[670px] flex items-center scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
            <div className="max-w-xl">
              <SectionEyebrow label="Submit a Support Request" />
              <h2 className="font-display text-[26px] sm:text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0A2540]">
                Tell us about the issue you are experiencing.
              </h2>
            </div>
            <p className="max-w-md text-[13.5px] sm:text-[14px] leading-[1.5] text-[#475569] lg:text-right">
              Provide the following information so our support team can
              understand your requirement and direct it to the appropriate
              technical specialist.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Support Request Form — Compact 3-Column Single-Fold Grid */}
            <div className="lg:col-span-8 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_22px_54px_-24px_rgba(1,49,99,0.16)] flex flex-col">
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
              />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex-1 flex flex-col items-center justify-center p-10 text-center"
                  >
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#059669]/12 text-[#059669] mb-4">
                      <CheckCircle2 className="h-8 w-8" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-display text-[21px] font-bold text-[#0A2540]">
                      Support Request Form
                    </h3>
                    <p className="mt-2 text-[14px] text-[#475569] max-w-md mx-auto">
                      Support coverage, response times and resolution
                      commitments are subject to the applicable support
                      agreement.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-5 rounded-lg border border-[#E2E8F0] px-5 py-2 text-[13.5px] font-semibold text-[#013163] hover:border-[#0284C7] transition-colors cursor-pointer"
                    >
                      Submit a Support Request
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleRequestSubmit}
                    className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-3"
                  >
                    <h3 className="font-display text-[16.5px] font-bold text-[#0A2540] pb-2 border-b border-[#E2E8F0]">
                      Support Request Form
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div>
                        <label
                          htmlFor="sup-name"
                          className="block text-[12px] font-semibold text-[#0A2540] mb-1"
                        >
                          Full Name
                        </label>
                        <input
                          id="sup-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-1.5 text-[13.5px] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="sup-email"
                          className="block text-[12px] font-semibold text-[#0A2540] mb-1"
                        >
                          Work Email Address
                        </label>
                        <input
                          id="sup-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-1.5 text-[13.5px] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="sup-company"
                          className="block text-[12px] font-semibold text-[#0A2540] mb-1"
                        >
                          Company Name
                        </label>
                        <input
                          id="sup-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-1.5 text-[13.5px] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="sup-phone"
                          className="block text-[12px] font-semibold text-[#0A2540] mb-1"
                        >
                          Phone Number
                        </label>
                        <input
                          id="sup-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-1.5 text-[13.5px] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="sup-country"
                          className="block text-[12px] font-semibold text-[#0A2540] mb-1"
                        >
                          Country
                        </label>
                        <input
                          id="sup-country"
                          type="text"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-1.5 text-[13.5px] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="sup-category"
                          className="block text-[12px] font-semibold text-[#0A2540] mb-1"
                        >
                          Support Category
                        </label>
                        <select
                          id="sup-category"
                          required
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-1.5 text-[13.5px] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20"
                        >
                          <option value="" disabled>
                            Select category
                          </option>
                          {SUPPORT_CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="sup-product"
                          className="block text-[12px] font-semibold text-[#0A2540] mb-1"
                        >
                          Product or Technology
                        </label>
                        <input
                          id="sup-product"
                          type="text"
                          value={product}
                          onChange={(e) => setProduct(e.target.value)}
                          className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-1.5 text-[13.5px] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="sup-severity"
                          className="flex items-center gap-1.5 text-[12px] font-semibold text-[#0A2540] mb-1"
                        >
                          <span>Issue Severity</span>
                          {activeSeverityDot && (
                            <span
                              className={cn(
                                "h-2 w-2 rounded-full",
                                activeSeverityDot
                              )}
                            />
                          )}
                        </label>
                        <select
                          id="sup-severity"
                          required
                          value={severity}
                          onChange={(e) => setSeverity(e.target.value)}
                          className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-1.5 text-[13.5px] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20"
                        >
                          <option value="" disabled>
                            Select severity
                          </option>
                          {ISSUE_SEVERITIES.map((s) => (
                            <option key={s.label} value={s.label}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="sup-subject"
                          className="block text-[12px] font-semibold text-[#0A2540] mb-1"
                        >
                          Subject
                        </label>
                        <input
                          id="sup-subject"
                          type="text"
                          required
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-1.5 text-[13.5px] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
                      <div className="lg:col-span-2 flex flex-col">
                        <label
                          htmlFor="sup-desc"
                          className="block text-[12px] font-semibold text-[#0A2540] mb-1"
                        >
                          Description of the Issue
                        </label>
                        <textarea
                          id="sup-desc"
                          rows={2}
                          required
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          className="flex-1 w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-2 text-[13.5px] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 resize-none"
                        />
                      </div>

                      <div className="flex flex-col">
                        <label
                          htmlFor="sup-file"
                          className="block text-[12px] font-semibold text-[#0A2540] mb-1"
                        >
                          File Attachment
                        </label>
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                          }}
                          onDragLeave={() => setIsDragging(false)}
                          onDrop={handleDrop}
                          onClick={() => fileRef.current?.click()}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              fileRef.current?.click();
                            }
                          }}
                          className={cn(
                            "flex-1 flex flex-col items-center justify-center gap-1 rounded-lg border border-dashed px-3 py-2 cursor-pointer transition-colors text-center",
                            isDragging
                              ? "border-[#0284C7] bg-[#0284C7]/5"
                              : "border-[#CBD5E1] bg-[#FAFBFD] hover:border-[#0284C7]/60"
                          )}
                        >
                          <input
                            ref={fileRef}
                            id="sup-file"
                            type="file"
                            onChange={(e) =>
                              setAttachment(e.target.files?.[0] ?? null)
                            }
                            className="sr-only"
                          />
                          {attachment ? (
                            <div className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#0A2540] max-w-full">
                              <FileText className="h-3.5 w-3.5 text-[#0284C7] shrink-0" />
                              <span className="truncate">{attachment.name}</span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setAttachment(null);
                                  if (fileRef.current) fileRef.current.value = "";
                                }}
                                aria-label="Remove attachment"
                                className="p-0.5 text-[#475569] hover:text-[#0A2540] cursor-pointer shrink-0"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <>
                              <Upload
                                className="h-4 w-4 text-[#0284C7]"
                                strokeWidth={1.75}
                              />
                              <span className="text-[12px] text-[#475569]">
                                File Attachment
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <button
                        type="submit"
                        className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer"
                      >
                        <span>Submit Support Request</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                      </button>
                      <p className="text-[11.5px] leading-[1.4] text-[#475569] sm:text-right max-w-xs">
                        Support coverage, response times and resolution
                        commitments are subject to the applicable support
                        agreement.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* 4. What information should I provide? (Aligned Equal-Height Sidebar) */}
            <aside className="lg:col-span-4 flex flex-col gap-3">
              <div className="flex-1 rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-5 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-[16.5px] font-bold tracking-[-0.015em] text-[#0A2540]">
                    What information should I provide?
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#475569]">
                    To help our engineers diagnose your issue more effectively,
                    please include the following information wherever applicable:
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {CHECKLIST_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[12.5px] leading-[1.35] text-[#334155]"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-[#059669] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-3 pt-3 border-t border-[#E2E8F0] text-[12px] leading-[1.4] text-[#475569]">
                  Providing complete information helps reduce unnecessary
                  back-and-forth and enables faster troubleshooting.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-[#D97706]/30 bg-[#D97706]/[0.06] p-4">
                <AlertTriangle
                  className="h-4.5 w-4.5 text-[#D97706] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <p className="text-[13px] leading-[1.5] text-[#0A2540]">
                  Avoid sharing passwords, confidential credentials or sensitive
                  business information through the support form.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 5. SUPPORT SERVICES — Interactive Single-Fold Tab Showcase */}
      <section
        id="support-services"
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-14 sm:py-16 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div className="max-w-2xl">
              <SectionEyebrow label="Support Services" />
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
                Support Services
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F6F9FC] p-1">
              {SUPPORT_SERVICE_TABS.map((tab) => {
                const isActive = tab.id === serviceTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setServiceTab(tab.id)}
                    className={cn(
                      "relative px-4 py-2 rounded-lg font-display text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap",
                      isActive ? "text-white" : "text-[#475569] hover:text-[#013163]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="support-service-tab"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#061527] text-white shadow-[0_24px_56px_-22px_rgba(1,49,99,0.34)]"
            >
              <div className="relative lg:col-span-6 min-h-[260px] lg:min-h-[380px] overflow-hidden">
                <Image
                  src={activeService.image}
                  alt={activeService.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-transparent via-[#061527]/20 to-[#061527]/95"
                />
              </div>

              <div className="lg:col-span-6 p-7 sm:p-9 lg:p-10 flex flex-col justify-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 border border-white/20 text-[#00D4FF] mb-5">
                  <activeService.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="font-display text-[24px] sm:text-[28px] font-bold leading-[1.16] tracking-[-0.02em] text-white">
                  {activeService.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-slate-200/95">
                  {activeService.description}
                </p>

                {activeService.tiers ? (
                  <div className="mt-6 space-y-2.5">
                    {activeService.items.map((item, idx) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-[14px] text-white flex items-center gap-3"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-2 w-2 rounded-full shrink-0",
                            idx === 0
                              ? "bg-[#059669]"
                              : idx === 1
                                ? "bg-[#0284C7]"
                                : "bg-[#00D4FF]"
                          )}
                        />
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeService.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] text-slate-100"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] mt-2 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. ACCESS THE TIS LABS HELPDESK */}
      <section className="relative overflow-hidden bg-[#061527] text-white border-b border-white/10 py-14 sm:py-16">
        <Image
          src="/images/support/helpdesk-rack.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061527]/96 via-[#013163]/90 to-[#061527]/94"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <SectionEyebrow label="Helpdesk" dark />
              <h2 className="font-display text-[28px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.025em] text-white">
                Access the TIS Labs Helpdesk
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-slate-200/95">
                Manage your support requests through our dedicated support
                ticket system.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("support-request")}
                  className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/20 hover:from-white hover:to-white hover:text-[#0A2540] transition-all cursor-pointer"
                >
                  <Ticket className="h-4 w-4" strokeWidth={1.75} />
                  <span>Open Support Ticket</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowStatusCheck((v) => !v);
                    setStatusChecked(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-sm px-6 py-3 text-[14.5px] font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  Check Ticket Status
                </button>
              </div>

              <p className="mt-4 text-[13px] text-slate-300/90">
                A valid email address is required to submit a support request.
              </p>

              <AnimatePresence>
                {showStatusCheck && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      setStatusChecked(true);
                    }}
                    className="mt-5 overflow-hidden"
                  >
                    <div className="rounded-xl border border-white/20 bg-white/[0.08] backdrop-blur-md p-4 flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        required
                        placeholder="Work Email Address"
                        value={statusEmail}
                        onChange={(e) => setStatusEmail(e.target.value)}
                        className="flex-1 rounded-lg border border-white/20 bg-[#0A2540]/70 px-3 py-2 text-[13.5px] text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Ticket Number"
                        value={statusTicket}
                        onChange={(e) => setStatusTicket(e.target.value)}
                        className="sm:w-44 rounded-lg border border-white/20 bg-[#0A2540]/70 px-3 py-2 text-[13.5px] text-white placeholder:text-slate-400 focus:border-[#00D4FF] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2 text-[13.5px] font-medium text-white ring-1 ring-inset ring-white/20 hover:from-white hover:to-white hover:text-[#0A2540] transition-all cursor-pointer whitespace-nowrap"
                      >
                        Check Ticket Status
                      </button>
                    </div>
                    {statusChecked && (
                      <p className="mt-2 text-[13px] text-[#00D4FF]">
                        Use your registered email address and ticket number to
                        access your request through the helpdesk.
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Animated Helpdesk Flow Steps */}
            <div className="lg:col-span-6 space-y-3">
              {HELPDESK_POINTS.map((point, idx) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                  className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-md px-5 py-4 hover:border-[#00D4FF]/55 hover:bg-white/[0.1] transition-all"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0284C7]/30 border border-[#00D4FF]/45 text-[#00D4FF]">
                    <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span className="text-[14.5px] text-white">{point}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TECHNICAL RESOURCES — Architectural 3-Column Editorial Deck (no cheap icon boxes) */}
      <section className="bg-white border-b border-[#E2E8F0] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technical Resources" />
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
                Technical Resources
              </h2>
              <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#475569]">
                Find the information you need to manage, maintain and optimize
                your infrastructure.
              </p>
            </div>
            <Link
              href="/#resources"
              className="group shrink-0 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
            >
              <span>Visit Resource Center</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESOURCE_CARDS.map((res) => (
              <Link
                key={res.title}
                href="/#resources"
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_18px_46px_-24px_rgba(10,37,64,0.16)] hover:border-[#0284C7]/55 hover:-translate-y-1 hover:shadow-[0_24px_56px_-22px_rgba(1,49,99,0.24)] transition-all duration-300"
              >
                {/* Sliding brand gradient top bar */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 z-20 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />

                {/* Full-bleed crisp unique photography */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A2540]">
                  <Image
                    src={res.image}
                    alt={res.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#061527]/35 via-transparent to-transparent"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-[20px] font-bold tracking-[-0.015em] text-[#0A2540] group-hover:text-[#013163] transition-colors">
                      {res.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.58] text-[#475569]">
                      {res.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E2E8F0]/80 flex items-center justify-between text-[#0284C7] group-hover:text-[#013163] transition-colors">
                    <span className="h-[2px] w-8 rounded-full bg-[#E2E8F0] group-hover:w-14 group-hover:bg-gradient-to-r group-hover:from-[#013163] group-hover:to-[#00D4FF] transition-all duration-300" />
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section
        id="faqs"
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-14 sm:py-16 scroll-mt-16"
      >
        <div className="mx-auto max-w-4xl px-6 md:px-8">
          <div className="text-center mb-9">
            <div className="flex justify-center">
              <SectionEyebrow label="FAQs" />
            </div>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={cn(
                    "overflow-hidden rounded-xl border bg-white transition-colors",
                    isOpen ? "border-[#0284C7]/55 shadow-sm" : "border-[#E2E8F0]"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-[15.5px] sm:text-[16px] font-semibold text-[#0A2540]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#0284C7] transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      strokeWidth={1.75}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-5 text-[14.5px] leading-[1.6] text-[#475569]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CONTACT SUPPORT */}
      <section className="bg-white border-b border-[#E2E8F0] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F6F9FC] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <SectionEyebrow label="Contact Support" />
              <h2 className="font-display text-[26px] sm:text-[32px] font-bold tracking-[-0.025em] text-[#0A2540]">
                Need additional assistance?
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#475569]">
                Our team is available to help you find the right support
                solution for your infrastructure.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6">
              <div className="space-y-2 text-[14.5px] font-medium text-[#0A2540]">
                <a
                  href="mailto:info@tislabs.in"
                  className="flex items-center gap-2.5 hover:text-[#0284C7] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#0284C7]" strokeWidth={1.75} />
                  <span>info@tislabs.in</span>
                </a>
                <a
                  href="tel:+913348020348"
                  className="flex items-center gap-2.5 hover:text-[#0284C7] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#0284C7]" strokeWidth={1.75} />
                  <span>+91 33 4802 0348</span>
                </a>
                <a
                  href="tel:+919123695804"
                  className="flex items-center gap-2.5 hover:text-[#0284C7] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#0284C7]" strokeWidth={1.75} />
                  <span>+91 91236 95804</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection("support-request")}
                className="group shrink-0 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer self-start sm:self-center"
              >
                <span>Contact Support Team</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#061527] text-white py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(2, 132, 199, 0.24) 0%, transparent 68%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6 md:px-8 text-center">
          <h2 className="font-display text-[30px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-white">
            Keep your infrastructure running with confidence.
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17.5px] leading-[1.6] text-slate-200/95">
            Get access to experienced engineers, proactive infrastructure
            management and enterprise-grade technical support.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("support-request")}
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3 text-[15px] font-medium text-white ring-1 ring-inset ring-white/20 hover:from-white hover:to-white hover:text-[#0A2540] transition-all cursor-pointer"
            >
              <span>Submit a Support Request</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("support-services")}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-sm px-7 py-3 text-[15px] font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              Explore Support Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
