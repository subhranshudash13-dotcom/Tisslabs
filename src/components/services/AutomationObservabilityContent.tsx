"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BellRing,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cog,
  Gauge,
  Globe2,
  Layers,
  RefreshCw,
  Rocket,
  ScrollText,
  Server,
  ShieldCheck,
  Sliders,
  Waypoints,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { AutomationHeroVisual } from "./AutomationHeroVisual";
import { cn } from "@/lib/utils";

const AUTO_SERVICES: readonly {
  num: string;
  title: string;
  description: string;
  icon: LucideIcon;
  bullets: readonly string[];
}[] = [
  {
    num: "01",
    title: "Infrastructure Automation",
    description:
      "Automate repetitive infrastructure tasks and establish consistent operational processes across your environment.",
    icon: Cog,
    bullets: [
      "Automated server provisioning",
      "Infrastructure configuration management",
      "Operating system deployment",
      "Automated patch management",
      "Infrastructure lifecycle management",
      "Automated maintenance workflows",
    ],
  },
  {
    num: "02",
    title: "Infrastructure as Code",
    description:
      "Manage infrastructure through version-controlled, repeatable and standardized configurations.",
    icon: Code2,
    bullets: [
      "Infrastructure as Code implementation",
      "Automated infrastructure deployment",
      "Configuration templates",
      "Environment standardization",
      "Infrastructure change management",
      "Automated resource provisioning",
    ],
  },
  {
    num: "03",
    title: "Configuration Management",
    description:
      "Maintain consistency across large-scale IT environments while minimizing configuration errors and operational drift.",
    icon: Sliders,
    bullets: [
      "Centralized configuration management",
      "Automated policy enforcement",
      "Configuration drift detection",
      "Server configuration standardization",
      "Automated compliance checks",
      "Configuration lifecycle management",
    ],
  },
  {
    num: "04",
    title: "Infrastructure Monitoring",
    description:
      "Gain real-time visibility into the health, availability and performance of your infrastructure.",
    icon: Activity,
    bullets: [
      "Server and operating system monitoring",
      "Network and storage monitoring",
      "Cloud infrastructure monitoring",
      "Container and Kubernetes monitoring",
      "Resource utilization tracking",
      "Infrastructure health dashboards",
    ],
  },
  {
    num: "05",
    title: "Application & Platform Observability",
    description:
      "Understand how applications and infrastructure interact through integrated telemetry and performance insights.",
    icon: Waypoints,
    bullets: [
      "Application performance monitoring",
      "Metrics, logs and traces",
      "Distributed tracing",
      "Application dependency mapping",
      "Log aggregation and analysis",
      "Service health monitoring",
    ],
  },
  {
    num: "06",
    title: "Intelligent Alerting & Incident Response",
    description:
      "Identify potential issues earlier and reduce the time required to diagnose and resolve infrastructure incidents.",
    icon: BellRing,
    bullets: [
      "Threshold-based alerting",
      "Alert correlation and filtering",
      "Incident escalation workflows",
      "Root cause analysis support",
      "Automated incident notifications",
      "Automated remediation workflows",
    ],
  },
  {
    num: "07",
    title: "Operational Workflow Automation",
    description:
      "Streamline day-to-day IT operations through automated processes and integrated workflows.",
    icon: Workflow,
    bullets: [
      "IT operations runbooks",
      "Automated service requests",
      "Scheduled maintenance workflows",
      "Backup and recovery automation",
      "Automated health checks",
      "Operational reporting",
    ],
  },
] as const;

const PILLARS: readonly {
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
}[] = [
  {
    title: "Metrics",
    subtitle: "Know What Is Happening",
    description:
      "Monitor infrastructure utilization, application performance, system health and service availability through measurable operational indicators.",
    icon: Gauge,
    gradient: "from-[#0284C7] via-[#0EA5E9] to-[#00D4FF]",
  },
  {
    title: "Logs",
    subtitle: "Understand What Happened",
    description:
      "Centralize and analyze system and application logs to investigate incidents, identify errors and improve troubleshooting.",
    icon: ScrollText,
    gradient: "from-[#0F766E] via-[#0891B2] to-[#2DD4BF]",
  },
  {
    title: "Traces",
    subtitle: "Understand Why It Happened",
    description:
      "Follow requests across distributed applications and services to identify latency, dependencies and performance bottlenecks.",
    icon: Waypoints,
    gradient: "from-[#1B1C5E] via-[#4F46E5] to-[#0284C7]",
  },
] as const;

