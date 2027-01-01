"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cloud,
  Cpu,
  Database,
  Gauge,
  Globe2,
  HardDrive,
  History,
  Layers,
  Lock,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { DatabaseHeroVisual } from "./DatabaseHeroVisual";
import { cn } from "@/lib/utils";

const DB_SERVICES: readonly {
  num: string;
  title: string;
  description: string;
  icon: LucideIcon;
  bullets: readonly string[];
}[] = [
  {
    num: "01",
    title: "Database Deployment & Configuration",
    description:
      "Build a reliable foundation for your enterprise applications with professionally deployed and configured database environments.",
    icon: Database,
    bullets: [
      "Database architecture and sizing",
      "Installation and configuration",
      "Standalone and clustered deployments",
      "Performance baseline configuration",
      "Production environment readiness",
    ],
  },
  {
    num: "02",
    title: "Database Migration & Modernization",
    description:
      "Move beyond legacy database environments with a structured approach to migration and modernization.",
    icon: RefreshCw,
    bullets: [
      "On-premises to cloud migration",
      "Cloud-to-cloud migration",
      "Database version upgrades",
      "Cross-platform migration",
      "Legacy database modernization",
      "Migration planning and validation",
    ],
  },
  {
    num: "03",
    title: "Database Performance Optimization",
    description:
      "Identify bottlenecks and improve database performance through infrastructure and workload optimization.",
    icon: Gauge,
    bullets: [
      "Query performance analysis",
      "Database configuration tuning",
      "Resource utilization optimization",
      "Indexing and workload assessment",
      "Performance troubleshooting",
      "Capacity planning",
    ],
  },
  {
    num: "04",
    title: "High Availability & Disaster Recovery",
    description:
      "Design database environments that can withstand infrastructure failures and minimize business disruption.",
    icon: History,
    bullets: [
      "Database replication",
      "High-availability architectures",
      "Automated failover configuration",
      "Backup and recovery planning",
      "Disaster recovery environments",
      "Recovery testing and validation",
    ],
  },
  {
    num: "05",
    title: "Data Platform Infrastructure",
    description:
      "Deploy infrastructure capable of supporting modern analytics, business intelligence and data-intensive workloads.",
    icon: Layers,
    bullets: [
      "Data warehouse infrastructure",
      "Data lake environments",
      "Analytical database platforms",
      "Distributed data processing infrastructure",
      "Real-time data processing environments",
      "AI-ready data infrastructure",
    ],
  },
  {
    num: "06",
    title: "Database Security & Governance",
    description:
      "Protect enterprise data through infrastructure-level security and controlled access mechanisms.",
    icon: ShieldCheck,
    bullets: [
      "Database access controls",
      "Encryption configuration",
      "Security hardening",
      "Audit logging",
      "Identity integration",
      "Compliance-aligned database configurations",
    ],
  },
  {
    num: "07",
    title: "Managed Database Services",
    description:
      "Reduce operational overhead by delegating database administration and ongoing management to experienced infrastructure specialists.",
    icon: Activity,
    bullets: [
      "Database monitoring",
      "Patch and upgrade management",
      "Backup administration",
      "Performance monitoring",
      "Incident management",
      "Ongoing database administration",
    ],
  },
] as const;

const WORKLOAD_TYPES: readonly {
  environment: string;
  idealFor: string;
  icon: LucideIcon;
}[] = [
  {
    environment: "Relational Databases",
    idealFor: "ERP, CRM and transactional applications",
    icon: Database,
  },
  {
    environment: "NoSQL Databases",
    idealFor: "Scalable and flexible application workloads",
    icon: Layers,
  },
  {
    environment: "In-Memory Databases",
    idealFor: "Low-latency and real-time processing",
    icon: Zap,
  },
  {
    environment: "Data Warehouses",
    idealFor: "Enterprise analytics and business intelligence",
    icon: BarChart3,
  },
  {
    environment: "Data Lakes",
    idealFor: "Large-scale structured and unstructured data",
    icon: HardDrive,
  },
  {
    environment: "Distributed Databases",
    idealFor: "High-scale and distributed applications",
    icon: Network,
  },
  {
    environment: "Vector Databases",
    idealFor: "AI applications and semantic search",
    icon: Sparkles,
  },
  {
    environment: "Time-Series Databases",
    idealFor: "IoT, monitoring and industrial data",
    icon: Clock,
  },
] as const;

