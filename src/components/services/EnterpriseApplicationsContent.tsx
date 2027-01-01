"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AppWindow,
  ArrowLeft,
  ArrowRight,
  Boxes,
  Building2,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  Globe,
  Headphones,
  Layers,
  MessageSquareShare,
  Network,
  RefreshCw,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { EnterpriseAppsHeroVisual } from "./EnterpriseAppsHeroVisual";
import { cn } from "@/lib/utils";

const CHALLENGES: readonly { challenge: string; approach: string }[] = [
  {
    challenge: "Disconnected business applications",
    approach: "Enterprise application integration",
  },
  {
    challenge: "Legacy application environments",
    approach: "Application modernization",
  },
  {
    challenge: "Complex software deployments",
    approach: "Standardized deployment and configuration",
  },
  {
    challenge: "Fragmented enterprise data",
    approach: "API and middleware integration",
  },
  {
    challenge: "Unreliable application infrastructure",
    approach: "Performance and availability optimization",
  },
  {
    challenge: "Growing operational complexity",
    approach: "Centralized application management",
  },
];

const APP_SERVICES: readonly {
  num: string;
  title: string;
  description: string;
  icon: LucideIcon;
  bullets: readonly string[];
}[] = [
  {
    num: "01",
    title: "Enterprise Application Deployment",
    description:
      "Deploy enterprise applications on infrastructure designed for reliability, security and scalability.",
    icon: Server,
    bullets: [
      "Application infrastructure assessment",
      "Environment sizing and planning",
      "Application server deployment",
      "Production environment configuration",
      "Development and testing environments",
      "Deployment validation",
    ],
  },
  {
    num: "02",
    title: "Enterprise Application Integration",
    description:
      "Enable seamless communication between enterprise applications, platforms and business systems.",
    icon: Workflow,
    bullets: [
      "ERP and CRM integration",
      "Application-to-application integration",
      "On-premises and cloud integration",
      "Third-party application integration",
      "Data exchange between enterprise systems",
      "Integration architecture design",
    ],
  },
  {
    num: "03",
    title: "Middleware & Application Server Management",
    description:
      "Build and manage the technology layer connecting applications, databases and enterprise services.",
    icon: Layers,
    bullets: [
      "Middleware installation and configuration",
      "Application server administration",
      "Web server configuration",
      "Load balancing and clustering",
      "Middleware performance optimization",
      "Middleware patching and maintenance",
    ],
  },
  {
    num: "04",
    title: "API Integration & Management",
    description:
      "Create standardized interfaces that allow enterprise applications to exchange information securely.",
    icon: Code2,
    bullets: [
      "REST and SOAP API integration",
      "API gateway deployment",
      "API security configuration",
      "API lifecycle management",
      "Third-party API connectivity",
      "API monitoring and troubleshooting",
    ],
  },
  {
    num: "05",
    title: "Enterprise Application Modernization",
    description:
      "Modernize traditional application environments without unnecessarily disrupting existing business operations.",
    icon: RefreshCw,
    bullets: [
      "Legacy application assessment",
      "Application infrastructure modernization",
      "Application migration planning",
      "Virtualization and cloud adoption",
      "Containerization assessment",
      "Application dependency mapping",
    ],
  },
  {
    num: "06",
    title: "Messaging & Enterprise Integration Platforms",
    description:
      "Implement reliable messaging infrastructure for distributed applications and enterprise workflows.",
    icon: MessageSquareShare,
    bullets: [
      "Message broker deployment",
      "Enterprise service bus configuration",
      "Asynchronous communication infrastructure",
      "Message queue management",
      "Event-driven integration environments",
      "Messaging performance optimization",
    ],
  },
  {
    num: "07",
    title: "Enterprise Application Support",
    description:
      "Maintain stable application environments through ongoing administration, monitoring and technical support.",
    icon: Headphones,
    bullets: [
      "Application infrastructure monitoring",
      "Middleware administration",
      "Performance troubleshooting",
      "Patch and upgrade management",
      "Application environment maintenance",
      "Incident and escalation support",
    ],
  },
];