const LIFECYCLE_STAGES: readonly {
  stage: string;
  capability: string;
  icon: LucideIcon;
}[] = [
  { stage: "Provision", capability: "Automated infrastructure deployment", icon: Server },
  { stage: "Configure", capability: "Standardized system configurations", icon: Cog },
  { stage: "Deploy", capability: "Repeatable application and platform deployments", icon: Rocket },
  { stage: "Monitor", capability: "Continuous infrastructure and service monitoring", icon: Activity },
  { stage: "Respond", capability: "Automated alerts and remediation workflows", icon: BellRing },
  { stage: "Optimize", capability: "Performance and resource utilization improvements", icon: Gauge },
] as const;

const TECH_CATEGORIES: readonly {
  category: string;
  technologies: string;
  icon: LucideIcon;
  logo?: string;
}[] = [
  {
    category: "Infrastructure Automation",
    technologies: "Ansible, Terraform, OpenTofu",
    icon: Cog,
    logo: "/images/tech/ansible.svg",
  },
  {
    category: "Configuration Management",
    technologies: "Ansible, Puppet, Chef",
    icon: Sliders,
  },
  {
    category: "Infrastructure Provisioning",
    technologies: "Terraform, OpenTofu, Packer",
    icon: Code2,
  },
  {
    category: "Monitoring",
    technologies: "Prometheus, Zabbix, Nagios",
    icon: Activity,
    logo: "/images/tech/prometheus.svg",
  },
  {
    category: "Visualization",
    technologies: "Grafana, Kibana",
    icon: Gauge,
  },
  {
    category: "Log Management",
    technologies: "Elasticsearch, Logstash, Fluentd, Loki",
    icon: ScrollText,
  },
  {
    category: "Distributed Tracing",
    technologies: "Jaeger, OpenTelemetry",
    icon: Waypoints,
  },
  {
    category: "Application Performance",
    technologies: "Dynatrace, Datadog, New Relic",
    icon: Rocket,
  },
  {
    category: "Kubernetes Observability",
    technologies: "Prometheus, Grafana, OpenTelemetry",
    icon: Layers,
  },
  {
    category: "Workflow Automation",
    technologies: "Ansible Automation Platform, Rundeck",
    icon: Workflow,
  },
] as const;

const REACTIVE_VS_PROACTIVE = [
  {
    traditional: "Manual infrastructure provisioning",
    modern: "Automated infrastructure provisioning",
  },
  {
    traditional: "Repetitive administrative tasks",
    modern: "Standardized and repeatable workflows",
  },
  {
    traditional: "Disconnected monitoring tools",
    modern: "Centralized operational visibility",
  },
  {
    traditional: "Delayed issue detection",
    modern: "Early issue detection",
  },
  {
    traditional: "Time-consuming troubleshooting",
    modern: "Faster incident resolution",
  },
  {
    traditional: "Inconsistent configurations",
    modern: "Consistent infrastructure configurations",
  },
  {
    traditional: "Limited operational visibility",
    modern: "Data-driven operational decisions",
  },
] as const;

const IMPLEMENTATION_STEPS = [
  {
    step: "01",
    title: "01. Discover",
    description:
      "Assess your existing infrastructure, operational workflows, monitoring tools and repetitive manual processes.",
  },
  {
    step: "02",
    title: "02. Design",
    description:
      "Define an automation and observability architecture aligned with your infrastructure and operational objectives.",
  },
  {
    step: "03",
    title: "03. Implement",
    description:
      "Deploy automation frameworks, monitoring platforms, dashboards and operational workflows.",
  },
  {
    step: "04",
    title: "04. Integrate",
    description:
      "Connect infrastructure, applications, cloud environments and existing IT management tools.",
  },
  {
    step: "05",
    title: "05. Validate",
    description:
      "Test automated processes, monitoring coverage, alerting mechanisms and operational workflows.",
  },
  {
    step: "06",
    title: "06. Continuously Improve",
    description:
      "Refine automation, monitoring policies and operational processes as your environment evolves.",
  },
] as const;

