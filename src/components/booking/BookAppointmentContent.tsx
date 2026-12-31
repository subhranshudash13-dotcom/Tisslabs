"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Download,
  Globe,
  Mail,
  MapPin,
  Phone,
  Video,
} from "lucide-react";
import { TisLogo } from "@/components/brand/TisLogo";
import { cn } from "@/lib/utils";

const SERVICE_DOMAINS = [
  "Security & Compliance",
  "Linux & Enterprise Systems",
  "Virtualization & Cloud Infrastructure",
  "Cloud-Native & Container Platforms",
  "HPC & AI Infrastructure",
  "Enterprise Storage & Business Continuity",
  "Network & Connectivity Services",
  "Database & Data Platforms",
  "Automation & Observability",
  "Enterprise Applications & Integration",
  "Managed Services, Support & Enablement",
] as const;

const MEETING_PURPOSES = [
  "Architecture & Solution Scoping",
  "Technical Assessment / Audit",
  "Infrastructure Modernization",
  "HPC / AI Workload Sizing",
  "Proposal & Commercial Discussion",
  "Managed Services / AMC",
  "General Consultation",
] as const;

const DURATIONS = [
  { value: 30, label: "30 min" },
  { value: 45, label: "45 min" },
  { value: 60, label: "60 min" },
] as const;

const FORMATS = [
  { id: "video", label: "Video Call", icon: Video },
  { id: "phone", label: "Phone Call", icon: Phone },
  { id: "in-person", label: "In-Person", icon: MapPin },
] as const;

const OFFICE_LOCATIONS = [
  "Kolkata (HQ)",
  "Bengaluru",
  "Mumbai",
  "Delhi",
  "Dubai",
  "Sharjah",
  "Singapore",
] as const;

const TIMEZONES = [
  { value: "Asia/Kolkata", label: "IST — India Standard Time (UTC+5:30)", offsetMinutes: 330 },
  { value: "Asia/Dubai", label: "GST — Gulf Standard Time (UTC+4:00)", offsetMinutes: 240 },
  { value: "Asia/Singapore", label: "SGT — Singapore Time (UTC+8:00)", offsetMinutes: 480 },
  { value: "UTC", label: "UTC — Coordinated Universal Time (UTC+0:00)", offsetMinutes: 0 },
  { value: "Europe/London", label: "GMT — London (UTC+0:00)", offsetMinutes: 0 },
  { value: "Europe/Berlin", label: "CET — Central European Time (UTC+1:00)", offsetMinutes: 60 },
  { value: "America/New_York", label: "ET — Eastern Time (UTC-5:00)", offsetMinutes: -300 },
  { value: "America/Los_Angeles", label: "PT — Pacific Time (UTC-8:00)", offsetMinutes: -480 },
] as const;

const BASE_IST_SLOTS = [600, 660, 720, 840, 900, 960, 1020, 1080] as const;

const INDUSTRIES = [
  "Government & Public Sector",
  "Banking & Financial Services",
  "Manufacturing & Industrial",
  "Research & Education",
  "Healthcare & Life Sciences",
  "Technology, IT & Telecommunications",
  "Energy & Utilities",
  "Data Centers & Cloud Providers",
  "Aerospace & Defence",
  "Automotive & Engineering",
  "Other",
] as const;

const TIMELINES = [
  "Immediate (Within 30 days)",
  "1–3 Months",
  "3–6 Months",
  "6+ Months / Exploratory",
] as const;

interface DayOption {
  iso: string;
  weekday: string;
  dayNum: string;
  monthShort: string;
  fullLabel: string;
}

