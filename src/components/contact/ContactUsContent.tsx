"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  Phone,
} from "lucide-react";
import {
  IndiaFlagCircle,
  SingaporeFlagCircle,
  UaeFlagCircle,
} from "@/components/careers/CountryFlags";
import { cn } from "@/lib/utils";

const HELP_ROUTING = [
  {
    index: "01",
    title: "Request a Proposal",
    description:
      "Have a project in mind? Share your business and technology requirements and we will prepare a tailored proposal.",
    button: "Request a Proposal",
    href: "#contact-form",
    enquiryType: "Sales and Business Enquiry",
  },
  {
    index: "02",
    title: "Book an Appointment",
    description:
      "Schedule a meeting with our technology and business experts to discuss your infrastructure roadmap.",
    button: "Book an Appointment",
    href: "#contact-form",
    enquiryType: "Technology Consulting",
  },
  {
    index: "03",
    title: "General Business Enquiry",
    description:
      "Have a question about TIS Labs, our capabilities, or how we can support your organisation?",
    button: "Send an Enquiry",
    href: "#contact-form",
    enquiryType: "General Enquiry",
  },
  {
    index: "04",
    title: "Technical Support",
    description:
      "Need assistance with an existing deployment, infrastructure issue, or ongoing managed service?",
    button: "Get Support",
    href: "/customer-support",
    enquiryType: null,
  },
  {
    index: "05",
    title: "Careers",
    description:
      "Interested in joining TIS Labs? Explore current opportunities and learn more about working with us.",
    button: "Explore Careers",
    href: "/careers",
    enquiryType: null,
  },
] as const;

const ENQUIRY_TYPES = [
  "Sales and Business Enquiry",
  "Technology Consulting",
  "Partnership Enquiry",
  "General Enquiry",
  "Other",
] as const;

type RegionKey = "India" | "United Arab Emirates" | "Singapore";

interface LocationEntry {
  id: string;
  city: string;
  badge?: string;
  region: RegionKey;
  lines: string[];
  contacts?: { label: string; value: string; href: string }[];
}

const LOCATIONS: LocationEntry[] = [
  {
    id: "kolkata",
    city: "Kolkata – Head Office",
    badge: "Head Office",
    region: "India",
    lines: [
      "TIS Labs Private Limited",
      "ASO-511, Astra Towers,",
      "Action Area IIC, New Town,",
      "Kolkata, West Bengal – 700156, India.",
    ],
    contacts: [
      { label: "Phone", value: "+91 33 4802 0348", href: "tel:+913348020348" },
      { label: "Mobile", value: "+91 91236 95804", href: "tel:+919123695804" },
      { label: "Email", value: "info@tislabs.in", href: "mailto:info@tislabs.in" },
    ],
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    region: "India",
    lines: [
      "TIS Labs Private Limited",
      "2nd Floor, Building No. 694/1,",
      "25th Cross, 9th Main, Sector 7,",
      "HSR Layout, Bengaluru,",
      "Karnataka – 560102, India.",
    ],
  },
  {
    id: "mumbai",
    city: "Mumbai",
    region: "India",
    lines: [
      "TIS Labs Private Limited",
      "A-502, Aalind Fortuna,",
      "Near Mindspace Complex,",
      "Chincholi Bunder Road, Malad West,",
      "Mumbai, Maharashtra, India.",
    ],
  },
  {
    id: "delhi",
    city: "Delhi",
    region: "India",
    lines: ["Delhi, India."],
  },
  {
    id: "dubai",
    city: "Dubai",
    region: "United Arab Emirates",
    lines: ["Dubai, United Arab Emirates."],
  },
  {
    id: "sharjah",
    city: "Sharjah",
    region: "United Arab Emirates",
    lines: ["Sharjah, United Arab Emirates."],
  },
  {
    id: "singapore",
    city: "Singapore",
    region: "Singapore",
    lines: ["Singapore."],
  },
];

const COUNTRY_MAPS = [
  {
    id: "India" as const,
    name: "India",
    meta: "4 Offices · HQ Kolkata",
    maskUrl: "/images/maps/india.svg?v=2",
    gradient: "linear-gradient(125deg, #00D4FF 0%, #0284C7 55%, #1B1C5E 100%)",
    width: 112,
    height: 120,
  },
  {
    id: "United Arab Emirates" as const,
    name: "United Arab Emirates",
    meta: "2 Offices · Dubai & Sharjah",
    maskUrl: "/images/maps/uae.svg?v=4",
    gradient: "linear-gradient(125deg, #00D4FF 0%, #00B4D8 48%, #31337C 100%)",
    width: 150,
    height: 120,
  },
  {
    id: "Singapore" as const,
    name: "Singapore",
    meta: "1 Office · Regional Hub",
    maskUrl: "/images/maps/singapore.svg?v=2",
    gradient: "linear-gradient(125deg, #0284C7 0%, #00D4FF 55%, #059669 100%)",
    width: 150,
    height: 120,
  },
] as const;