const WHY_TIS: readonly {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Infrastructure-First Expertise",
    description:
      "We understand the underlying compute, storage, networking, cloud and operating system environments that automation and observability platforms depend on.",
    icon: Server,
  },
  {
    title: "Automation Beyond Individual Tools",
    description:
      "We focus on creating repeatable operational processes rather than simply deploying automation software.",
    icon: RefreshCw,
  },
  {
    title: "Enterprise & Open-Source Technologies",
    description:
      "Build flexible solutions using commercial platforms, open-source technologies or hybrid technology stacks.",
    icon: Globe2,
  },
  {
    title: "Operational Continuity",
    description:
      "We design solutions that help reduce operational complexity while maintaining control over critical infrastructure.",
    icon: ShieldCheck,
  },
] as const;

const FAQS = [
  {
    q: "What IT processes can be automated?",
    a: "Infrastructure provisioning, configuration management, patching, deployments, backups, health checks, monitoring and incident response workflows can all be automated.",
  },
  {
    q: "What is the difference between monitoring and observability?",
    a: "Monitoring tracks predefined system health and performance indicators. Observability helps teams understand the internal behavior of systems through metrics, logs and traces.",
  },
  {
    q: "Can automation be implemented in our existing infrastructure?",
    a: "Yes. Automation can be introduced incrementally across existing physical, virtualized, cloud and hybrid environments.",
  },
  {
    q: "Do you support open-source monitoring platforms?",
    a: "Yes. We can design monitoring and observability solutions using open-source technologies such as Prometheus, Grafana and OpenTelemetry.",
  },
  {
    q: "Can you automate incident remediation?",
    a: "Yes. Predefined remediation workflows can be configured for suitable incidents, with appropriate safeguards and approval mechanisms.",
  },
  {
    q: "Do you provide ongoing monitoring and automation support?",
    a: "Yes. Ongoing monitoring, maintenance and operational support can be structured according to your service requirements.",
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
        className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
      />
      <span
        className={cn(
          "font-sans text-[12.5px] font-semibold tracking-[0.02em]",
          dark ? "text-[#00D4FF]" : "text-[#0284C7]"
        )}
      >
        {label}
      </span>
    </div>
  );
}

const STEP_MS = 3600;

