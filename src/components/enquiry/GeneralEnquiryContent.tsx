"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
} from "lucide-react";
import { TisLogo } from "@/components/brand/TisLogo";
import {
  PLATFORM_INDUSTRIES,
  PLATFORM_OFFICES,
  PLATFORM_SERVICE_DOMAINS,
} from "@/data/platformForms";
import { cn } from "@/lib/utils";

const ENQUIRY_TYPES = [
  "New Infrastructure Project",
  "Migration & Modernization",
  "Managed Services & AMC",
  "Security Assessment / Audit",
  "Training & Enablement",
  "Technology Partner / OEM Alliance",
  "General Business Enquiry",
] as const;

const CONTACT_METHODS = [
  "Email",
  "Phone Call",
  "Video Consultation",
] as const;

const TIMELINES = [
  "Immediate (Within 30 days)",
  "1–3 Months",
  "3–6 Months",
  "6–12 Months",
  "Exploratory / Planning",
] as const;

const INPUT_CLASS =
  "w-full h-11 rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-all";

const LABEL_CLASS = "block text-[12px] font-semibold text-[#334155] mb-1.5";

function BandHeading({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2.5">
        <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
          {num}
        </span>
        <h2 className="text-[19px] font-semibold tracking-[-0.015em] text-[#0A2540]">
          {title}
        </h2>
      </div>
      <p className="mt-1 text-[13.5px] text-[#64748B]">{desc}</p>
    </div>
  );
}