const TECH_CATEGORIES: readonly {
  category: string;
  technologies: string;
  icon: LucideIcon;
  logo?: string;
}[] = [
  {
    category: "Enterprise Databases",
    technologies: "Oracle Database, Microsoft SQL Server, IBM Db2",
    icon: Database,
    logo: "/images/tech/ibm.svg",
  },
  {
    category: "Open-Source Databases",
    technologies: "PostgreSQL, MySQL, MariaDB",
    icon: Server,
    logo: "/images/tech/postgresql.svg",
  },
  {
    category: "NoSQL Databases",
    technologies: "MongoDB, Apache Cassandra",
    icon: Layers,
  },
  {
    category: "In-Memory Data Platforms",
    technologies: "Redis",
    icon: Zap,
  },
  {
    category: "Distributed Data Platforms",
    technologies: "Apache Hadoop, Apache Spark",
    icon: Workflow,
  },
  {
    category: "Data Warehousing",
    technologies: "Snowflake, Amazon Redshift",
    icon: BarChart3,
  },
  {
    category: "Cloud Databases",
    technologies: "Amazon RDS, Azure SQL, Google Cloud SQL",
    icon: Cloud,
  },
  {
    category: "AI Data Platforms",
    technologies: "Milvus, PostgreSQL with pgvector",
    icon: Sparkles,
  },
] as const;

const APPROACH_STEPS = [
  {
    step: "01",
    title: "01 — Assess",
    description:
      "Understand your existing database environment, dependencies, workloads and operational challenges.",
  },
  {
    step: "02",
    title: "02 — Architect",
    description:
      "Design the target database architecture around performance, scalability, availability and security requirements.",
  },
  {
    step: "03",
    title: "03 — Deploy & Migrate",
    description:
      "Implement the new environment and migrate data using a structured transition plan.",
  },
  {
    step: "04",
    title: "04 — Validate",
    description:
      "Verify data integrity, application compatibility, performance and recovery capabilities.",
  },
  {
    step: "05",
    title: "05 — Optimize",
    description:
      "Continuously monitor and improve database performance and resource utilization.",
  },
  {
    step: "06",
    title: "06 — Manage",
    description:
      "Provide ongoing operational support to maintain a stable and reliable data environment.",
  },
] as const;

const PRINCIPLES: readonly {
  title: string;
  description: string;
  icon: LucideIcon;
  wide?: boolean;
}[] = [
  {
    title: "Availability",
    description: "Keep critical applications operational.",
    icon: ShieldCheck,
  },
  {
    title: "Performance",
    description: "Deliver consistent and predictable response times.",
    icon: Gauge,
  },
  {
    title: "Scalability",
    description: "Support growing data volumes and workloads.",
    icon: TrendingUp,
  },
  {
    title: "Security",
    description: "Protect sensitive business information.",
    icon: Lock,
    wide: true,
  },
  {
    title: "Recoverability",
    description: "Ensure data can be restored when disruptions occur.",
    icon: History,
    wide: true,
  },
] as const;

const WHY_TIS: readonly {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Infrastructure Expertise Beyond the Database",
    description:
      "We consider the entire technology stack, including compute, storage, networking, virtualization and cloud infrastructure.",
    icon: Server,
  },
  {
    title: "Enterprise & Open-Source Flexibility",
    description:
      "Build with commercial enterprise platforms, open-source technologies or a combination of both.",
    icon: Globe2,
  },
  {
    title: "Built for Complex Workloads",
    description:
      "Support environments ranging from traditional business applications to HPC, AI and large-scale analytics.",
    icon: Cpu,
  },
  {
    title: "Long-Term Operational Support",
    description:
      "From initial deployment to ongoing optimization, we support the complete database infrastructure lifecycle.",
    icon: Activity,
  },
] as const;