export function AutomationObservabilityContent() {
  const [activeService, setActiveService] = useState(0);
  const [activeLifecycle, setActiveLifecycle] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [stagePaused, setStagePaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    if (stagePaused || reduced) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % IMPLEMENTATION_STEPS.length);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [stagePaused, reduced]);

  const currentService = AUTO_SERVICES[activeService];
  const CurrentServiceIcon = currentService.icon;

  return (
    <div className="bg-white overflow-x-clip">
      {/* HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[calc(100svh-4rem)] lg:max-h-[700px] flex items-center">
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { scale: [1.02, 1.07, 1.02] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/services/automation.jpg"
            alt="Infrastructure automation and observability systems"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-32"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(98deg, rgba(4,13,25,0.95) 0%, rgba(4,19,38,0.84) 48%, rgba(15,118,110,0.42) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_76%_24%,rgba(0,212,255,0.18)_0%,transparent_65%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-12 sm:py-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-sans text-[13px] font-medium text-slate-300 hover:text-[#00D4FF] transition-colors mb-7"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span>Back to Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <SectionEyebrow label="AUTOMATION & OBSERVABILITY" dark />
              <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.035em] text-white">
                Less Manual Work. More Operational Intelligence.
              </h1>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Automate repetitive processes, gain complete visibility into
                your infrastructure and build IT environments that respond
                faster to change.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact-us#contact-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.48)] hover:bg-[#E0F2FE] transition-all"
                >
                  <span>Automate Your Infrastructure</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </Link>
                <Link
                  href="/book-an-appointment"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.08] backdrop-blur-md px-6 py-3 font-sans text-[14.5px] font-medium text-white hover:bg-white/[0.16] transition-colors"
                >
                  <span>Request a Consultation</span>
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <AutomationHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 — IT Operations, Reimagined */}
      <section className="relative bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-6 md:px-8 lg:px-12"
        >
          <div className="grid h-full grid-cols-2 lg:grid-cols-4 border-l border-dashed border-[#E2E8F0]/75">
            <div className="border-r border-dashed border-[#E2E8F0]/75" />
            <div className="border-r border-dashed border-[#E2E8F0]/75" />
            <div className="hidden lg:block border-r border-dashed border-[#E2E8F0]/75" />
            <div className="hidden lg:block border-r border-dashed border-[#E2E8F0]/75" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-5"
            >
              <div>
                <SectionEyebrow label="Overview" />
                <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                  IT Operations, Reimagined
                </h2>
              </div>
              <div className="space-y-4 font-sans text-[15.5px] leading-[1.68] text-[#334155]">
                <p>
                  Modern infrastructure environments are becoming increasingly
                  complex. Managing servers, applications, networks, containers
                  and cloud resources manually is no longer efficient or
                  sustainable.
                </p>
                <p>
                  TIS Labs helps organizations introduce automation and
                  observability across their technology environments, reducing
                  operational overhead while improving reliability, visibility
                  and control.
                </p>
                <p className="text-[#475569]">
                  From infrastructure provisioning to real-time monitoring, we
                  help IT teams move from reactive operations to proactive
                  infrastructure management.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#041223] shadow-[0_26px_60px_-24px_rgba(1,49,99,0.22)]">
                <Image
                  src="/images/services/automation.jpg"
                  alt="Automated enterprise operations and observability dashboard"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#040D19]/42 via-transparent to-[#14B8A6]/14"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Interactive 7-Service Master Showcase */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Services" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Our Automation &amp; Observability Services
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-2">
              {AUTO_SERVICES.map((service, idx) => {
                const isActive = idx === activeService;
                const Icon = service.icon;
                return (
                  <button
                    key={service.num}
                    type="button"
                    onClick={() => setActiveService(idx)}
                    onMouseEnter={() => setActiveService(idx)}
                    className={cn(
                      "relative w-full overflow-hidden rounded-xl border px-4 py-3.5 text-left flex items-center justify-between gap-3 transition-all duration-300 cursor-pointer",
                      isActive
                        ? "border-[#0284C7]/50 bg-white shadow-[0_14px_34px_-20px_rgba(1,49,99,0.22)]"
                        : "border-[#E2E8F0] bg-white/65 hover:border-[#CBD5E1] hover:bg-white"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="auto-service-active-bar"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="pointer-events-none absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#013163] to-[#00D4FF]"
                      />
                    )}
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                          isActive
                            ? "bg-gradient-to-br from-[#013163] to-[#0284C7] text-white"
                            : "bg-[#EFF6FF] text-[#0284C7]"
                        )}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.85} />
                      </span>
                      <span
                        className={cn(
                          "font-display text-[14.5px] font-semibold truncate transition-colors",
                          isActive ? "text-[#0A2540]" : "text-[#475569]"
                        )}
                      >
                        {service.num}. {service.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-all",
                        isActive ? "text-[#0284C7] translate-x-0.5" : "text-slate-300"
                      )}
                      strokeWidth={2}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-full overflow-hidden rounded-3xl border border-[#CBD5E1]/70 bg-[#041223] text-white p-8 sm:p-10 flex flex-col justify-between shadow-[0_28px_70px_-24px_rgba(4,18,35,0.48)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 right-[8%] h-[280px] w-[360px] rounded-full bg-[#14B8A6]/18 blur-[100px]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentService.num}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="relative z-10 flex-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#00D4FF] text-[#040D19] shadow-[0_12px_28px_-10px_rgba(0,212,255,0.55)]">
                          <CurrentServiceIcon className="h-5.5 w-5.5" strokeWidth={2} />
                        </span>
                        <span className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 font-sans text-[12px] font-medium text-[#7DD3FC] tabular-nums">
                          {currentService.num} of 07
                        </span>
                      </div>

                      <h3 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.025em] text-white">
                        {currentService.title}
                      </h3>
                      <p className="mt-3 font-sans text-[15.5px] leading-[1.64] text-slate-200/92 max-w-[54ch]">
                        {currentService.description}
                      </p>

                      <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {currentService.bullets.map((bullet) => (
                          <div
                            key={bullet}
                            className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3 font-sans text-[13.5px] font-medium text-slate-100"
                          >
                            <CheckCircle2
                              className="h-4 w-4 text-[#00D4FF] shrink-0"
                              strokeWidth={2}
                            />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/12">
                      <Link
                        href="/contact-us#contact-form"
                        className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 font-sans text-[14px] font-semibold text-[#040D19] hover:bg-[#E0F2FE] transition-all"
                      >
                        <span>Request a Proposal</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          strokeWidth={2}
                        />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — The Three Pillars of Observability */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mx-auto text-center mb-11">
            <div className="inline-flex justify-center">
              <SectionEyebrow label="Observability" />
            </div>
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              The Three Pillars of Observability
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.title}
                  initial={reduced ? undefined : { opacity: 0, y: 22, scale: 0.96 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: "spring", stiffness: 240, damping: 22, delay: idx * 0.08 }}
                  className={cn(
                    "relative overflow-hidden rounded-3xl bg-gradient-to-br p-7 sm:p-8 text-white shadow-[0_24px_56px_-22px_rgba(1,49,99,0.34)] hover:-translate-y-1 transition-transform duration-300",
                    pillar.gradient
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/15 blur-2xl"
                  />
                  <span className="relative z-10 mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                    <Icon className="h-6 w-6 text-white" strokeWidth={1.9} />
                  </span>
                  <h3 className="relative z-10 font-display text-[26px] font-bold tracking-[-0.025em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="relative z-10 mt-1 font-sans text-[14px] font-semibold text-white/90">
                    {pillar.subtitle}
                  </p>
                  <p className="relative z-10 mt-4 font-sans text-[14.5px] leading-[1.6] text-white/92">
                    {pillar.description}
                  </p>
                </motion.article>
              );
            })}
          </div>

          <p className="mt-8 text-center font-sans text-[15.5px] font-medium text-[#475569] max-w-2xl mx-auto">
            Together, metrics, logs and traces create a clearer picture of your
            entire technology environment.
          </p>
        </div>
      </section>

      {/* SECTION 4 — Automation Across the Infrastructure Lifecycle */}
      <section className="relative overflow-hidden bg-[#040D19] text-white border-b border-white/10 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[12%] h-[320px] w-[420px] rounded-full bg-[#0284C7]/22 blur-[120px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Lifecycle" dark />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
              Automation Across the Infrastructure Lifecycle
            </h2>
            <p className="mt-3 font-sans text-[14.5px] font-medium text-[#7DD3FC]">
              Provision → Configure → Deploy → Monitor → Respond → Optimize
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LIFECYCLE_STAGES.map((item, idx) => {
              const Icon = item.icon;
              const isFocused = idx === activeLifecycle;
              return (
                <button
                  key={item.stage}
                  type="button"
                  onMouseEnter={() => setActiveLifecycle(idx)}
                  onClick={() => setActiveLifecycle(idx)}
                  className={cn(
                    "relative overflow-hidden rounded-2xl border p-6 text-left flex flex-col justify-between transition-all duration-300 cursor-pointer",
                    isFocused
                      ? "border-[#00D4FF]/60 bg-[#082240]/92 shadow-[0_20px_48px_-20px_rgba(0,212,255,0.4)] -translate-y-0.5"
                      : "border-white/12 bg-white/[0.04] hover:border-white/25"
                  )}
                >
                  {isFocused && (
                    <motion.span
                      layoutId="auto-lifecycle-top"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                        isFocused
                          ? "bg-gradient-to-br from-[#0284C7] to-[#00D4FF] text-[#040D19]"
                          : "bg-white/[0.06] text-[#7DD3FC]"
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="font-sans text-[12px] font-semibold text-slate-400 tabular-nums">
                      {idx + 1} / {LIFECYCLE_STAGES.length}
                    </span>
                  </div>
                  <h3 className="font-display text-[20px] font-bold text-white">
                    {item.stage}
                  </h3>
                  <p className="mt-1.5 font-sans text-[14px] leading-[1.55] text-slate-300">
                    {item.capability}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 — Technology Ecosystem (5×2 Balanced Grid) */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-11">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
                Technology Ecosystem
              </h2>
              <p className="mt-3 font-sans text-[15.5px] leading-[1.6] text-[#475569]">
                We design automation and observability solutions around
                established enterprise and open-source technologies.
              </p>
            </div>
            <Link
              href="/ecosystem"
              className="group shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 font-sans text-[14px] font-medium text-white hover:from-[#0A2540] hover:to-[#013163] transition-all"
            >
              <span>Explore Our Ecosystem</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.9}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {TECH_CATEGORIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.category}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-5 hover:border-[#0284C7]/45 hover:shadow-[0_14px_30px_-20px_rgba(1,49,99,0.18)] transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF8FF] text-[#0284C7]">
                      <Icon className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    {item.logo && (
                      <Image
                        src={item.logo}
                        alt={item.category}
                        width={40}
                        height={20}
                        unoptimized
                        className="h-4.5 w-auto object-contain"
                      />
                    )}
                  </div>
                  <h3 className="font-display text-[14.5px] font-semibold text-[#0A2540] leading-snug">
                    {item.category}
                  </h3>
                  <p className="mt-1.5 font-sans text-[13px] leading-[1.52] text-[#475569]">
                    {item.technologies}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6 — Move From Reactive to Proactive IT (Clean Table Card) */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <SectionEyebrow label="Comparison" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Move From Reactive to Proactive IT
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_12px_32px_-24px_rgba(10,37,64,0.14)]">
            <div className="grid grid-cols-1 md:grid-cols-2 bg-[#0A2540] text-white">
              <div className="px-6 sm:px-8 py-4 md:border-r md:border-white/12">
                <h3 className="font-display text-[14px] font-semibold text-slate-200">
                  Traditional IT Operations
                </h3>
              </div>
              <div className="px-6 sm:px-8 py-4 border-t border-white/10 md:border-t-0">
                <h3 className="font-display text-[14px] font-semibold text-[#7DD3FC]">
                  Modern Automated Operations
                </h3>
              </div>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {REACTIVE_VS_PROACTIVE.map((row) => (
                <div
                  key={row.traditional}
                  className="grid grid-cols-1 md:grid-cols-2 transition-colors hover:bg-[#F8FBFF]"
                >
                  <div className="px-6 sm:px-8 py-4.5 md:border-r md:border-[#E2E8F0] flex items-center">
                    <span className="font-sans text-[15px] text-[#475569]">
                      {row.traditional}
                    </span>
                  </div>
                  <div className="px-6 sm:px-8 py-4.5 flex items-center gap-3 bg-[#FAFBFD]/60 md:bg-transparent">
                    <ArrowRight
                      className="h-4 w-4 text-[#0284C7] shrink-0"
                      strokeWidth={2}
                    />
                    <span className="font-sans text-[15px] font-medium text-[#0A2540]">
                      {row.modern}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — Our Implementation Approach (6-Stage Rail) */}
      <section
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20"
        onMouseEnter={() => setStagePaused(true)}
        onMouseLeave={() => setStagePaused(false)}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Methodology" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Our Implementation Approach
            </h2>
          </div>

          <div className="relative hidden lg:block mb-5 px-[8%]">
            <div className="h-[2px] w-full rounded-full bg-[#DCE6F0] overflow-hidden">
              <motion.div
                initial={false}
                animate={{
                  width: `${(activeStage / (IMPLEMENTATION_STEPS.length - 1)) * 100}%`,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
              />
            </div>
            <div className="absolute inset-x-[8%] top-1/2 -translate-y-1/2 flex justify-between">
              {IMPLEMENTATION_STEPS.map((stage, idx) => {
                const isActive = idx === activeStage;
                const isPast = idx < activeStage;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    aria-label={stage.title}
                    className={cn(
                      "h-3 w-3 rounded-full ring-4 ring-[#F6F9FC] transition-all cursor-pointer",
                      isActive
                        ? "bg-[#0284C7] scale-125 shadow-[0_0_12px_rgba(2,132,199,0.55)]"
                        : isPast
                          ? "bg-[#013163]"
                          : "bg-[#CBD5E1]"
                    )}
                  />
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {IMPLEMENTATION_STEPS.map((stage, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border p-6 text-left flex flex-col justify-between transition-all duration-300 cursor-pointer",
                    isActive
                      ? "border-[#0284C7]/45 bg-white shadow-[0_22px_48px_-22px_rgba(1,49,99,0.22)] -translate-y-1"
                      : "border-[#E2E8F0] bg-white/80 hover:border-[#CBD5E1] hover:bg-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="auto-approach-top-beam"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
                    />
                  )}
                  <div>
                    <h3 className="font-display text-[18px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-[14px] leading-[1.6] text-[#475569]">
                      {stage.description}
                    </p>
                  </div>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#E8F3FB]"
                    >
                      <motion.span
                        key={`${activeStage}-${stagePaused ? "p" : "r"}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={
                          stagePaused || reduced
                            ? { duration: 0.2 }
                            : { duration: STEP_MS / 1000, ease: "linear" }
                        }
                        className="block h-full w-full origin-left bg-gradient-to-r from-[#0284C7] to-[#14B8A6]"
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 — Why TIS Labs? */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Why TIS Labs?" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Why TIS Labs?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WHY_TIS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={reduced ? undefined : { opacity: 0, y: 16 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-7 hover:border-[#0284C7]/45 hover:bg-white hover:shadow-[0_20px_46px_-22px_rgba(1,49,99,0.18)] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white group-hover:border-transparent transition-all">
                      <Icon className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                    <div>
                      <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                        {item.title}
                      </h3>
                      <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9 — Frequently Asked Questions */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-8">
          <div className="mb-10 text-center">
            <div className="inline-flex justify-center">
              <SectionEyebrow label="FAQ" />
            </div>
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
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
                    "overflow-hidden rounded-2xl border transition-colors",
                    isOpen
                      ? "border-[#0284C7]/45 bg-white shadow-sm"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-[16px] font-semibold text-[#0A2540]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4.5 w-4.5 text-[#0284C7] shrink-0 transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                      strokeWidth={2}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 font-sans text-[15px] leading-[1.64] text-[#475569] pr-12">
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

      {/* SECTION 10 — Final Call to Action */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[420px] sm:min-h-[460px] flex items-center">
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, 30, -14, 0], y: [0, -18, 12, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-[10%] h-[380px] w-[520px] rounded-full bg-[#0284C7]/28 blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, -24, 16, 0], y: [0, 18, -14, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 left-[12%] h-[360px] w-[480px] rounded-full bg-[#14B8A6]/24 blur-[120px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <SectionEyebrow label="Automation & Observability" dark />
              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Let Your Infrastructure Do More on Its Own.
              </h2>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Reduce repetitive work, improve visibility and give your IT
                teams the freedom to focus on what matters next.
              </p>
            </motion.div>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5 lg:flex lg:justify-end"
            >
              <div className="relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/18 bg-[#041326]/65 backdrop-blur-xl p-6 sm:p-7 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.72)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
                />
                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact-us#contact-form"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)] hover:bg-[#E0F2FE] transition-all"
                  >
                    <span>Speak to an Automation Expert</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </Link>
                  <Link
                    href="/contact-us#contact-form"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.08] px-6 py-3.5 font-sans text-[14.5px] font-medium text-white hover:bg-white/[0.16] transition-all"
                  >
                    <span>Request a Proposal</span>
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
