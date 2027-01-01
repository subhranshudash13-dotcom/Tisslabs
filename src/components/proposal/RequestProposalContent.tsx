"use client";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Mail,
  Phone,
  Upload,
  X,
} from "lucide-react";
import { TisLogo } from "@/components/brand/TisLogo";
import {
  PLATFORM_DELIVERY_MODELS,
  PLATFORM_DEPLOYMENT_MODELS,
  PLATFORM_ECOSYSTEM_PREFERENCES,
  PLATFORM_INDUSTRIES,
  PLATFORM_OFFICES,
  PLATFORM_SERVICE_DOMAINS,
} from "@/data/platformForms";
import { cn } from "@/lib/utils";

const TIMELINES = [
  "Urgent (RFP due within 2 weeks)",
  "1–3 Months",
  "3–6 Months",
  "6–12 Months",
  "Budgetary / Next Fiscal Year",
] as const;

const BUDGET_STATUS = [
  "To Be Determined (Request Commercial Sizing)",
  "Budget Approved — Ready to Procure",
  "Budgetary Estimate for Planning",
  "Formal Tender / RFP Process",
] as const;

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ACCEPTED_EXT = [".pdf", ".doc", ".docx", ".xlsx"];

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

export function RequestProposalContent() {
  const [engagement, setEngagement] = useState<string>(PLATFORM_DELIVERY_MODELS[1]);
  const [industry, setIndustry] = useState<string>(PLATFORM_INDUSTRIES[0]);
  const [deploymentModel, setDeploymentModel] = useState<string>(PLATFORM_DEPLOYMENT_MODELS[0]);
  const [ecosystemPref, setEcosystemPref] = useState<string>(PLATFORM_ECOSYSTEM_PREFERENCES[0]);
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [office, setOffice] = useState<string>(PLATFORM_OFFICES[0]);
  const [location, setLocation] = useState("");
  const [budgetStatus, setBudgetStatus] = useState<string>(BUDGET_STATUS[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [scope, setScope] = useState("");
  const [rfpFile, setRfpFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState("");
  const [ndaRequired, setNdaRequired] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const toggleDomain = (d: string) => {
    setSelectedDomains((prev) =>
      prev.includes(d) ? prev.filter((item) => item !== d) : [...prev, d]
    );
  };

  const validateFile = (file: File | undefined) => {
    if (!file) return;
    const ext = "." + (file.name.split(".").pop()?.toLowerCase() ?? "");
    if (!ACCEPTED_EXT.includes(ext)) {
      setFileError("Please upload a PDF, DOC, DOCX, or XLSX file.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError("File size must not exceed 10 MB.");
      return;
    }
    setFileError(null);
    setRfpFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    validateFile(e.dataTransfer.files?.[0]);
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
    setRefCode(`TIS-RFP-${Math.floor(100000 + Math.random() * 900000)}`);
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
            src="/images/services/cta-blueprint.jpg"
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
                Request a Proposal
              </span>
            </div>
            <h1 className="text-[34px] sm:text-[46px] lg:text-[50px] font-medium leading-[1.06] tracking-[-0.035em] text-white text-balance">
              Request an IT Infrastructure Proposal
            </h1>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/90 max-w-xl">
              Submit your scope, delivery model and timeline for implementation,
              migration, architecture design, security or managed services
              proposals.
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
                  <span>Proposal Request Received · {refCode}</span>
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
                  Our solutions team is reviewing your scope.
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#475569]">
                  Thank you, <span className="font-semibold text-[#0A2540]">{fullName}</span>.
                  Your proposal brief for{" "}
                  <span className="font-semibold text-[#0A2540]">{engagement}</span>{" "}
                  has been routed to our {office} team and we will follow up at{" "}
                  <span className="font-semibold text-[#0A2540]">{email}</span>.
                </p>
              </div>

              <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[#E2E8F0] py-5 text-[13.5px]">
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                    Industry &amp; Model
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0A2540]">
                    {industry} · {deploymentModel}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                    Ecosystem Preference
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0A2540]">{ecosystemPref}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                    Timeline
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0A2540]">{timeline}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                    Commercial Stage
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0A2540]">{budgetStatus}</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/book-an-appointment"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#0A2540] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#0284C7] transition-colors"
                >
                  <Calendar className="h-4 w-4" strokeWidth={1.75} />
                  <span>Schedule a Scoping Call</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setRefCode(null);
                    setScope("");
                    setRfpFile(null);
                    setAgreed(false);
                  }}
                  className="rounded-sm border border-[#CBD5E1] px-6 py-3 text-[14px] font-medium text-[#0A2540] hover:border-[#0A2540] transition-colors cursor-pointer"
                >
                  Submit Another Proposal Request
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
                  {/* 01 Delivery Model & Domains */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="01"
                      title="Delivery Model & Service Scope"
                      desc="Aligned with TIS Labs' 7 delivery models and 11 technology domains."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                      <div>
                        <label htmlFor="rfp-eng" className={LABEL_CLASS}>
                          TIS Labs Delivery Model *
                        </label>
                        <select
                          id="rfp-eng"
                          value={engagement}
                          onChange={(e) => setEngagement(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {PLATFORM_DELIVERY_MODELS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="rfp-ind" className={LABEL_CLASS}>
                          Industry Sector *
                        </label>
                        <select
                          id="rfp-ind"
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
                        <label htmlFor="rfp-model" className={LABEL_CLASS}>
                          Target Deployment Model
                        </label>
                        <select
                          id="rfp-model"
                          value={deploymentModel}
                          onChange={(e) => setDeploymentModel(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {PLATFORM_DEPLOYMENT_MODELS.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="rfp-eco" className={LABEL_CLASS}>
                          Technology Ecosystem Preference
                        </label>
                        <select
                          id="rfp-eco"
                          value={ecosystemPref}
                          onChange={(e) => setEcosystemPref(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {PLATFORM_ECOSYSTEM_PREFERENCES.map((ec) => (
                            <option key={ec} value={ec}>
                              {ec}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <label className={LABEL_CLASS}>
                      Relevant Service Domains
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-1.5">
                      {PLATFORM_SERVICE_DOMAINS.map((d) => {
                        const active = selectedDomains.includes(d);
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() => toggleDomain(d)}
                            className={cn(
                              "px-4 py-2.5 rounded-sm border text-left text-[13.5px] font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer",
                              active
                                ? "border-[#0284C7] bg-[#0284C7]/8 text-[#013163]"
                                : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#94A3B8]"
                            )}
                          >
                            <span>{d}</span>
                            {active && (
                              <Check className="h-4 w-4 text-[#0284C7] shrink-0" strokeWidth={2.25} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 02 Timeline, Commercial Stage & RFP Brief */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="02"
                      title="Timeline, Commercial Stage & Documents"
                      desc="Provide scope details and optionally attach an RFP or BoM document."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="rfp-timeline" className={LABEL_CLASS}>
                          Target Timeline *
                        </label>
                        <select
                          id="rfp-timeline"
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
                        <label htmlFor="rfp-budget" className={LABEL_CLASS}>
                          Commercial / Procurement Stage
                        </label>
                        <select
                          id="rfp-budget"
                          value={budgetStatus}
                          onChange={(e) => setBudgetStatus(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {BUDGET_STATUS.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="rfp-office" className={LABEL_CLASS}>
                          Preferred TIS Labs Regional Office
                        </label>
                        <select
                          id="rfp-office"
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
                        <label htmlFor="rfp-loc" className={LABEL_CLASS}>
                          Deployment Location *
                        </label>
                        <input
                          id="rfp-loc"
                          type="text"
                          required
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="City / Country"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label htmlFor="rfp-scope" className={LABEL_CLASS}>
                        Scope of Work &amp; Technical Requirements *
                      </label>
                      <textarea
                        id="rfp-scope"
                        rows={4}
                        required
                        value={scope}
                        onChange={(e) => setScope(e.target.value)}
                        placeholder="Summarize workload requirements, target architecture, hardware/software scope, compliance needs, or deliverables expected..."
                        className="w-full rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-3 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-all"
                      />
                    </div>

                    {/* Optional RFP Upload */}
                    <div>
                      <label className={LABEL_CLASS}>
                        Attach RFP / BoM / Specification Document (Optional)
                      </label>
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragActive(true);
                        }}
                        onDragLeave={() => setDragActive(false)}
                        onDrop={handleDrop}
                        onClick={() => fileRef.current?.click()}
                        className={cn(
                          "rounded-sm border border-dashed p-5 text-center transition-colors cursor-pointer",
                          dragActive
                            ? "border-[#0284C7] bg-[#0284C7]/6"
                            : "border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#0284C7]"
                        )}
                      >
                        <input
                          ref={fileRef}
                          type="file"
                          accept=".pdf,.doc,.docx,.xlsx"
                          className="hidden"
                          onChange={(e) => validateFile(e.target.files?.[0])}
                        />
                        {rfpFile ? (
                          <div className="flex items-center justify-center gap-3 text-[13.5px] text-[#0A2540]">
                            <FileText className="h-4.5 w-4.5 text-[#0284C7]" strokeWidth={1.75} />
                            <span className="font-medium truncate max-w-xs">{rfpFile.name}</span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setRfpFile(null);
                              }}
                              className="text-slate-400 hover:text-red-600 cursor-pointer"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <Upload className="h-5 w-5 text-[#0284C7] mx-auto" strokeWidth={1.75} />
                            <p className="text-[13.5px] text-[#334155]">
                              Click to upload or drag &amp; drop your RFP / BoM
                            </p>
                            <p className="text-[12px] text-[#64748B]">
                              PDF, DOC, DOCX, or XLSX (max 10 MB)
                            </p>
                          </div>
                        )}
                      </div>
                      {fileError && (
                        <p className="mt-1.5 text-[12px] text-red-600">{fileError}</p>
                      )}
                    </div>
                  </div>

                  {/* 03 Contact Details */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="03"
                      title="Primary Contact Details"
                      desc="Where should we send follow-up questions and the formal proposal?"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="rfp-name" className={LABEL_CLASS}>
                          Full Name *
                        </label>
                        <input
                          id="rfp-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Full name"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="rfp-email" className={LABEL_CLASS}>
                          Work Email *
                        </label>
                        <input
                          id="rfp-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@organization.com"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="rfp-phone" className={LABEL_CLASS}>
                          Phone Number *
                        </label>
                        <input
                          id="rfp-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="rfp-org" className={LABEL_CLASS}>
                          Organization Name *
                        </label>
                        <input
                          id="rfp-org"
                          type="text"
                          required
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Company or institution"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="rfp-role" className={LABEL_CLASS}>
                          Role / Designation *
                        </label>
                        <input
                          id="rfp-role"
                          type="text"
                          required
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="e.g. CIO, Head of Infrastructure, Procurement Manager"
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
                        <span>Please send a mutual NDA before we share detailed architecture specs.</span>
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
                        className="group inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3 text-[14.5px] font-medium text-white hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer"
                      >
                        <span>Submit Proposal Request</span>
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
                    Proposal Brief
                  </h3>
                </div>

                <dl className="space-y-4 text-[13.5px] border-b border-white/12 pb-6">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Delivery Model
                    </dt>
                    <dd className="text-white font-medium">{engagement}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Sector &amp; Ecosystem
                    </dt>
                    <dd className="text-slate-200">
                      {industry} · {ecosystemPref}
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
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Domains Selected
                    </dt>
                    <dd className="text-slate-200">
                      {selectedDomains.length > 0
                        ? `${selectedDomains.length} domain${selectedDomains.length > 1 ? "s" : ""}`
                        : "Optional — select in Section 01"}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-2.5 text-[12.5px] text-slate-300 border-b border-white/12 pb-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400">
                    Proposal Process
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#00D4FF] shrink-0 mt-0.5" strokeWidth={2.25} />
                    Scope validation within 1 business day
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#00D4FF] shrink-0 mt-0.5" strokeWidth={2.25} />
                    Architecture &amp; commercial sizing by engineers
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#00D4FF] shrink-0 mt-0.5" strokeWidth={2.25} />
                    Mutual NDA supported upon request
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
