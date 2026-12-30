"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Smartphone,
} from "lucide-react";
import {
  IndiaFlagCircle,
  SingaporeFlagCircle,
  UaeFlagCircle,
} from "@/components/careers/CountryFlags";
import { cn } from "@/lib/utils";

const HELP_ROUTING = [
  {
    title: "Request a Proposal",
    description:
      "Have a project in mind? Share your business and technology requirements with us, and our team will prepare a proposal aligned with your objectives.",
    button: "Request a Proposal",
    href: "#contact-form",
  },
  {
    title: "Book an Appointment",
    description:
      "Schedule a meeting with our technology and business experts to discuss your infrastructure requirements, upcoming projects, or technology roadmap.",
    button: "Book an Appointment",
    href: "#contact-form",
  },
  {
    title: "General Business Enquiry",
    description:
      "Have a question about TIS Labs, our capabilities, or how we can support your organisation? Reach out to our team directly.",
    button: "Send an Enquiry",
    href: "#contact-form",
  },
  {
    title: "Technical Support",
    description:
      "Need assistance with an existing deployment, infrastructure issue, or ongoing service? Access our dedicated support centre.",
    button: "Get Support",
    href: "/customer-support",
  },
  {
    title: "Careers",
    description:
      "Interested in joining TIS Labs? Explore current opportunities and learn more about working with us.",
    button: "Explore Careers",
    href: "/careers",
  },
] as const;

const ENQUIRY_TYPES = [
  "Sales and Business Enquiry",
  "Technology Consulting",
  "Partnership Enquiry",
  "General Enquiry",
  "Other",
] as const;

interface LocationEntry {
  id: string;
  city: string;
  badge?: string;
  region: "India" | "United Arab Emirates" | "Singapore";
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
    id: "singapore",
    city: "Singapore",
    region: "Singapore",
    lines: ["Singapore."],
  },
  {
    id: "sharjah",
    city: "Sharjah",
    region: "United Arab Emirates",
    lines: ["Sharjah, United Arab Emirates."],
  },
];