export function GeneralEnquiryContent() {
  const [enquiryType, setEnquiryType] = useState<string>(ENQUIRY_TYPES[0]);
  const [industry, setIndustry] = useState<string>(PLATFORM_INDUSTRIES[0]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [office, setOffice] = useState<string>(PLATFORM_OFFICES[0]);
  const [countryCity, setCountryCity] = useState("");
  const [contactMethod, setContactMethod] = useState<string>(CONTACT_METHODS[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [requirements, setRequirements] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleService = (name: string) => {
    setSelectedServices((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );
  };

  const handleCopyRef = async () => {
    if (!refCode) return;
    try {
      await navigator.clipboard.writeText(refCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRefCode(`TIS-ENQ-${Math.floor(100000 + Math.random() * 900000)}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="overflow-x-clip bg-[#F6F9FC]">
      {/* Hero */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%]"
        >
          <Image
            src="/images/about/val-collaboration.jpg"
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
                "linear-gradient(90deg, #040D19 0%, rgba(4,13,25,0.9) 38%, rgba(1,49,99,0.28) 100%)",
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-30"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-12 sm:py-16">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-300 hover:text-[#00D4FF] transition-colors mb-7"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Back to Contact Us</span>
          </Link>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#00D4FF]">
                General Business Enquiry
              </span>
            </div>
            <h1 className="text-[34px] sm:text-[46px] lg:text-[50px] font-medium leading-[1.06] tracking-[-0.035em] text-white text-balance">
              Submit an Enterprise IT Enquiry
            </h1>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/90 max-w-xl">
              Share your organization, industry sector, service interests and
              timeline so the right TIS Labs regional team can respond.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form Workspace */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          {refCode ? (
            <div className="mx-auto max-w-2xl rounded-sm border border-[#CBD5E1] bg-white p-8 sm:p-12 shadow-[0_18px_48px_-24px_rgba(10,37,64,0.14)]">
              <div className="text-center">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#059669]/12 text-[#059669] mb-5">
                  <CheckCircle2 className="h-8 w-8" strokeWidth={1.85} />
                </div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#059669]">
                  <span>Enquiry Received · {refCode}</span>
                  <button
                    type="button"
                    onClick={handleCopyRef}
                    className="inline-flex items-center gap-1 rounded-sm border border-[#059669]/30 px-2 py-0.5 text-[10px] hover:bg-[#059669]/10 cursor-pointer"
                  >
                    <Copy className="h-3 w-3" />
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <h2 className="mt-2 text-[28px] font-medium text-[#0A2540]">
                  Thank you for reaching out.
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#475569]">
                  We have routed your{" "}
                  <span className="font-semibold text-[#0A2540]">{enquiryType}</span>{" "}
                  for{" "}
                  <span className="font-semibold text-[#0A2540]">{organization}</span>{" "}
                  to our {office} team and will reply to{" "}
                  <span className="font-semibold text-[#0A2540]">{email}</span>{" "}
                  via {contactMethod.toLowerCase()}.
                </p>
              </div>

              <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[#E2E8F0] py-5 text-[13.5px]">
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                    Industry Sector
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0A2540]">{industry}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                    Project Timeline
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0A2540]">{timeline}</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/book-an-appointment"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#0A2540] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#0284C7] transition-colors"
                >
                  <Calendar className="h-4 w-4" strokeWidth={1.75} />
                  <span>Book a Consultation Instead</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setRefCode(null);
                    setRequirements("");
                    setAgreed(false);
                  }}
                  className="rounded-sm border border-[#CBD5E1] px-6 py-3 text-[14px] font-medium text-[#0A2540] hover:border-[#0A2540] transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-8 rounded-sm border border-[#CBD5E1]/90 bg-white overflow-hidden shadow-[0_18px_48px_-24px_rgba(10,37,64,0.14)]">
                <div className="h-[3px] w-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]" />
                <div className="divide-y divide-[#E2E8F0]">
                  {/* 01 Organization & Contact */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="01"
                      title="Organization & Contact"
                      desc="Tell us who you are and which industry sector you represent."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="enq-type" className={LABEL_CLASS}>
                          Enquiry Type *
                        </label>
                        <select
                          id="enq-type"
                          value={enquiryType}
                          onChange={(e) => setEnquiryType(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {ENQUIRY_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="enq-industry" className={LABEL_CLASS}>
                          Industry Sector *
                        </label>
                        <select
                          id="enq-industry"
                          value={industry}
                          onChange={(e) => setIndustry(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {PLATFORM_INDUSTRIES.map((ind) => (
                            <option key={ind} value={ind}>
                              {ind}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="enq-name" className={LABEL_CLASS}>
                          Full Name *
                        </label>
                        <input
                          id="enq-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Full name"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="enq-email" className={LABEL_CLASS}>
                          Work Email *
                        </label>
                        <input
                          id="enq-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@organization.com"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="enq-phone" className={LABEL_CLASS}>
                          Phone Number *
                        </label>
                        <input
                          id="enq-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="enq-org" className={LABEL_CLASS}>
                          Organization Name *
                        </label>
                        <input
                          id="enq-org"
                          type="text"
                          required
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Company or institution"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="enq-role" className={LABEL_CLASS}>
                          Role / Designation *
                        </label>
                        <input
                          id="enq-role"
                          type="text"
                          required
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="e.g. IT Director, CTO, Procurement Lead"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="enq-method" className={LABEL_CLASS}>
                          Preferred Contact Method
                        </label>
                        <select
                          id="enq-method"
                          value={contactMethod}
                          onChange={(e) => setContactMethod(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {CONTACT_METHODS.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* 02 Service Interests */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="02"
                      title="Service Interests"
                      desc="Select any of TIS Labs' 11 technology domains relevant to your enquiry."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {PLATFORM_SERVICE_DOMAINS.map((svc) => {
                        const active = selectedServices.includes(svc);
                        return (
                          <button
                            key={svc}
                            type="button"
                            onClick={() => toggleService(svc)}
                            className={cn(
                              "px-4 py-2.5 rounded-sm border text-left text-[13.5px] font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer",
                              active
                                ? "border-[#0284C7] bg-[#0284C7]/8 text-[#013163]"
                                : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#94A3B8]"
                            )}
                          >
                            <span>{svc}</span>
                            {active && (
                              <Check className="h-4 w-4 text-[#0284C7] shrink-0" strokeWidth={2.25} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 03 Geography, Timeline & Requirements */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="03"
                      title="Regional Office, Timeline & Requirements"
                      desc="Route your enquiry to the nearest TIS Labs office in India, UAE or Singapore."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                      <div>
                        <label htmlFor="enq-office" className={LABEL_CLASS}>
                          Nearest TIS Labs Office *
                        </label>
                        <select
                          id="enq-office"
                          value={office}
                          onChange={(e) => setOffice(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {PLATFORM_OFFICES.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="enq-city" className={LABEL_CLASS}>
                          Your City / Country
                        </label>
                        <input
                          id="enq-city"
                          type="text"
                          value={countryCity}
                          onChange={(e) => setCountryCity(e.target.value)}
                          placeholder="e.g. Dubai, UAE"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="enq-time" className={LABEL_CLASS}>
                          Project Timeline *
                        </label>
                        <select
                          id="enq-time"
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {TIMELINES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="enq-req" className={LABEL_CLASS}>
                        Enquiry Details &amp; Requirements *
                      </label>
                      <textarea
                        id="enq-req"
                        rows={4}
                        required
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        placeholder="Describe your current IT environment, business objectives, or specific questions..."
                        className="w-full rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-3 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-all"
                      />
                    </div>

                    <div className="mt-6 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <label className="flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#475569] cursor-pointer max-w-md">
                        <input
                          type="checkbox"
                          required
                          checked={agreed}
                          onChange={(e) => setAgreed(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded-sm border-[#CBD5E1] text-[#0284C7] focus:ring-[#0284C7]"
                        />
                        <span>
                          I agree to the TIS Labs{" "}
                          <Link href="/privacy-policy" className="font-semibold text-[#0284C7] hover:underline">
                            Privacy Policy
                          </Link>
                          .
                        </span>
                      </label>

                      <button
                        type="submit"
                        className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3 text-[14.5px] font-medium text-white hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer"
                      >
                        <span>Submit Enquiry</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sticky Dark Advisory Sidebar */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-sm bg-[#061527] text-white border border-[#013163] p-7 space-y-6">
                <div className="pb-5 border-b border-white/12">
                  <TisLogo variant="light" layout="horizontal" size="sm" />
                  <h3 className="mt-5 text-[19px] font-medium text-white">
                    Enquiry Summary
                  </h3>
                </div>

                <dl className="space-y-4 text-[13.5px] border-b border-white/12 pb-6">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Enquiry &amp; Sector
                    </dt>
                    <dd className="text-white font-medium">{enquiryType}</dd>
                    <dd className="text-slate-300 text-[12.5px]">{industry}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Selected Services
                    </dt>
                    <dd className="text-slate-200">
                      {selectedServices.length > 0
                        ? `${selectedServices.length} domain${selectedServices.length > 1 ? "s" : ""} selected`
                        : "None selected yet"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Regional Office &amp; Timeline
                    </dt>
                    <dd className="text-slate-200">
                      {office} · {timeline}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-2.5 text-[13px]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400">
                    Looking for something specific?
                  </p>
                  <Link
                    href="/request-a-proposal"
                    className="flex items-center justify-between py-2 text-slate-200 hover:text-[#00D4FF] border-b border-white/10 transition-colors"
                  >
                    <span>Request a Proposal</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                  <Link
                    href="/request-a-technical-assessment"
                    className="flex items-center justify-between py-2 text-slate-200 hover:text-[#00D4FF] border-b border-white/10 transition-colors"
                  >
                    <span>Request a Technical Assessment</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                  <Link
                    href="/book-an-appointment"
                    className="flex items-center justify-between py-2 text-slate-200 hover:text-[#00D4FF] border-b border-white/10 transition-colors"
                  >
                    <span>Book an Appointment</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>

                <div className="space-y-2 text-[12.5px] text-slate-300 pt-1">
                  <a href="tel:+913348020348" className="flex items-center gap-2 hover:text-[#00D4FF]">
                    <Phone className="h-3.5 w-3.5 text-[#00D4FF]" strokeWidth={1.75} />
                    <span>+91 33 4802 0348</span>
                  </a>
                  <a href="mailto:info@tislabs.in" className="flex items-center gap-2 hover:text-[#00D4FF]">
                    <Mail className="h-3.5 w-3.5 text-[#00D4FF]" strokeWidth={1.75} />
                    <span>info@tislabs.in</span>
                  </a>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