function getNextBusinessDays(count: number): DayOption[] {
  const days: DayOption[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  while (days.length < count) {
    const dow = cursor.getDay();
    if (dow !== 0 && dow !== 6) {
      days.push({
        iso: cursor.toISOString().slice(0, 10),
        weekday: cursor.toLocaleDateString("en-US", { weekday: "short" }),
        dayNum: String(cursor.getDate()),
        monthShort: cursor.toLocaleDateString("en-US", { month: "short" }),
        fullLabel: cursor.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function formatMinutesAsTime(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h24 = Math.floor(normalized / 60);
  const m = normalized % 60;
  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

function buildIcsFile(params: {
  reference: string;
  dateIso: string;
  istMinutes: number;
  duration: number;
  title: string;
  description: string;
  location: string;
}): string {
  const [y, mo, d] = params.dateIso.split("-").map(Number);
  const startUtc = new Date(Date.UTC(y, mo - 1, d, 0, params.istMinutes - 330));
  const endUtc = new Date(startUtc.getTime() + params.duration * 60_000);
  const fmt = (dt: Date) =>
    dt.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//TIS Labs//Consultation Booking//EN",
    "BEGIN:VEVENT",
    `UID:${params.reference}@tislabs.in`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(startUtc)}`,
    `DTEND:${fmt(endUtc)}`,
    `SUMMARY:${params.title}`,
    `DESCRIPTION:${params.description.replace(/\n/g, "\\n")}`,
    `LOCATION:${params.location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

const INPUT_CLASS =
  "w-full h-11 rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-all";

const LABEL_CLASS =
  "block text-[12px] font-semibold text-[#334155] mb-1.5";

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

export function BookAppointmentContent() {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_DOMAINS[4]);
  const [purpose, setPurpose] = useState<string>(MEETING_PURPOSES[0]);
  const [duration, setDuration] = useState<number>(30);
  const [format, setFormat] = useState<"video" | "phone" | "in-person">("video");
  const [office, setOffice] = useState<string>(OFFICE_LOCATIONS[0]);

  const [days, setDays] = useState<DayOption[]>([]);
  const [selectedDayIso, setSelectedDayIso] = useState<string>("");
  const [timezone, setTimezone] = useState<string>("Asia/Kolkata");
  const [selectedSlotIst, setSelectedSlotIst] = useState<number | null>(null);
  const [slotError, setSlotError] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [industry, setIndustry] = useState("");
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [notes, setNotes] = useState("");
  const [agreed, setAgreed] = useState(false);

  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    const nextDays = getNextBusinessDays(10);
    setDays(nextDays);
    if (nextDays[0]) setSelectedDayIso(nextDays[0].iso);

    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (TIMEZONES.some((t) => t.value === detected)) {
        setTimezone(detected);
      }
    } catch {
      // default IST
    }
  }, []);

  const tzInfo = useMemo(
    () => TIMEZONES.find((t) => t.value === timezone) ?? TIMEZONES[0],
    [timezone]
  );

  const selectedDay = useMemo(() => {
    const match = days.find((d) => d.iso === selectedDayIso);
    if (match) return match;
    if (!selectedDayIso) return null;
    const [y, mo, d] = selectedDayIso.split("-").map(Number);
    const dt = new Date(y, mo - 1, d);
    return {
      iso: selectedDayIso,
      weekday: dt.toLocaleDateString("en-US", { weekday: "short" }),
      dayNum: String(dt.getDate()),
      monthShort: dt.toLocaleDateString("en-US", { month: "short" }),
      fullLabel: dt.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };
  }, [days, selectedDayIso]);

  const tzOffsetDelta = tzInfo.offsetMinutes - 330;

  const formattedSelectedTime =
    selectedSlotIst !== null
      ? `${formatMinutesAsTime(selectedSlotIst + tzOffsetDelta)} – ${formatMinutesAsTime(
          selectedSlotIst + tzOffsetDelta + duration
        )}`
      : null;

  const formatLabel =
    format === "in-person"
      ? `In-Person (${office})`
      : format === "video"
        ? "Video Call"
        : "Phone Call";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (selectedSlotIst === null) {
      setSlotError(true);
      document
        .getElementById("booking-schedule")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setSlotError(false);
    setConfirmedRef(`TIS-${Math.floor(100000 + Math.random() * 900000)}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDownloadIcs = () => {
    if (!confirmedRef || !selectedDayIso || selectedSlotIst === null) return;
    const ics = buildIcsFile({
      reference: confirmedRef,
      dateIso: selectedDayIso,
      istMinutes: selectedSlotIst,
      duration,
      title: `TIS Labs Consultation: ${selectedService}`,
      description: `Reference: ${confirmedRef}\nPurpose: ${purpose}\nContact: ${fullName} (${email})\nNotes: ${notes || "N/A"}`,
      location: formatLabel,
    });
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tis-labs-consultation-${confirmedRef}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetBooking = () => {
    setConfirmedRef(null);
    setSelectedSlotIst(null);
    setSlotError(false);
    setNotes("");
    setAgreed(false);
  };

  return (
    <div className="overflow-x-clip bg-[#F6F9FC]">
      {/* Atmospheric Enterprise Hero */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%]"
        >
          <Image
            src="/images/ecosystem/intro-architecture.jpg"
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
            href="/"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-300 hover:text-[#00D4FF] transition-colors mb-7"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#00D4FF]">
                Book an Appointment
              </span>
            </div>
            <h1 className="text-[34px] sm:text-[46px] lg:text-[50px] font-medium leading-[1.06] tracking-[-0.035em] text-white text-balance">
              Book an Enterprise IT Consultation
            </h1>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.62] text-slate-200/90 max-w-xl">
              Schedule a focused session with a TIS Labs infrastructure
              architect to review your workloads, timelines and architecture
              options.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] text-slate-300/85">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#00D4FF]" strokeWidth={2.25} />
                Confirmation within 1 business day
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#00D4FF]" strokeWidth={2.25} />
                NDA available on request
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#00D4FF]" strokeWidth={2.25} />
                IST · GST · SGT coverage
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Single-Page Two-Column Booking Sheet */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          {confirmedRef ? (
            <div className="mx-auto max-w-2xl rounded-sm border border-[#CBD5E1] bg-white p-8 sm:p-12 text-center shadow-[0_18px_48px_-24px_rgba(10,37,64,0.16)]">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#059669]/12 text-[#059669] mb-5">
                <CheckCircle2 className="h-8 w-8" strokeWidth={1.85} />
              </div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#059669]">
                Booking Confirmed · {confirmedRef}
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[32px] font-medium tracking-[-0.025em] text-[#0A2540]">
                Your consultation is scheduled.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#475569]">
                Confirmation details for{" "}
                <span className="font-semibold text-[#0A2540]">{selectedService}</span>{" "}
                have been prepared for{" "}
                <span className="font-semibold text-[#0A2540]">{email}</span>.
              </p>

              <div className="mt-7 rounded-sm border border-[#E2E8F0] bg-[#F8FAFC] p-6 text-left text-[13.5px] divide-y divide-[#E2E8F0]">
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-[#64748B]">Date</span>
                  <span className="font-medium text-[#0A2540]">{selectedDay?.fullLabel}</span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-[#64748B]">Time</span>
                  <span className="font-medium text-[#0A2540]">
                    {formattedSelectedTime} ({tzInfo.value})
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-[#64748B]">Duration &amp; Format</span>
                  <span className="font-medium text-[#0A2540]">
                    {duration} min · {formatLabel}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-[#64748B]">Purpose</span>
                  <span className="font-medium text-[#0A2540]">{purpose}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#0A2540] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#0284C7] transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" strokeWidth={1.75} />
                  <span>Download Calendar Invite (.ics)</span>
                </button>
                <button
                  type="button"
                  onClick={resetBooking}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#CBD5E1] bg-white px-6 py-3 text-[14px] font-medium text-[#0A2540] hover:border-[#0A2540] transition-colors cursor-pointer"
                >
                  <span>Book Another Session</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* LEFT: Clean Unified Booking Form */}
              <div className="lg:col-span-8 rounded-sm border border-[#CBD5E1]/90 bg-white overflow-hidden shadow-[0_18px_48px_-24px_rgba(10,37,64,0.14)]">
                <div className="h-[3px] w-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]" />

                <div className="divide-y divide-[#E2E8F0]">
                  {/* BAND 01 — Consultation Topic */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="01"
                      title="Consultation Topic"
                      desc="Tell us what you'd like to discuss so we assign the right architect."
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="service" className={LABEL_CLASS}>
                          Service Domain *
                        </label>
                        <select
                          id="service"
                          value={selectedService}
                          onChange={(e) => setSelectedService(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {SERVICE_DOMAINS.map((domain) => (
                            <option key={domain} value={domain}>
                              {domain}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="purpose" className={LABEL_CLASS}>
                          Meeting Purpose *
                        </label>
                        <select
                          id="purpose"
                          value={purpose}
                          onChange={(e) => setPurpose(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {MEETING_PURPOSES.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className={LABEL_CLASS}>Duration</label>
                        <div className="grid grid-cols-3 rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] p-1 gap-1 h-11">
                          {DURATIONS.map((d) => (
                            <button
                              key={d.value}
                              type="button"
                              onClick={() => setDuration(d.value)}
                              className={cn(
                                "rounded-sm font-mono text-[12.5px] font-semibold transition-colors cursor-pointer",
                                duration === d.value
                                  ? "bg-[#061527] text-white"
                                  : "text-[#475569] hover:text-[#0A2540]"
                              )}
                            >
                              {d.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className={LABEL_CLASS}>Meeting Format</label>
                        <div className="grid grid-cols-3 rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] p-1 gap-1 h-11">
                          {FORMATS.map((f) => {
                            const Icon = f.icon;
                            return (
                              <button
                                key={f.id}
                                type="button"
                                onClick={() => setFormat(f.id)}
                                className={cn(
                                  "rounded-sm text-[12px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
                                  format === f.id
                                    ? "bg-[#0284C7] text-white"
                                    : "text-[#475569] hover:text-[#0A2540]"
                                )}
                              >
                                <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
                                <span className="truncate">{f.label.replace(" Call", "")}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {format === "in-person" && (
                      <div className="mt-4 sm:w-1/2 sm:pr-2">
                        <label htmlFor="office" className={LABEL_CLASS}>
                          Preferred TIS Labs Office
                        </label>
                        <select
                          id="office"
                          value={office}
                          onChange={(e) => setOffice(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {OFFICE_LOCATIONS.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {/* BAND 02 — Schedule & Timezone */}
                  <div id="booking-schedule" className="p-7 sm:p-9 scroll-mt-24">
                    <BandHeading
                      num="02"
                      title="Date, Timezone & Available Slot"
                      desc="Slots automatically adjust to your local timezone."
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                      <div>
                        <label htmlFor="timezone" className={LABEL_CLASS}>
                          Your Timezone
                        </label>
                        <select
                          id="timezone"
                          value={timezone}
                          onChange={(e) => {
                            setTimezone(e.target.value);
                            setSelectedSlotIst(null);
                          }}
                          className={INPUT_CLASS}
                        >
                          {TIMEZONES.map((tz) => (
                            <option key={tz.value} value={tz.value}>
                              {tz.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="booking-date" className={LABEL_CLASS}>
                          Select a Business Day *
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          required
                          min={days[0]?.iso}
                          value={selectedDayIso}
                          onChange={(e) => {
                            setSelectedDayIso(e.target.value);
                            setSelectedSlotIst(null);
                            setSlotError(false);
                          }}
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    {/* Compact one-row quick-pick chips for next 5 business days */}
                    <div className="flex flex-wrap items-center gap-2 mb-5">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#64748B] mr-1">
                        Quick pick:
                      </span>
                      {days.slice(0, 5).map((d) => {
                        const active = selectedDayIso === d.iso;
                        return (
                          <button
                            key={d.iso}
                            type="button"
                            onClick={() => {
                              setSelectedDayIso(d.iso);
                              setSelectedSlotIst(null);
                              setSlotError(false);
                            }}
                            className={cn(
                              "px-3 py-1.5 rounded-sm border text-[12px] font-medium transition-colors cursor-pointer",
                              active
                                ? "border-[#061527] bg-[#061527] text-white"
                                : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#0284C7] hover:text-[#013163]"
                            )}
                          >
                            {d.weekday}, {d.monthShort} {d.dayNum}
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-[12px] font-semibold text-[#334155]">
                          Select Time Slot ({tzInfo.value}) *
                        </label>
                        {slotError && (
                          <span className="text-[12px] font-medium text-red-600">
                            Please select a time slot
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {BASE_IST_SLOTS.map((istMin) => {
                          const localStart = istMin + tzOffsetDelta;
                          const active = selectedSlotIst === istMin;
                          return (
                            <button
                              key={istMin}
                              type="button"
                              onClick={() => {
                                setSelectedSlotIst(istMin);
                                setSlotError(false);
                              }}
                              className={cn(
                                "h-10 rounded-sm border font-mono text-[12.5px] font-medium transition-colors cursor-pointer",
                                active
                                  ? "border-[#0284C7] bg-[#0284C7] text-white"
                                  : slotError
                                    ? "border-red-300 bg-white text-[#0A2540] hover:border-[#0284C7]"
                                    : "border-[#E2E8F0] bg-white text-[#0A2540] hover:border-[#0284C7]"
                              )}
                            >
                              {formatMinutesAsTime(localStart)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* BAND 03 — Your Details */}
                  <div className="p-7 sm:p-9">
                    <BandHeading
                      num="03"
                      title="Your Details"
                      desc="We'll send the calendar invitation and meeting link to your work email."
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="fullName" className={LABEL_CLASS}>
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Rohan Mehta"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className={LABEL_CLASS}>
                          Work Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="rohan@company.com"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className={LABEL_CLASS}>
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="company" className={LABEL_CLASS}>
                          Company / Organization *
                        </label>
                        <input
                          id="company"
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Organization name"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="role" className={LABEL_CLASS}>
                          Role / Job Title
                        </label>
                        <input
                          id="role"
                          type="text"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="e.g. CTO, Head of IT"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="industry" className={LABEL_CLASS}>
                          Industry Sector
                        </label>
                        <select
                          id="industry"
                          value={industry}
                          onChange={(e) => setIndustry(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          <option value="">Select industry</option>
                          {INDUSTRIES.map((ind) => (
                            <option key={ind} value={ind}>
                              {ind}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-4">
                      <label htmlFor="timeline" className={LABEL_CLASS}>
                        Project Timeline
                      </label>
                      <select
                        id="timeline"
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

                    <div className="mt-4">
                      <label htmlFor="notes" className={LABEL_CLASS}>
                        Agenda / Technical Notes
                      </label>
                      <textarea
                        id="notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share workload details, objectives, or questions for the architect..."
                        className="w-full rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-all"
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
                        className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3 text-[14.5px] font-medium text-white hover:from-[#0A2540] hover:to-[#013163] transition-all cursor-pointer"
                      >
                        <span>Confirm Appointment</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: Sticky Live Summary Sidebar */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-sm bg-[#061527] text-white border border-[#013163] p-7 shadow-[0_20px_50px_-24px_rgba(6,21,39,0.45)]">
                <div className="pb-5 border-b border-white/12">
                  <TisLogo variant="light" layout="horizontal" size="sm" />
                  <h3 className="mt-5 text-[19px] font-medium tracking-[-0.015em] text-white">
                    Booking Summary
                  </h3>
                </div>

                <dl className="py-5 space-y-4 text-[13.5px] border-b border-white/12">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Service
                    </dt>
                    <dd className="text-white font-medium">{selectedService}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Purpose
                    </dt>
                    <dd className="text-slate-200">{purpose}</dd>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                        Duration
                      </dt>
                      <dd className="flex items-center gap-1.5 text-slate-200">
                        <Clock className="h-3.5 w-3.5 text-[#00D4FF]" strokeWidth={1.75} />
                        <span>{duration} min</span>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                        Format
                      </dt>
                      <dd className="text-slate-200 truncate">{formatLabel}</dd>
                    </div>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Date &amp; Time
                    </dt>
                    <dd className="flex items-start gap-1.5 text-white font-medium">
                      <Calendar className="h-3.5 w-3.5 text-[#00D4FF] shrink-0 mt-0.5" strokeWidth={1.75} />
                      <span>
                        {selectedDay && formattedSelectedTime
                          ? `${selectedDay.fullLabel} · ${formattedSelectedTime}`
                          : "Choose a slot in Section 02"}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF] mb-1">
                      Timezone
                    </dt>
                    <dd className="flex items-center gap-1.5 text-slate-300">
                      <Globe className="h-3.5 w-3.5 text-[#00D4FF] shrink-0" strokeWidth={1.75} />
                      <span>{tzInfo.value}</span>
                    </dd>
                  </div>
                </dl>

                <div className="py-5 border-b border-white/12 space-y-2.5 text-[12.5px] text-slate-300">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400 mb-2">
                    What happens next
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#00D4FF] shrink-0 mt-0.5" strokeWidth={2.25} />
                    Instant booking reference &amp; `.ics` calendar file
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#00D4FF] shrink-0 mt-0.5" strokeWidth={2.25} />
                    Architect assigned to your selected domain
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#00D4FF] shrink-0 mt-0.5" strokeWidth={2.25} />
                    Meeting link emailed before your session
                  </p>
                </div>

                <div className="pt-5 space-y-2 text-[12.5px] text-slate-300">
                  <a
                    href="tel:+913348020348"
                    className="flex items-center gap-2 hover:text-[#00D4FF] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#00D4FF]" strokeWidth={1.75} />
                    <span>+91 33 4802 0348</span>
                  </a>
                  <a
                    href="mailto:info@tislabs.in"
                    className="flex items-center gap-2 hover:text-[#00D4FF] transition-colors"
                  >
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