function RegionFlag({ region }: { region: LocationEntry["region"] }) {
  if (region === "India") return <IndiaFlagCircle className="h-6 w-6 shrink-0" />;
  if (region === "United Arab Emirates")
    return <UaeFlagCircle className="h-6 w-6 shrink-0" />;
  return <SingaporeFlagCircle className="h-6 w-6 shrink-0" />;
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

const INPUT_CLASS =
  "w-full rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-2 text-[13.5px] text-[#0A2540] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 transition-all";

const LABEL_CLASS = "block text-[12.5px] font-semibold text-[#0A2540] mb-1";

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
  const [regionFilter, setRegionFilter] = useState<
    "All" | "India" | "United Arab Emirates" | "Singapore"
  >("All");

  const visibleLocations =
    regionFilter === "All"
      ? LOCATIONS
      : LOCATIONS.filter((l) => l.region === regionFilter);

  const scrollToForm = () => {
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
      {/* 1. HERO + 2. HOW CAN WE HELP YOU? (Balanced Light Fold) */}
      <section className="relative mt-16 overflow-hidden bg-white border-b border-[#E2E8F0] py-12 sm:py-14 lg:min-h-[calc(100svh-4rem)] lg:max-h-[680px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 88% 12%, rgba(0, 212, 255, 0.12) 0%, transparent 65%), radial-gradient(ellipse 55% 60% at 10% 90%, rgba(1, 49, 99, 0.05) 0%, transparent 65%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(1, 49, 99, 0.16) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.08) 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.08) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
          >
            <div className="max-w-3xl">
              <SectionEyebrow label="Contact Us" />
              <h1 className="font-display text-[36px] sm:text-[50px] lg:text-[58px] font-bold leading-[1.05] tracking-[-0.03em] text-[#0A2540]">
                Let&rsquo;s Start a Conversation
              </h1>
              <p className="mt-4 max-w-2xl text-[16px] sm:text-[17px] leading-[1.58] text-[#475569]">
                Have a technology challenge, an upcoming infrastructure project,
                or a question about working with TIS Labs? We are here to
                connect you with the right people, understand your requirements,
                and help you take the next step.
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToForm}
              className="group shrink-0 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer self-start lg:self-end"
            >
              <span>Talk to Our Team</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </button>
          </motion.div>

          {/* How Can We Help You? — Flush 5-Column Architectural Strip */}
          <div>
            <p className="font-display text-[13px] font-semibold text-[#013163] mb-3">
              How Can We Help You?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_22px_54px_-28px_rgba(10,37,64,0.16)] -mr-px -mb-px">
              {HELP_ROUTING.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06, duration: 0.4 }}
                  className="group relative flex flex-col justify-between p-6 border-r border-b border-[#E2E8F0] bg-white hover:bg-[#F8FBFE] transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <div>
                    <h2 className="font-display text-[17.5px] font-bold leading-[1.24] tracking-[-0.015em] text-[#0A2540]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#475569]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E2E8F0]/80">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0284C7] hover:text-[#013163] transition-colors"
                    >
                      <span>{item.button}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        strokeWidth={1.75}
                      />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. GET IN TOUCH + SEND US A MESSAGE — Strictly Fits Under ONE Desktop Fold */}
      <section
        id="contact-form"
        className="relative bg-[#F6F9FC] border-b border-[#E2E8F0] py-9 sm:py-10 lg:min-h-[calc(100svh-4rem)] lg:max-h-[690px] flex items-center scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Get in Touch + Stay Connected */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#061527] text-white p-6 sm:p-7 border border-[#013163]/40 shadow-[0_22px_54px_-22px_rgba(1,49,99,0.42)] flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full bg-[#00D4FF]/18 blur-[70px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-30"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
                />

                <div className="relative z-10">
                  <SectionEyebrow label="Get in Touch" dark />
                  <h2 className="font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-white">
                    TIS Labs Private Limited
                  </h2>

                  <div className="mt-6 space-y-4 text-[14px]">
                    <a
                      href="tel:+913348020348"
                      className="flex items-start gap-3 text-slate-200 hover:text-[#00D4FF] transition-colors"
                    >
                      <Phone
                        className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <div>
                        <p className="text-[11.5px] uppercase tracking-[0.06em] text-slate-400">
                          Phone
                        </p>
                        <p className="font-medium text-white">
                          +91 33 4802 0348
                        </p>
                      </div>
                    </a>

                    <a
                      href="tel:+919123695804"
                      className="flex items-start gap-3 text-slate-200 hover:text-[#00D4FF] transition-colors"
                    >
                      <Smartphone
                        className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <div>
                        <p className="text-[11.5px] uppercase tracking-[0.06em] text-slate-400">
                          Mobile
                        </p>
                        <p className="font-medium text-white">
                          +91 91236 95804
                        </p>
                      </div>
                    </a>

                    <a
                      href="mailto:info@tislabs.in"
                      className="flex items-start gap-3 text-slate-200 hover:text-[#00D4FF] transition-colors"
                    >
                      <Mail
                        className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <div>
                        <p className="text-[11.5px] uppercase tracking-[0.06em] text-slate-400">
                          Email
                        </p>
                        <p className="font-medium text-white">
                          info@tislabs.in
                        </p>
                      </div>
                    </a>

                    <a
                      href="https://www.tislabs.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 text-slate-200 hover:text-[#00D4FF] transition-colors"
                    >
                      <Globe
                        className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <div>
                        <p className="text-[11.5px] uppercase tracking-[0.06em] text-slate-400">
                          Website
                        </p>
                        <p className="font-medium text-white">www.tislabs.in</p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Stay Connected */}
                <div className="relative z-10 mt-6 pt-5 border-t border-white/12">
                  <h3 className="font-display text-[15px] font-bold text-white">
                    Stay Connected
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-slate-300">
                    Follow TIS Labs for company announcements, technology
                    updates, industry insights, and career opportunities.
                  </p>
                  <a
                    href="https://www.linkedin.com/company/tislabs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-[13px] font-medium text-white hover:bg-white hover:text-[#0A2540] transition-all"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Send Us a Message — Compact Single-Fold Form */}
            <div className="lg:col-span-8 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_22px_54px_-24px_rgba(10,37,64,0.14)] flex flex-col">
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
              />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex-1 flex flex-col items-center justify-center p-10 text-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#059669]/12 text-[#059669] mb-4">
                      <CheckCircle2 className="h-8 w-8" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-display text-[22px] font-bold text-[#0A2540]">
                      Send Us a Message
                    </h3>
                    <p className="mt-2 text-[14.5px] text-[#475569] max-w-md">
                      Our team will review your enquiry and connect you with the
                      relevant department.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-5 rounded-lg border border-[#E2E8F0] px-5 py-2 text-[13.5px] font-semibold text-[#013163] hover:border-[#0284C7] cursor-pointer"
                    >
                      Submit Enquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="flex-1 p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-3.5"
                  >
                    <div>
                      <h2 className="font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#0A2540]">
                        Send Us a Message
                      </h2>
                      <p className="mt-1 text-[13.5px] leading-[1.45] text-[#475569]">
                        Tell us about your organisation and what you are looking
                        to achieve. Our team will review your enquiry and
                        connect you with the relevant department.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                          className={INPUT_CLASS}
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
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={cn(INPUT_CLASS, "resize-none")}
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <label className="flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#475569] cursor-pointer max-w-md">
                        <input
                          type="checkbox"
                          required
                          checked={agreed}
                          onChange={(e) => setAgreed(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#0284C7] focus:ring-[#0284C7]"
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
                        className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer"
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

      {/* 4. OUR LOCATIONS */}
      <section className="bg-white border-b border-[#E2E8F0] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div className="max-w-2xl">
              <SectionEyebrow label="Our Locations" />
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
                Our Locations
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-[15.5px] leading-[1.6] text-[#475569]">
                With a presence across India, the United Arab Emirates, and
                Singapore, TIS Labs supports organisations across different
                regions, delivering technology solutions and infrastructure
                expertise wherever businesses need us.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F6F9FC] p-1 self-start lg:self-end">
              {(["All", "India", "United Arab Emirates", "Singapore"] as const).map(
                (region) => {
                  const isActive = regionFilter === region;
                  return (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setRegionFilter(region)}
                      className={cn(
                        "relative px-3.5 py-1.5 rounded-lg font-display text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap",
                        isActive
                          ? "text-white"
                          : "text-[#475569] hover:text-[#013163]"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="contact-region-tab"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{region}</span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleLocations.map((loc) => (
              <motion.article
                key={loc.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6 hover:bg-white hover:border-[#0284C7]/50 hover:shadow-[0_16px_36px_-18px_rgba(1,49,99,0.18)] transition-all",
                  loc.id === "kolkata" && "sm:col-span-2 bg-white border-[#0284C7]/35"
                )}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />

                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <RegionFlag region={loc.region} />
                    <h3 className="font-display text-[17.5px] font-bold text-[#0A2540]">
                      {loc.city}
                    </h3>
                  </div>
                  <MapPin
                    className="h-4 w-4 text-[#0284C7] shrink-0 mt-1"
                    strokeWidth={1.75}
                  />
                </div>

                <address className="not-italic text-[13.5px] leading-[1.55] text-[#475569] space-y-0.5">
                  {loc.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>

                {loc.contacts && (
                  <div className="mt-4 pt-3.5 border-t border-[#E2E8F0] flex flex-wrap gap-x-5 gap-y-1.5 text-[13px]">
                    {loc.contacts.map((c) => (
                      <a
                        key={c.label}
                        href={c.href}
                        className="text-[#013163] hover:text-[#0284C7] transition-colors"
                      >
                        <span className="text-[#475569]">{c.label}: </span>
                        <span className="font-medium">{c.value}</span>
                      </a>
                    ))}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA — Let's Build the Future Together */}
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
            Let&rsquo;s Build the Future Together
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17.5px] leading-[1.6] text-slate-200/95">
            Whether you are exploring a new technology initiative or looking for
            a long-term infrastructure partner, we are ready to start the
            conversation.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={scrollToForm}
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-8 py-3.5 text-[15px] font-medium text-white ring-1 ring-inset ring-white/20 shadow-[0_8px_22px_-6px_rgba(2,132,199,0.55)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all cursor-pointer"
            >
              <span>Talk to Our Team</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