const FAQS = [
  {
    q: "Do you support both enterprise and open-source databases?",
    a: "Yes. We design and support database environments using commercial and open-source technologies based on your business and technical requirements.",
  },
  {
    q: "Can TIS Labs migrate our existing databases to the cloud?",
    a: "Yes. We provide database migration planning, infrastructure deployment, data migration and post-migration validation services.",
  },
  {
    q: "Do you provide database administration services?",
    a: "Yes. We can support ongoing database administration, monitoring, maintenance, performance optimization and incident management.",
  },
  {
    q: "Can you help improve the performance of an existing database?",
    a: "Yes. We assess database configurations, infrastructure resources and workload characteristics to identify performance bottlenecks.",
  },
  {
    q: "Do you support databases for AI applications?",
    a: "Yes. We can help deploy and configure data infrastructure for AI applications, including vector databases and high-performance data platforms.",
  },
  {
    q: "Can you implement database backup and disaster recovery solutions?",
    a: "Yes. We design database backup, replication and recovery architectures aligned with your business continuity requirements.",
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
        className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1]"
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

const APPROACH_MS = 3600;

export function DatabasePlatformsContent() {
  const [activeService, setActiveService] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [stagePaused, setStagePaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    if (stagePaused || reduced) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % APPROACH_STEPS.length);
    }, APPROACH_MS);
    return () => window.clearInterval(timer);
  }, [stagePaused, reduced]);

  const currentService = DB_SERVICES[activeService];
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
            src="/images/services/database.jpg"
            alt="Enterprise database and data platform infrastructure"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(98deg, rgba(4,13,25,0.95) 0%, rgba(4,19,38,0.82) 48%, rgba(27,28,94,0.72) 100%)",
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
              <SectionEyebrow label="DATABASE & DATA PLATFORMS" dark />
              <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-bold leading-[1.05] tracking-[-0.035em] text-white">
                Data That Works as Hard as Your Business.
              </h1>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                From mission-critical transactional databases to
                high-performance data platforms, TIS Labs helps organizations
                build, manage and modernize the infrastructure behind their most
                valuable digital asset — data.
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
                  href="#data-solutions"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.08] backdrop-blur-md px-6 py-3 font-sans text-[14.5px] font-medium text-white hover:bg-white/[0.16] transition-colors"
                >
                  <span>Explore Data Solutions</span>
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <DatabaseHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 — Turn Data Into a Competitive Advantage */}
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
                  Turn Data Into a Competitive Advantage
                </h2>
              </div>
              <div className="space-y-4 font-sans text-[15.5px] leading-[1.68] text-[#334155]">
                <p>
                  Every application, business process and digital experience
                  depends on data. As organizations grow, so do the challenges
                  of managing performance, availability, security and
                  operational complexity.
                </p>
                <p>
                  TIS Labs delivers database and data platform solutions
                  designed to support enterprise applications, analytical
                  workloads and modern digital environments.
                </p>
                <p className="text-[#475569]">
                  Whether you are deploying a new database, migrating legacy
                  systems or optimizing an existing environment, we help ensure
                  your data infrastructure remains reliable, secure and ready to
                  scale.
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
                  src="/images/services/database.jpg"
                  alt="High-availability database infrastructure racks"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#040D19]/42 via-transparent to-[#00D4FF]/14"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Interactive 7-Service Master Showcase */}
      <section
        id="data-solutions"
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Services" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Our Database &amp; Data Platform Services
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Interactive 7-Item List */}
            <div className="lg:col-span-5 flex flex-col gap-2">
              {DB_SERVICES.map((service, idx) => {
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
                        layoutId="db-service-active-bar"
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

            {/* Right Elevated Spotlight Detail Card */}
            <div className="lg:col-span-7">
              <div className="relative h-full overflow-hidden rounded-3xl border border-[#CBD5E1]/70 bg-[#041223] text-white p-8 sm:p-10 flex flex-col justify-between shadow-[0_28px_70px_-24px_rgba(4,18,35,0.48)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 right-[8%] h-[280px] w-[360px] rounded-full bg-[#00D4FF]/16 blur-[100px]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1]"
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

      {/* SECTION 3 — Build the Right Foundation for Every Workload (4×2 Grid) */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Workloads" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Build the Right Foundation for Every Workload
            </h2>
            <p className="mt-3 font-sans text-[15.5px] leading-[1.64] text-[#475569]">
              Not every database serves the same purpose. We help organizations
              select and implement infrastructure based on workload
              characteristics, scalability requirements and business priorities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORKLOAD_TYPES.map((w, idx) => {
              const Icon = w.icon;
              return (
                <motion.article
                  key={w.environment}
                  initial={reduced ? undefined : { opacity: 0, y: 18, scale: 0.96 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ type: "spring", stiffness: 240, damping: 22, delay: idx * 0.04 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6 hover:border-[#0284C7]/45 hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-22px_rgba(2,132,199,0.2)] transition-all duration-300"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white group-hover:border-transparent transition-all">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-[17.5px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                    {w.environment}
                  </h3>
                  <p className="mt-2 font-sans text-[13.5px] leading-[1.58] text-[#475569]">
                    {w.idealFor}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 — Technology Ecosystem (Dark 4×2 Glass Grid) */}
      <section className="relative overflow-hidden bg-[#040D19] text-white border-b border-white/10 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] h-[340px] w-[460px] rounded-full bg-[#0284C7]/22 blur-[120px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-11">
            <div className="max-w-2xl">
              <SectionEyebrow label="Technology Ecosystem" dark />
              <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white">
                Technology Ecosystem
              </h2>
              <p className="mt-3 font-sans text-[15.5px] leading-[1.6] text-slate-300">
                TIS Labs designs solutions around established enterprise and
                open-source technologies.
              </p>
            </div>
            <Link
              href="/ecosystem"
              className="group shrink-0 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 font-sans text-[14px] font-semibold text-[#040D19] hover:bg-[#E0F2FE] transition-all"
            >
              <span>Explore Our Ecosystem</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TECH_CATEGORIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.category}
                  initial={reduced ? undefined : { opacity: 0, y: 16 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.36, delay: idx * 0.04 }}
                  className="rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-md p-6 hover:border-[#00D4FF]/50 hover:bg-white/[0.07] transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00D4FF]/14 text-[#00D4FF]">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                    </span>
                    {item.logo && (
                      <span className="rounded-lg bg-white px-2 py-1">
                        <Image
                          src={item.logo}
                          alt={item.category}
                          width={56}
                          height={20}
                          unoptimized
                          className="h-4 w-auto object-contain"
                        />
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-[16px] font-semibold text-white">
                    {item.category}
                  </h3>
                  <p className="mt-2 font-sans text-[13.5px] leading-[1.58] text-slate-300">
                    {item.technologies}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 — Modernize Without Disrupting What Matters (6-Stage Rail) */}
      <section
        className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20"
        onMouseEnter={() => setStagePaused(true)}
        onMouseLeave={() => setStagePaused(false)}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Our Approach" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Modernize Without Disrupting What Matters
            </h2>
            <p className="mt-3 font-sans text-[15.5px] leading-[1.64] text-[#475569]">
              Database modernization is not simply about moving data from one
              platform to another. It is about improving the way data is stored,
              accessed, protected and utilized across the organization.
            </p>
          </div>

          <div className="relative hidden lg:block mb-5 px-[8%]">
            <div className="h-[2px] w-full rounded-full bg-[#DCE6F0] overflow-hidden">
              <motion.div
                initial={false}
                animate={{
                  width: `${(activeStage / (APPROACH_STEPS.length - 1)) * 100}%`,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
              />
            </div>
            <div className="absolute inset-x-[8%] top-1/2 -translate-y-1/2 flex justify-between">
              {APPROACH_STEPS.map((stage, idx) => {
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
            {APPROACH_STEPS.map((stage, idx) => {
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
                      layoutId="db-approach-top-beam"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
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
                            : { duration: APPROACH_MS / 1000, ease: "linear" }
                        }
                        className="block h-full w-full origin-left bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6 — Designed for Business-Critical Operations (5 Principles Bento) */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-11">
            <SectionEyebrow label="Reliability" />
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-[#0A2540]">
              Designed for Business-Critical Operations
            </h2>
            <p className="mt-3 font-sans text-[15.5px] leading-[1.64] text-[#475569]">
              A database outage can interrupt applications, affect customers and
              bring critical business processes to a halt. We focus on five
              fundamental principles when designing enterprise data environments:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={reduced ? undefined : { opacity: 0, y: 18, scale: 0.96 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ type: "spring", stiffness: 240, damping: 22, delay: idx * 0.05 }}
                  className={cn(
                    "group rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-7 hover:border-[#0284C7]/45 hover:bg-white hover:shadow-[0_20px_46px_-22px_rgba(1,49,99,0.18)] transition-all duration-300",
                    item.wide ? "md:col-span-3" : "md:col-span-2"
                  )}
                >
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white group-hover:border-transparent transition-all">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[#0A2540]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-[#475569]">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7 — Why TIS Labs? (2×2 Editorial Cards) */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-16 sm:py-20">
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
                  className="group rounded-2xl border border-[#E2E8F0] bg-white p-7 hover:border-[#0284C7]/45 hover:shadow-[0_20px_46px_-22px_rgba(1,49,99,0.18)] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EFF8FF] to-[#EEF2FF] text-[#0284C7] group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white transition-all">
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

      {/* SECTION 8 — Frequently Asked Questions */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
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
                      ? "border-[#0284C7]/45 bg-[#F8FBFF]"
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

      {/* SECTION 9 — Final Call to Action */}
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
          className="pointer-events-none absolute -bottom-24 left-[12%] h-[360px] w-[480px] rounded-full bg-[#4F46E5]/28 blur-[120px]"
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
              <SectionEyebrow label="Database & Data Platforms" dark />
              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Make Your Data Infrastructure an Advantage.
              </h2>
              <p className="mt-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.62] text-slate-200/92 max-w-[52ch]">
                Build database environments that are faster, more resilient and
                ready for what comes next.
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
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1]"
                />
                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact-us#contact-form"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)] hover:bg-[#E0F2FE] transition-all"
                  >
                    <span>Talk to a Data Infrastructure Expert</span>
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