function RegionFlag({ region }: { region: RegionKey }) {
  if (region === "India") return <IndiaFlagCircle className="h-5 w-5 shrink-0" />;
  if (region === "United Arab Emirates")
    return <UaeFlagCircle className="h-5 w-5 shrink-0" />;
  return <SingaporeFlagCircle className="h-5 w-5 shrink-0" />;
}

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

const INPUT_CLASS =
  "w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-colors";

const LABEL_CLASS = "block text-[12.5px] font-medium text-[#0A2540] mb-1.5";

export function ContactUsContent() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [country, setCountry] = useState("");
  const [enquiryType, setEnquiryType] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [regionFilter, setRegionFilter] = useState<"All" | RegionKey>("All");

  const visibleLocations =
    regionFilter === "All"
      ? LOCATIONS
      : LOCATIONS.filter((l) => l.region === regionFilter);

  const scrollToForm = (presetType?: string) => {
    if (presetType) {
      setEnquiryType(presetType);
    }
    setSubmitted(false);
    document
      .getElementById("contact-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO — Cinematic Atmospheric Dark Opening */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[440px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[60%]"
        >
          <Image
            src="/images/about/office-architecture.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-center opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #040D19 0%, rgba(4,13,25,0.88) 34%, rgba(1,49,99,0.32) 100%)",
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-35"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <SectionEyebrow label="Contact Us" dark />
            <h1 className="text-[36px] sm:text-[48px] lg:text-[54px] font-medium leading-[1.06] tracking-[-0.035em] text-white">
              Let&rsquo;s Start a Conversation
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.6] text-slate-200/95">
              Have a technology challenge, an upcoming infrastructure project,
              or a question about working with TIS Labs? We are here to connect
              you with the right people, understand your requirements, and help
              you take the next step.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-white hover:to-white hover:text-[#0A2540] transition-all cursor-pointer"
              >
                <span>Talk to Our Team</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </button>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-slate-200">
                <a
                  href="mailto:info@tislabs.in"
                  className="inline-flex items-center gap-1.5 hover:text-[#00D4FF] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#00D4FF]" />
                  <span>info@tislabs.in</span>
                </a>
                <a
                  href="tel:+913348020348"
                  className="inline-flex items-center gap-1.5 hover:text-[#00D4FF] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#00D4FF]" />
                  <span>+91 33 4802 0348</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. HOW CAN WE HELP YOU? — Crisp 5-Column Hairline Routing Strip */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-12 sm:py-14">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#013163] mb-5">
            How Can We Help You?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E2E8F0]">
            {HELP_ROUTING.map((item) => (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between p-6 border-r border-b border-[#E2E8F0] bg-white hover:bg-[#FAFBFD] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#013163] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />
                <div>
                  <span className="font-mono text-[10.5px] font-semibold text-[#0284C7] tracking-[0.08em]">
                    {item.index}
                  </span>
                  <h2 className="mt-3 text-[17px] font-medium leading-snug tracking-[-0.015em] text-[#0A2540]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[#475569]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0]/80">
                  {item.enquiryType ? (
                    <button
                      type="button"
                      onClick={() => scrollToForm(item.enquiryType)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0284C7] hover:text-[#013163] transition-colors cursor-pointer"
                    >
                      <span>{item.button}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        strokeWidth={1.75}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0284C7] hover:text-[#013163] transition-colors"
                    >
                      <span>{item.button}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        strokeWidth={1.75}
                      />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DIRECT CONTACT & ENQUIRY FORM */}
      <section
        id="contact-form"
        className="bg-[#FAFBFD] border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Executive Direct Contact Panel */}
            <aside className="lg:col-span-4 rounded-md overflow-hidden bg-[#061527] text-white border border-white/10 lg:sticky lg:top-24">
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
              />
              <div className="p-7 sm:p-8 flex flex-col justify-between gap-8">
                <div>
                  <SectionEyebrow label="Get in Touch" dark />
                  <h2 className="text-[22px] font-medium tracking-[-0.02em] text-white">
                    TIS Labs Private Limited
                  </h2>

                  <dl className="mt-7 divide-y divide-white/10 text-[14px]">
                    <div className="py-3.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400">
                        Phone
                      </dt>
                      <dd className="mt-1">
                        <a
                          href="tel:+913348020348"
                          className="font-medium text-white hover:text-[#00D4FF] transition-colors"
                        >
                          +91 33 4802 0348
                        </a>
                      </dd>
                    </div>

                    <div className="py-3.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400">
                        Mobile
                      </dt>
                      <dd className="mt-1">
                        <a
                          href="tel:+919123695804"
                          className="font-medium text-white hover:text-[#00D4FF] transition-colors"
                        >
                          +91 91236 95804
                        </a>
                      </dd>
                    </div>

                    <div className="py-3.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400">
                        Email
                      </dt>
                      <dd className="mt-1">
                        <a
                          href="mailto:info@tislabs.in"
                          className="font-medium text-white hover:text-[#00D4FF] transition-colors"
                        >
                          info@tislabs.in
                        </a>
                      </dd>
                    </div>

                    <div className="py-3.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400">
                        Website
                      </dt>
                      <dd className="mt-1">
                        <a
                          href="https://www.tislabs.in"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-white hover:text-[#00D4FF] transition-colors"
                        >
                          www.tislabs.in
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-2">
                    Stay Connected
                  </p>
                  <p className="text-[13px] leading-[1.55] text-slate-300">
                    Follow TIS Labs for company announcements, technology
                    updates, industry insights, and career opportunities.
                  </p>
                  <a
                    href="https://www.linkedin.com/company/tislabs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-sm border border-white/20 bg-white/[0.06] px-4 py-2 text-[13px] font-medium text-white hover:bg-white hover:text-[#0A2540] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </aside>

            {/* Right: Spacious Send Us a Message Form */}
            <div className="lg:col-span-8 rounded-md border border-[#E2E8F0] bg-white overflow-hidden">
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
              />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-16 px-8 text-center max-w-lg mx-auto"
                  >
                    <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#059669]/12 text-[#059669]">
                      <CheckCircle2 className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="text-[22px] font-medium text-[#0A2540]">
                      Enquiry Submitted
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.6] text-[#475569]">
                      Thank you for reaching out. Our team will review your
                      enquiry and connect you with the relevant department.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-7 rounded-sm border border-[#E2E8F0] px-5 py-2.5 text-[13.5px] font-medium text-[#013163] hover:border-[#0284C7] cursor-pointer"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="p-7 sm:p-9 lg:p-10 space-y-6"
                  >
                    <div>
                      <h2 className="text-[24px] sm:text-[26px] font-medium tracking-[-0.025em] text-[#0A2540]">
                        Send Us a Message
                      </h2>
                      <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#475569]">
                        Tell us about your organisation and what you are looking
                        to achieve. Our team will review your enquiry and
                        connect you with the relevant department.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="c-first" className={LABEL_CLASS}>
                          First Name<span className="text-[#0284C7]">*</span>
                        </label>
                        <input
                          id="c-first"
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="First name"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="c-last" className={LABEL_CLASS}>
                          Last Name<span className="text-[#0284C7]">*</span>
                        </label>
                        <input
                          id="c-last"
                          type="text"
                          required
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Last name"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="c-email" className={LABEL_CLASS}>
                          Work Email<span className="text-[#0284C7]">*</span>
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="c-phone" className={LABEL_CLASS}>
                          Phone Number
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="c-company" className={LABEL_CLASS}>
                          Company Name<span className="text-[#0284C7]">*</span>
                        </label>
                        <input
                          id="c-company"
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Organisation name"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="c-job" className={LABEL_CLASS}>
                          Job Title
                        </label>
                        <input
                          id="c-job"
                          type="text"
                          value={jobTitle}
                          onChange={(e) => setJobTitle(e.target.value)}
                          placeholder="Role / designation"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="c-country" className={LABEL_CLASS}>
                          Country<span className="text-[#0284C7]">*</span>
                        </label>
                        <input
                          id="c-country"
                          type="text"
                          required
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          placeholder="Country"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="c-type" className={LABEL_CLASS}>
                          Enquiry Type<span className="text-[#0284C7]">*</span>
                        </label>
                        <select
                          id="c-type"
                          required
                          value={enquiryType}
                          onChange={(e) => setEnquiryType(e.target.value)}
                          className={cn(INPUT_CLASS, "cursor-pointer")}
                        >
                          <option value="" disabled>
                            Select enquiry type
                          </option>
                          {ENQUIRY_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-message" className={LABEL_CLASS}>
                        Message<span className="text-[#0284C7]">*</span>
                      </label>
                      <textarea
                        id="c-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share your requirements, timeline or questions..."
                        className={cn(INPUT_CLASS, "resize-y")}
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#E2E8F0]">
                      <label className="flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#475569] cursor-pointer max-w-md">
                        <input
                          type="checkbox"
                          required
                          checked={agreed}
                          onChange={(e) => setAgreed(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded-sm border-[#CBD5E1] text-[#0284C7] focus:ring-[#0284C7]"
                        />
                        <span>
                          I agree to the processing of my personal information
                          in accordance with the TIS Labs{" "}
                          <Link
                            href="/privacy-policy"
                            className="font-semibold text-[#0284C7] hover:underline"
                          >
                            Privacy Policy
                          </Link>
                          .
                        </span>
                      </label>

                      <button
                        type="submit"
                        className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer"
                      >
                        <span>Submit Enquiry</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR LOCATIONS — Interactive Country Maps + Clean Office Matrix */}
      <section className="bg-[#061527] text-white border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Our Locations" dark />
              <h2 className="text-[30px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
                Seven offices across India, UAE and Singapore.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-slate-300/90">
                With a presence across India, the United Arab Emirates, and
                Singapore, TIS Labs supports organisations across different
                regions, delivering technology solutions and infrastructure
                expertise wherever businesses need us.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setRegionFilter("All")}
              className={cn(
                "shrink-0 self-start lg:self-end rounded-sm border px-4 py-2 text-[12.5px] font-medium transition-colors cursor-pointer",
                regionFilter === "All"
                  ? "border-[#00D4FF]/60 bg-[#0284C7] text-white"
                  : "border-white/15 bg-white/[0.04] text-slate-300 hover:text-white"
              )}
            >
              Show All Locations (7)
            </button>
          </div>

          {/* Interactive Country Silhouette Filter Strip (no parent opacity on mask-image!) */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-white/12 divide-y md:divide-y-0 md:divide-x divide-white/12 mb-8 bg-[#0A1D33]/75">
            {COUNTRY_MAPS.map((c) => {
              const isSelected = regionFilter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setRegionFilter(isSelected ? "All" : c.id)}
                  className={cn(
                    "group flex flex-col items-center justify-center text-center p-7 transition-colors cursor-pointer",
                    isSelected ? "bg-[#0B2A4A]" : "hover:bg-white/[0.04]"
                  )}
                >
                  <div className="relative flex items-center justify-center h-[132px] w-full mb-4">
                    <div
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 transition-transform duration-300 group-hover:scale-105",
                        isSelected && "scale-105"
                      )}
                      style={{
                        width: `${c.width}px`,
                        height: `${c.height}px`,
                        background:
                          regionFilter !== "All" && !isSelected
                            ? "linear-gradient(125deg, #334155 0%, #475569 100%)"
                            : c.gradient,
                        WebkitMaskImage: `url(${c.maskUrl})`,
                        maskImage: `url(${c.maskUrl})`,
                        WebkitMaskSize: "contain",
                        maskSize: "contain",
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                        WebkitMaskPosition: "center",
                        maskPosition: "center",
                        maskMode: "alpha",
                      }}
                    />
                  </div>
                  <h3 className="text-[19px] font-medium text-white">
                    {c.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#00D4FF]">
                    {c.meta}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Crisp Hairline Office Address Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
            {visibleLocations.map((loc) => (
              <article
                key={loc.id}
                className={cn(
                  "border-r border-b border-white/12 p-6 hover:bg-white/[0.04] transition-colors",
                  loc.id === "kolkata" && regionFilter === "All" && "sm:col-span-2 bg-white/[0.03]"
                )}
              >
                <div className="flex items-center gap-2.5 mb-3.5">
                  <RegionFlag region={loc.region} />
                  <h3 className="text-[17px] font-medium text-white">
                    {loc.city}
                  </h3>
                </div>

                <address className="not-italic text-[13.5px] leading-[1.6] text-slate-300 space-y-0.5">
                  {loc.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>

                {loc.contacts && (
                  <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap gap-x-5 gap-y-1.5 text-[12.5px]">
                    {loc.contacts.map((c) => (
                      <a
                        key={c.label}
                        href={c.href}
                        className="text-slate-200 hover:text-[#00D4FF] transition-colors"
                      >
                        <span className="text-slate-400">{c.label}: </span>
                        <span className="font-medium">{c.value}</span>
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA — Full-Bleed Atmospheric Image */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[400px] flex items-center">
        <Image
          src="/images/home-final-cta.jpg"
          alt="Enterprise technology collaboration"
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

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <SectionEyebrow label="Start Today" dark />
              <h2 className="text-[34px] sm:text-[46px] font-medium leading-[1.06] tracking-[-0.035em] text-white max-w-[16ch]">
                Let&rsquo;s Build the Future Together
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-slate-200/90 max-w-xl">
                Whether you are exploring a new technology initiative or looking
                for a long-term infrastructure partner, we are ready to start
                the conversation.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-[14.5px] font-medium text-[#040D19] hover:bg-[#E2E8F0] transition-colors shadow-xl cursor-pointer"
              >
                <span>Talk to Our Team</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