const ENTERPRISE_LAYERS: readonly {
  title: string;
  items: string;
  icon: LucideIcon;
  gradient: string;
}[] = [
  {
    title: "Enterprise Applications",
    items: "ERP · CRM · Business Applications",
    icon: AppWindow,
    gradient: "from-[#0284C7] via-[#0EA5E9] to-[#00D4FF]",
  },
  {
    title: "Integration Layer",
    items: "APIs · Middleware · Messaging",
    icon: Workflow,
    gradient: "from-[#0EA5E9] via-[#06B6D4] to-[#14B8A6]",
  },
  {
    title: "Data & Infrastructure Layer",
    items: "Databases · Compute · Storage · Networking",
    icon: Database,
    gradient: "from-[#0369A1] via-[#0284C7] to-[#38BDF8]",
  },
  {
    title: "Deployment Environment",
    items: "On-Premises · Private Cloud · Public Cloud",
    icon: Cloud,
    gradient: "from-[#0F766E] via-[#0D9488] to-[#2DD4BF]",
  },
];

const TECH_CATEGORIES: readonly {
  category: string;
  technologies: string;
  icon: LucideIcon;
  logo?: string;
}[] = [
  {
    category: "Application Servers",
    technologies: "Apache Tomcat, JBoss EAP, Red Hat WildFly",
    icon: Server,
    logo: "/images/partners/redhat.svg",
  },
  {
    category: "Enterprise Middleware",
    technologies: "Oracle WebLogic, IBM WebSphere",
    icon: Layers,
    logo: "/images/tech/ibm.svg",
  },
  {
    category: "Web Servers",
    technologies: "Apache HTTP Server, NGINX",
    icon: Globe,
  },
  {
    category: "API Gateways",
    technologies: "Kong, Apigee, WSO2",
    icon: Code2,
  },
  {
    category: "Enterprise Integration",
    technologies: "MuleSoft, WSO2, Apache Camel",
    icon: Workflow,
  },
  {
    category: "Messaging Platforms",
    technologies: "Apache Kafka, RabbitMQ, IBM MQ",
    icon: MessageSquareShare,
  },
  {
    category: "ERP Platforms",
    technologies: "SAP, Oracle ERP",
    icon: Building2,
  },
  {
    category: "CRM Platforms",
    technologies: "Salesforce, Microsoft Dynamics 365",
    icon: Sparkles,
  },
  {
    category: "Application Deployment",
    technologies: "Docker, Kubernetes, Red Hat OpenShift",
    icon: Boxes,
    logo: "/images/tech/kubernetes.svg",
  },
  {
    category: "Load Balancing",
    technologies: "NGINX, HAProxy, F5",
    icon: Scale,
  },
];

const MODERNIZATION_PATHS: readonly {
  title: string;
  description: string;
  accent: string;
}[] = [
  {
    title: "Rehost",
    description:
      "Move existing applications to modern infrastructure with minimal architectural changes.",
    accent: "from-[#013163] to-[#0284C7]",
  },
  {
    title: "Replatform",
    description:
      "Improve application deployment and operational efficiency by adopting newer platforms.",
    accent: "from-[#0284C7] to-[#00D4FF]",
  },
  {
    title: "Refactor",
    description:
      "Redesign selected application components to support modern architectures.",
    accent: "from-[#0369A1] to-[#14B8A6]",
  },
  {
    title: "Integrate",
    description:
      "Extend the value of existing applications by connecting them with new enterprise systems.",
    accent: "from-[#0D9488] to-[#2DD4BF]",
  },
  {
    title: "Retain & Optimize",
    description:
      "Continue using business-critical applications while improving their underlying infrastructure and management.",
    accent: "from-[#0A2540] to-[#0284C7]",
  },
];

const DELIVERY_STEPS: readonly {
  step: string;
  title: string;
  description: string;
}[] = [
  {
    step: "01",
    title: "Understand",
    description:
      "Identify business requirements, application dependencies and existing infrastructure constraints.",
  },
  {
    step: "02",
    title: "Architect",
    description:
      "Design the application deployment and integration architecture.",
  },
  {
    step: "03",
    title: "Implement",
    description:
      "Configure infrastructure, middleware, integration platforms and application environments.",
  },
  {
    step: "04",
    title: "Integrate",
    description:
      "Connect enterprise systems, APIs, databases and external platforms.",
  },
  {
    step: "05",
    title: "Validate",
    description:
      "Test connectivity, performance, security and application availability.",
  },
  {
    step: "06",
    title: "Support",
    description:
      "Provide ongoing maintenance, monitoring and infrastructure optimization.",
  },
];

