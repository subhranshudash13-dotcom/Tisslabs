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
  PLATFORM_COMPLIANCE_FRAMEWORKS,
  PLATFORM_DEPLOYMENT_MODELS,
  PLATFORM_INDUSTRIES,
  PLATFORM_OFFICES,
  PLATFORM_SERVICE_DOMAINS,
  PLATFORM_TECH_STACK_GROUPS,
} from "@/data/platformForms";
import { cn } from "@/lib/utils";

const ASSESSMENT_TRACKS = [
  "Security & Compliance Audit / VAPT Readiness",
  "Linux & Enterprise OS Modernization Assessment",
  "Virtualization & Private Cloud Readiness",
  "Cloud-Native & Container Platform Assessment",
  "HPC & AI Infrastructure Sizing & Readiness",
  "Enterprise Storage, Backup & DR Resilience Review",
  "Network & Connectivity Architecture Audit",
  "Database Performance & High-Availability Review",
  "Automation & Observability Maturity Assessment",
  "Enterprise Applications & Integration Readiness",
  "Managed Services & Operational Baseline Review",
] as const;

const DELIVERY_MODES = [
  "Remote Discovery & Review",
  "On-Site Assessment",
  "Hybrid (Remote + On-Site)",
] as const;

const TIMELINES = [
  "Immediate (Within 2 weeks)",
  "Within 30 days",
  "1–3 Months",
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

export function TechnicalAssessmentContent() {
  const [assessmentTrack, setAssessmentTrack] = useState<string>(ASSESSMENT_TRACKS[0]);
  const [selectedDomains, setSelectedDomains] = useState<string[]>([
    PLATFORM_SERVICE_DOMAINS[0],
  ]);
  const [environment, setEnvironment] = useState<string>(PLATFORM_DEPLOYMENT_MODELS[0]);
  const [industry, setIndustry] = useState<string>(PLATFORM_INDUSTRIES[0]);
  const [deliveryMode, setDeliveryMode] = useState<string>(DELIVERY_MODES[0]);
  const [compliance, setCompliance] = useState<string>(PLATFORM_COMPLIANCE_FRAMEWORKS[0]);
  const [selectedTech, setSelectedTech] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [office, setOffice] = useState<string>(PLATFORM_OFFICES[0]);
  const [workloadNotes, setWorkloadNotes] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [ndaRequired, setNdaRequired] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleItem = (
    item: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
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
    setRefCode(`TIS-ASM-${Math.floor(100000 + Math.random() * 900000)}`);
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
            src="/images/delivery/01-understand.jpg"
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
                Technical Assessment
              </span>
            </div>
            <h1 className="text-[34px] sm:text-[46px] lg:text-[50px] font-medium leading-[1.06] tracking-[-0.035em] text-white text-balance">
              Request a Technical Assessment
            </h1>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/90 max-w-xl">
              Have TIS Labs engineers evaluate your current infrastructure,
              security posture, compliance readiness and workload bottlenecks
              across our 11 technology domains.
            </p>
          </div>
        </div>
      </section>

      {/* Main Workspace */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          {refCode ? (
            <div className="mx-auto max-w-2xl rounded-sm border border-[#CBD5E1] bg-white p-8 sm:p-12 shadow-[0_18px_48px_-24px_rgba(10,37,64,0.14)]">
              <div className="text-center">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#059669]/12 text-[#059669] mb-5">
                  <CheckCircle2 className="h-8 w-8" strokeWidth={1.85} />
                </div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#059669]">
                  <span>Assessment Requested · {refCode}</span>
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
                  Your technical assessment request is logged.
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#475569]">
                  Our {office} engineering team will review your{" "}
                  <span className="font-semibold text-[#0A2540]">{assessmentTrack}</span>{" "}
                  scope for{" "}
                  <span className="font-semibold text-[#0A2540]">{organization}</span>{" "}
                  and follow up at{" "}
                  <span className="font-semibold text-[#0A2540]">{email}</span>.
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
                    Environment &amp; Mode
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0A2540]">
                    {environment} · {deliveryMode}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                    Compliance Focus
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0A2540]">{compliance}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                    Preferred Start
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
                  <span>Book Kickoff Call</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setRefCode(null);
                    setWorkloadNotes("");
                    setAgreed(false);
                  }}
                  className="rounded-sm border border-[#CBD5E1] px-6 py-3 text-[14px] font-medium text-[#0A2540] hover:border-[#0A2540] transition-colors cursor-pointer"
                >
                  Request Another Assessment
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
                  {/* 01 Assessment Track & Domains */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="01"
                      title="Assessment Track & Service Domains"
                      desc="Aligned to TIS Labs' 11 core enterprise infrastructure domains."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                      <div className="sm:col-span-2">
                        <label htmlFor="asm-track" className={LABEL_CLASS}>
                          Primary Assessment Track *
                        </label>
                        <select
                          id="asm-track"
                          value={assessmentTrack}
                          onChange={(e) => setAssessmentTrack(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {ASSESSMENT_TRACKS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="asm-industry" className={LABEL_CLASS}>
                          Industry Sector *
                        </label>
                        <select
                          id="asm-industry"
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
                        <label htmlFor="asm-env" className={LABEL_CLASS}>
                          Current Environment *
                        </label>
                        <select
                          id="asm-env"
                          value={environment}
                          onChange={(e) => setEnvironment(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {PLATFORM_DEPLOYMENT_MODELS.map((ev) => (
                            <option key={ev} value={ev}>
                              {ev}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <label className={LABEL_CLASS}>
                      In-Scope Service Domains
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-1.5">
                      {PLATFORM_SERVICE_DOMAINS.map((domain) => {
                        const active = selectedDomains.includes(domain);
                        return (
                          <button
                            key={domain}
                            type="button"
                            onClick={() => toggleItem(domain, setSelectedDomains)}
                            className={cn(
                              "px-4 py-2.5 rounded-sm border text-left text-[13.5px] font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer",
                              active
                                ? "border-[#0284C7] bg-[#0284C7]/8 text-[#013163]"
                                : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#94A3B8]"
                            )}
                          >
                            <span>{domain}</span>
                            {active && (
                              <Check className="h-4 w-4 text-[#0284C7] shrink-0" strokeWidth={2.25} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 02 Existing Technology Stack */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="02"
                      title="Existing Technology Stack"
                      desc="Select the enterprise and open-source platforms currently deployed in your environment."
                    />
                    <div className="space-y-4">
                      {PLATFORM_TECH_STACK_GROUPS.map((grp) => (
                        <div key={grp.group}>
                          <p className="text-[11.5px] font-mono uppercase tracking-[0.06em] text-[#64748B] mb-2">
                            {grp.group}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {grp.items.map((tech) => {
                              const active = selectedTech.includes(tech);
                              return (
                                <button
                                  key={tech}
                                  type="button"
                                  onClick={() => toggleItem(tech, setSelectedTech)}
                                  className={cn(
                                    "px-3 py-1.5 rounded-sm border text-[12.5px] font-medium transition-colors cursor-pointer",
                                    active
                                      ? "border-[#0284C7] bg-[#0284C7] text-white"
                                      : "border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0284C7]"
                                  )}
                                >
                                  {tech}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 03 Delivery, Compliance & Context */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="03"
                      title="Compliance, Delivery & Timeline"
                      desc="Specify governance requirements, preferred engagement mode and regional team."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="asm-compliance" className={LABEL_CLASS}>
                          Compliance / Audit Requirement
                        </label>
                        <select
                          id="asm-compliance"
                          value={compliance}
                          onChange={(e) => setCompliance(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {PLATFORM_COMPLIANCE_FRAMEWORKS.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="asm-mode" className={LABEL_CLASS}>
                          Assessment Delivery Mode
                        </label>
                        <select
                          id="asm-mode"
                          value={deliveryMode}
                          onChange={(e) => setDeliveryMode(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {DELIVERY_MODES.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="asm-timeline" className={LABEL_CLASS}>
                          Preferred Start Timeline
                        </label>
                        <select
                          id="asm-timeline"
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
                      <div>
                        <label htmlFor="asm-office" className={LABEL_CLASS}>
                          Preferred TIS Labs Regional Office
                        </label>
                        <select
                          id="asm-office"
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
                    </div>

                    <div>
                      <label htmlFor="asm-notes" className={LABEL_CLASS}>
                        Environment Scale &amp; Specific Objectives *
                      </label>
                      <textarea
                        id="asm-notes"
                        rows={4}
                        required
                        value={workloadNotes}
                        onChange={(e) => setWorkloadNotes(e.target.value)}
                        placeholder="Describe approximate server/node/storage scale, upcoming audits, migration goals, or operational bottlenecks..."
                        className="w-full rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-3 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-all"
                      />
                    </div>
                  </div>

                  {/* 04 Contact Details */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="04"
                      title="Your Contact Details"
                      desc="We'll coordinate the technical discovery call directly with you."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="asm-name" className={LABEL_CLASS}>
                          Full Name *
                        </label>
                        <input
                          id="asm-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Full name"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="asm-email" className={LABEL_CLASS}>
                          Work Email *
                        </label>
                        <input
                          id="asm-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@organization.com"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="asm-phone" className={LABEL_CLASS}>
                          Phone Number *
                        </label>
                        <input
                          id="asm-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="asm-org" className={LABEL_CLASS}>
                          Organization Name *
                        </label>
                        <input
                          id="asm-org"
                          type="text"
                          required
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Company or institution"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="asm-role" className={LABEL_CLASS}>
                          Role / Designation *
                        </label>
                        <input
                          id="asm-role"
                          type="text"
                          required
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="e.g. Infrastructure Lead, CISO, CTO"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="asm-loc" className={LABEL_CLASS}>
                          City / Country
                        </label>
                        <input
                          id="asm-loc"
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g. Bengaluru, India"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5">
                      <label className="flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#475569] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={ndaRequired}
                          onChange={(e) => setNdaRequired(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded-sm border-[#CBD5E1] text-[#0284C7] focus:ring-[#0284C7]"
                        />
                        <span>
                          Request a mutual NDA before sharing infrastructure diagrams or audit details.
                        </span>
                      </label>
                      <label className="flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#475569] cursor-pointer">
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
                    </div>

                    <div className="mt-6 pt-6 border-t border-[#E2E8F0] flex justify-end">
                      <button
                        type="submit"
                        className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3 text-[14.5px] font-medium text-white hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer"
                      >
                        <span>Request Assessment</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sticky Dark Summary Rail */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-sm bg-[#061527] text-white border border-[#013163] p-7 space-y-6">
                <div className="pb-5 border-b border-white/12">
                  <TisLogo variant="light" layout="horizontal" size="sm" />
                  <h3 className="mt-5 text-[19px] font-medium text-white">
                    Assessment Brief
                  </h3>
                </div>

                <dl className="space-y-4 text-[13.5px] border-b border-white/12 pb-6">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Assessment Track
                    </dt>
                    <dd className="text-white font-medium">{assessmentTrack}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Sector &amp; Environment
                    </dt>
                    <dd className="text-slate-200">
                      {industry} · {environment}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      In-Scope Domains
                    </dt>
                    <dd className="text-slate-200">
                      {selectedDomains.length} domain{selectedDomains.length === 1 ? "" : "s"}
                      {selectedTech.length > 0 ? ` · ${selectedTech.length} technologies` : ""}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Regional Office &amp; Start
                    </dt>
                    <dd className="text-slate-200">
                      {office} · {timeline}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-2.5 text-[12.5px] text-slate-300 border-b border-white/12 pb-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400">
                    Deliverables Included
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#00D4FF] shrink-0 mt-0.5" strokeWidth={2.25} />
                    Risk, security &amp; bottleneck findings summary
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#00D4FF] shrink-0 mt-0.5" strokeWidth={2.25} />
                    Vendor-neutral modernization roadmap
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#00D4FF] shrink-0 mt-0.5" strokeWidth={2.25} />
                    Readout session with TIS Labs architects
                  </p>
                </div>

                <div className="space-y-2 text-[12.5px] text-slate-300">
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