const WHY_TIS: readonly {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Infrastructure-Led Application Expertise",
    description:
      "We approach enterprise applications from the perspective of the complete underlying technology stack.",
    icon: Server,
  },
  {
    title: "Cross-Platform Integration",
    description:
      "Connect applications across physical infrastructure, virtualized environments and public and private clouds.",
    icon: Network,
  },
  {
    title: "Enterprise & Open-Source Flexibility",
    description:
      "Design solutions using established enterprise platforms and open-source technologies.",
    icon: ShieldCheck,
  },
  {
    title: "End-to-End Lifecycle Support",
    description:
      "Support your application environment from initial deployment and integration through ongoing operations.",
    icon: Headphones,
  },
];

const FAQS: readonly { q: string; a: string }[] = [
  {
    q: "Do you develop custom enterprise applications?",
    a: "Our primary focus is enterprise application infrastructure, deployment, integration, modernization and management.",
  },
  {
    q: "Can you integrate applications running on-premises and in the cloud?",
    a: "Yes. We can design integration architectures connecting on-premises applications with private and public cloud platforms.",
  },
  {
    q: "Do you support ERP and CRM infrastructure?",
    a: "Yes. We can support the deployment, configuration and integration of infrastructure environments for enterprise business applications.",
  },
  {
    q: "Can TIS Labs modernize legacy applications?",
    a: "Yes. We can assess existing application environments and recommend modernization strategies based on technical feasibility and business requirements.",
  },
  {
    q: "Do you provide middleware administration?",
    a: "Yes. Middleware installation, configuration, monitoring, performance optimization and ongoing administration can be included in the engagement.",
  },
  {
    q: "Can you integrate applications using APIs?",
    a: "Yes. We can implement API-based integration between enterprise applications and third-party platforms.",
  },
];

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

export function EnterpriseApplicationsContent() {
  const [activeService, setActiveService] = useState(0);
  const [activeLayer, setActiveLayer] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [stagePaused, setStagePaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    if (stagePaused || reduced) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % DELIVERY_STEPS.length);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [stagePaused, reduced]);

  const currentService = APP_SERVICES[activeService];
  const CurrentServiceIcon = currentService.icon;

  return (
    <div className="bg-white overflow-x-clip">
      {/* HERO */}
      <section className="relative mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[calc(100svh-4rem)] lg:max-h-[700px] flex items-center">
        {/* Subtle architectural grid & ambient gradients (zero repeated image with Section 1) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(125,211,252,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,211,252,0.22) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 75% 70% at 62% 45%, black 15%, transparent 80%)",
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, 26, -12, 0], y: [0, -18, 12, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-28 right-[8%] h-[420px] w-[540px] rounded-full bg-[#0284C7]/28 blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, -22, 16, 0], y: [0, 16, -14, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 left-[18%] h-[360px] w-[460px] rounded-full bg-[#14B8A6]/22 blur-[120px]"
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
              <SectionEyebrow label="ENTERPRISE APPLICATIONS & INTEGRATION" dark />
              <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.035em] text-white">
                Your Applications. Working Better Together.
              </h1>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Connect enterprise systems, modernize application environments
                and build the infrastructure that keeps your business moving.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/book-an-appointment"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.48)] hover:bg-[#E0F2FE] transition-all"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.08] backdrop-blur-md px-6 py-3 font-sans text-[14.5px] font-medium text-white hover:bg-white/[0.16] transition-colors"
                >
                  <span>Explore Integration Services</span>
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <EnterpriseAppsHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 — Bring Your Enterprise Ecosystem Together */}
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
                  Bring Your Enterprise Ecosystem Together
                </h2>
              </div>
              <div className="space-y-4 font-sans text-[15.5px] leading-[1.68] text-[#334155]">
                <p>
                  As organizations grow, they adopt more applications, platforms
                  and digital tools. Without the right integration strategy,
                  these systems can create operational silos, fragmented data
                  and unnecessary complexity.
                </p>
                <p>
                  TIS Labs helps organizations deploy, integrate and manage
                  enterprise application environments, enabling better
                  communication between systems and more efficient business
                  operations.
                </p>
                <p className="text-[#475569]">
                  From application infrastructure to middleware and enterprise
                  integrations, we focus on building a reliable technology
                  foundation for your business.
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
                  src="/images/services/enterprise-apps.jpg"
                  alt="Enterprise application platforms and integration infrastructure"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#040D19]/40 via-transparent to-[#00D4FF]/14"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — What We Help You Achieve */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <SectionEyebrow label="Outcomes" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              What We Help You Achieve
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_12px_32px_-24px_rgba(10,37,64,0.14)]">
            <div className="grid grid-cols-1 md:grid-cols-2 bg-[#0A2540] text-white">
              <div className="px-6 sm:px-8 py-4 md:border-r md:border-white/12">
                <h3 className="font-display text-[14px] font-semibold text-slate-200">
                  Business challenge
                </h3>
              </div>
              <div className="px-6 sm:px-8 py-4 border-t border-white/10 md:border-t-0">
                <h3 className="font-display text-[14px] font-semibold text-[#7DD3FC]">
                  Our approach
                </h3>
              </div>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {CHALLENGES.map((row) => (
                <div
                  key={row.challenge}
                  className="grid grid-cols-1 md:grid-cols-2 transition-colors hover:bg-[#F8FBFF]"
                >
                  <div className="px-6 sm:px-8 py-4.5 md:border-r md:border-[#E2E8F0] flex items-center">
                    <span className="font-sans text-[15px] text-[#475569]">
                      {row.challenge}
                    </span>
                  </div>
                  <div className="px-6 sm:px-8 py-4.5 flex items-center gap-3 bg-[#FAFBFD]/60 md:bg-transparent">
                    <ArrowRight
                      className="h-4 w-4 text-[#0284C7] shrink-0"
                      strokeWidth={2}
                    />
                    <span className="font-sans text-[15px] font-medium text-[#0A2540]">
                      {row.approach}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Our Enterprise Application Services (Interactive Master Showcase) */}
      <section
        id="services"
        className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Services" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Our Enterprise Application Services
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-2">
              {APP_SERVICES.map((service, idx) => {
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
                        ? "border-[#0284C7]/50 bg-[#F8FBFF] shadow-[0_14px_34px_-20px_rgba(1,49,99,0.22)]"
                        : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#FAFBFD]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="eai-service-active-bar"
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

            <div className="lg:col-span-7 flex">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentService.num}
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-7 sm:p-9 shadow-[0_22px_54px_-28px_rgba(1,49,99,0.16)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#14B8A6]"
                  />

                  <div>
                    <div className="flex items-center gap-3.5 mb-5">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#013163] to-[#0284C7] text-white shadow-[0_12px_24px_-10px_rgba(2,132,199,0.45)]">
                        <CurrentServiceIcon className="h-5.5 w-5.5" strokeWidth={1.85} />
                      </span>
                      <span className="font-sans text-[13px] font-semibold text-[#0284C7]">
                        {currentService.num}
                      </span>
                    </div>

                    <h3 className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#0A2540]">
                      {currentService.title}
                    </h3>
                    <p className="mt-3 font-sans text-[15.5px] leading-[1.64] text-[#475569] max-w-[56ch]">
                      {currentService.description}
                    </p>

                    <div className="mt-7 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {currentService.bullets.map((bullet) => (
                        <div key={bullet} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 text-[#0284C7] shrink-0"
                            strokeWidth={2}
                          />
                          <span className="font-sans text-[14px] leading-[1.5] text-[#1E293B]">
                            {bullet}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Connect Every Layer of Your Enterprise (Dark Architectural Stack) */}
      <section className="relative overflow-hidden bg-[#040D19] text-white border-b border-white/10 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-[#0284C7]/20 blur-[120px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Architecture" dark />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
              Connect Every Layer of Your Enterprise
            </h2>
          </div>

          <div className="relative flex flex-col gap-3.5">
            {ENTERPRISE_LAYERS.map((layer, idx) => {
              const Icon = layer.icon;
              const isActive = idx === activeLayer;
              return (
                <button
                  key={layer.title}
                  type="button"
                  onMouseEnter={() => setActiveLayer(idx)}
                  onClick={() => setActiveLayer(idx)}
                  className={cn(
                    "group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 cursor-pointer",
                    isActive
                      ? "border-[#00D4FF]/55 bg-[#08203A]/90 shadow-[0_24px_60px_-24px_rgba(0,212,255,0.32)]"
                      : "border-white/12 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b",
                      layer.gradient,
                      isActive ? "opacity-100" : "opacity-45"
                    )}
                  />
                  <div className="flex items-center gap-4 pl-2">
                    <span
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all",
                        isActive
                          ? `bg-gradient-to-br ${layer.gradient} text-[#040D19]`
                          : "bg-white/[0.07] text-[#7DD3FC]"
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <div>
                      <h3 className="font-display text-[19px] font-bold text-white">
                        {layer.title}
                      </h3>
                      <p className="mt-0.5 font-sans text-[14.5px] text-slate-300">
                        {layer.items}
                      </p>
                    </div>
                  </div>
                  <span className="font-sans text-[12.5px] font-semibold text-[#7DD3FC]/90 pl-2 sm:pl-0 tabular-nums">
                    Layer {idx + 1} / {ENTERPRISE_LAYERS.length}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-8 font-sans text-[15.5px] leading-[1.64] text-slate-300 max-w-2xl">
            We help connect these layers to create a more consistent, manageable
            and efficient enterprise technology environment.
          </p>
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
                        width={42}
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

      {/* SECTION 6 — Modernization at Your Own Pace */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Modernization" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Modernization at Your Own Pace
            </h2>
            <p className="mt-4 font-sans text-[15.5px] leading-[1.66] text-[#475569]">
              Not every enterprise application needs to be completely replaced.
              In many cases, organizations can improve performance, scalability
              and reliability by modernizing the infrastructure and integration
              layers around existing applications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MODERNIZATION_PATHS.map((path, idx) => (
              <motion.article
                key={path.title}
                initial={reduced ? undefined : { opacity: 0, y: 16 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6 hover:border-[#0284C7]/45 hover:bg-white hover:-translate-y-1 hover:shadow-[0_20px_44px_-22px_rgba(1,49,99,0.2)] transition-all duration-300"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r",
                    path.accent
                  )}
                />
                <div>
                  <h3 className="font-display text-[19px] font-bold tracking-[-0.015em] text-[#0A2540]">
                    {path.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[14px] leading-[1.6] text-[#475569]">
                    {path.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — Our Delivery Approach (6-Stage Rail) */}
      <section
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20"
        onMouseEnter={() => setStagePaused(true)}
        onMouseLeave={() => setStagePaused(false)}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Methodology" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Our Delivery Approach
            </h2>
          </div>

          <div className="relative hidden lg:block mb-5 px-[8%]">
            <div className="h-[2px] w-full rounded-full bg-[#DCE6F0] overflow-hidden">
              <motion.div
                initial={false}
                animate={{
                  width: `${(activeStage / (DELIVERY_STEPS.length - 1)) * 100}%`,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
              />
            </div>
            <div className="absolute inset-x-[8%] top-1/2 -translate-y-1/2 flex justify-between">
              {DELIVERY_STEPS.map((stage, idx) => {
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
            {DELIVERY_STEPS.map((stage, idx) => {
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
                      layoutId="eai-approach-top-beam"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
                    />
                  )}
                  <div>
                    <span className="font-sans text-[12.5px] font-semibold text-[#0284C7]">
                      {stage.step}
                    </span>
                    <h3 className="mt-1 font-display text-[18px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[#475569]">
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
          <div className="mb-10">
            <SectionEyebrow label="FAQs" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white divide-y divide-[#E2E8F0]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAFBFD] transition-colors cursor-pointer"
                  >
                    <span className="font-display text-[16px] sm:text-[17px] font-semibold text-[#0A2540]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#0284C7] transition-transform duration-200",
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
              <SectionEyebrow label="Enterprise Applications & Integration" dark />
              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Make Your Enterprise Work as One.
              </h2>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Connect your applications, simplify your infrastructure and
                build a technology ecosystem ready for the next stage of growth.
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
                    <span>Talk to an Integration Expert</span>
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
