"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AppWindow,
  ArrowLeft,
  ArrowRight,
  Boxes,
  Building2,
  CheckCircle2,
  Cpu,
  Database,
  Factory,
  FlaskConical,
  Globe,
  HardDrive,
  Headphones,
  HeartPulse,
  Landmark,
  Layers,
  Network,
  Radio,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
  Tv,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceDomain {
  id: string;
  shortTitle: string;
  title: string;
  description: string;
  technologies: string[];
  deliveryModel: string;
  image: string;
  icon: LucideIcon;
}

const SERVICE_DOMAINS: ServiceDomain[] = [
  {
    id: "security-compliance",
    shortTitle: "Security",
    title: "Security & Compliance",
    description:
      "Protect your infrastructure, applications and data with comprehensive cybersecurity, vulnerability assessments, security audits and compliance solutions.",
    technologies: ["VAPT", "SIEM", "EDR", "ISO 27001", "SOC 2", "Firewall", "IAM"],
    deliveryModel: "Consulting, assessment, implementation and managed security",
    image: "/images/services/security.jpg",
    icon: ShieldCheck,
  },
  {
    id: "linux-enterprise-systems",
    shortTitle: "Linux",
    title: "Linux & Enterprise Systems",
    description:
      "Build, deploy and manage reliable enterprise environments with Linux, open-source technologies and enterprise-grade operating systems.",
    technologies: ["Red Hat", "Ubuntu", "SUSE", "Rocky Linux", "AlmaLinux"],
    deliveryModel: "Consulting, deployment, migration, subscription and support",
    image: "/images/services/linux.jpg",
    icon: Terminal,
  },
  {
    id: "virtualization-cloud",
    shortTitle: "Virtualization",
    title: "Virtualization & Cloud Infrastructure",
    description:
      "Modernize traditional IT environments with scalable virtualization, private cloud, hybrid cloud and enterprise infrastructure solutions.",
    technologies: ["VMware", "Proxmox", "OpenStack", "KVM", "Microsoft Hyper-V"],
    deliveryModel: "Architecture, implementation, migration and managed infrastructure",
    image: "/images/services/virtualization.jpg",
    icon: Layers,
  },
  {
    id: "cloud-native-containers",
    shortTitle: "Cloud-Native",
    title: "Cloud-Native & Container Platforms",
    description:
      "Accelerate application modernization with container orchestration, cloud-native platforms and enterprise Kubernetes environments.",
    technologies: ["Kubernetes", "Docker", "Red Hat OpenShift", "Rancher", "Helm"],
    deliveryModel: "Consulting, platform deployment, integration and support",
    image: "/images/services/cloud-native.jpg",
    icon: Boxes,
  },
  {
    id: "hpc-ai-infrastructure",
    shortTitle: "HPC & AI",
    title: "HPC & AI Infrastructure",
    description:
      "Power computationally intensive workloads, scientific research and artificial intelligence with purpose-built high-performance computing infrastructure.",
    technologies: ["NVIDIA", "AMD", "Slurm", "CUDA", "InfiniBand", "GPU Clusters"],
    deliveryModel: "Architecture, deployment, optimization and infrastructure management",
    image: "/images/services/hpc-datacenter.webp",
    icon: Cpu,
  },
  {
    id: "enterprise-storage",
    shortTitle: "Storage",
    title: "Enterprise Storage & Business Continuity",
    description:
      "Protect business-critical data with scalable storage, backup, disaster recovery and business continuity solutions.",
    technologies: ["Ceph", "Lustre", "IBM Storage", "NetApp", "Veeam", "NFS"],
    deliveryModel: "Consulting, deployment, migration, backup and disaster recovery",
    image: "/images/services/storage.jpg",
    icon: HardDrive,
  },
  {
    id: "network-connectivity",
    shortTitle: "Network",
    title: "Network & Connectivity Services",
    description:
      "Establish secure, reliable and high-performance connectivity across enterprise networks, data centers and distributed environments.",
    technologies: ["Cisco", "Juniper", "Fortinet", "SD-WAN", "Ethernet", "InfiniBand"],
    deliveryModel: "Network design, implementation, optimization and management",
    image: "/images/services/network-fiber.jpg",
    icon: Network,
  },
  {
    id: "database-data-platforms",
    shortTitle: "Databases",
    title: "Database & Data Platforms",
    description:
      "Deploy, optimize and manage enterprise database environments that deliver performance, availability and scalability for critical workloads.",
    technologies: ["PostgreSQL", "MySQL", "MariaDB", "MongoDB", "Oracle Database"],
    deliveryModel: "Consulting, deployment, migration, optimization and administration",
    image: "/images/services/database.jpg",
    icon: Database,
  },
  {
    id: "automation-observability",
    shortTitle: "Automation",
    title: "Automation & Observability",
    description:
      "Reduce operational complexity through infrastructure automation, configuration management, monitoring and centralized observability.",
    technologies: ["Ansible", "Terraform", "Prometheus", "Grafana", "ELK Stack", "Zabbix"],
    deliveryModel: "Consulting, automation implementation, integration and monitoring",
    image: "/images/services/automation.jpg",
    icon: Activity,
  },
  {
    id: "enterprise-applications",
    shortTitle: "Enterprise Apps",
    title: "Enterprise Applications & Integration",
    description:
      "Enable seamless communication between enterprise applications, platforms and business systems through customized deployment and integration solutions.",
    technologies: [
      "APIs",
      "Middleware",
      "Enterprise Integration",
      "Web Servers",
      "Application Platforms",
    ],
    deliveryModel: "Consulting, deployment, customization, integration and support",
    image: "/images/services/enterprise-apps.jpg",
    icon: AppWindow,
  },
  {
    id: "managed-services",
    shortTitle: "Managed Services",
    title: "Managed Services, Support & Enablement",
    description:
      "Ensure continuous infrastructure performance and operational efficiency with proactive monitoring, technical support and managed IT services.",
    technologies: [
      "Linux",
      "Cloud",
      "Virtualization",
      "Monitoring",
      "ITSM",
      "Infrastructure Management Tools",
    ],
    deliveryModel: "Managed services, AMC, 24×7 support, staff augmentation and training",
    image: "/images/services/managed-services.jpg",
    icon: Headphones,
  },
];

const ENTERPRISE_TECH = [
  "Red Hat",
  "VMware",
  "NVIDIA",
  "IBM",
  "NetApp",
  "Cisco",
  "Fortinet",
  "Veeam",
] as const;

const OPENSOURCE_TECH = [
  "Linux",
  "Kubernetes",
  "OpenStack",
  "Ceph",
  "Proxmox",
  "Ansible",
  "PostgreSQL",
  "Prometheus",
] as const;

const DELIVERY_MODELS = [
  {
    short: "Consulting",
    name: "Consulting & Advisory",
    description:
      "Technology assessments, infrastructure audits, architecture design and modernization roadmaps.",
  },
  {
    short: "Implementation",
    name: "Project-Based Implementation",
    description:
      "End-to-end planning, deployment, configuration and integration of technology solutions.",
  },
  {
    short: "Managed Services",
    name: "Managed Services",
    description:
      "Continuous monitoring, administration, maintenance and optimization of enterprise infrastructure.",
  },
  {
    short: "Support & AMC",
    name: "Technical Support & AMC",
    description:
      "Preventive maintenance, troubleshooting, technical assistance and annual maintenance contracts.",
  },
  {
    short: "Migration",
    name: "Migration & Modernization",
    description:
      "Migration of existing infrastructure, applications and workloads to modern technology platforms.",
  },
  {
    short: "Staff Augmentation",
    name: "Staff Augmentation",
    description:
      "Dedicated technical professionals to support internal IT teams and infrastructure projects.",
  },
  {
    short: "Training",
    name: "Training & Enablement",
    description:
      "Technical workshops, knowledge transfer and capability development for internal teams.",
  },
] as const;

const INDUSTRIES: { name: string; icon: LucideIcon }[] = [
  { name: "Manufacturing", icon: Factory },
  { name: "Education & Research", icon: FlaskConical },
  { name: "Healthcare & Life Sciences", icon: HeartPulse },
  { name: "BFSI", icon: Landmark },
  { name: "Government & Public Sector", icon: Building2 },
  { name: "IT & ITES", icon: Server },
  { name: "Telecommunications", icon: Radio },
  { name: "Energy & Utilities", icon: Zap },
  { name: "Media & Entertainment", icon: Tv },
  { name: "Retail & E-commerce", icon: ShoppingBag },
  { name: "AI & Technology Companies", icon: Sparkles },
];

const WHY_TIS: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "End-to-End Expertise",
    description:
      "From infrastructure architecture and procurement to deployment, optimization and ongoing support.",
    icon: Layers,
  },
  {
    title: "Open-Source & Enterprise Expertise",
    description:
      "Solutions across both open-source and commercial technology ecosystems.",
    icon: Globe,
  },
  {
    title: "Technology-Agnostic Approach",
    description:
      "Infrastructure recommendations based on business requirements, performance and total cost of ownership.",
    icon: CheckCircle2,
  },
  {
    title: "Experienced Technical Team",
    description:
      "Expertise across cloud, Linux, HPC, AI, storage, networking and cybersecurity.",
    icon: Users,
  },
  {
    title: "Scalable Solutions",
    description:
      "Infrastructure designed to support future growth and evolving workloads.",
    icon: Wrench,
  },
  {
    title: "Long-Term Support",
    description:
      "Continuous technical assistance and managed infrastructure services beyond initial deployment.",
    icon: Headphones,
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

export function ServicesPageContent() {
  const [activeIdx, setActiveIdx] = useState(4); // Default spotlight: HPC & AI Infrastructure
  const [techTab, setTechTab] = useState<"enterprise" | "opensource">("enterprise");
  const [activeModel, setActiveModel] = useState(0);

  const handleStep = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + SERVICE_DOMAINS.length) % SERVICE_DOMAINS.length);
  };

  // Sync deep-linked #hash (e.g., #security-compliance) to active horizontal spine
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");
      const idx = SERVICE_DOMAINS.findIndex((s) => s.id === hash);
      if (idx !== -1) setActiveIdx(idx);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const currentModel = DELIVERY_MODELS[activeModel];
  const activeTechList = techTab === "enterprise" ? ENTERPRISE_TECH : OPENSOURCE_TECH;

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO — Single-Fold Atmospheric Enterprise Canvas */}
      <section className="relative mt-16 overflow-hidden bg-[#061527] text-white border-b border-white/10 min-h-[calc(100svh-4rem)] lg:max-h-[600px] flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-40"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[520px] rounded-full bg-[#00D4FF]/16 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[6%] h-[340px] w-[420px] rounded-full bg-[#31337C]/35 blur-[110px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 pt-16 sm:pt-20 pb-10 my-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <SectionEyebrow label="Services" dark />
            <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Enterprise infrastructure built for performance, security and
              scale.
            </h1>
            <p className="mt-5 max-w-2xl text-[16.5px] sm:text-[18px] leading-[1.6] text-slate-200/95">
              From high-performance computing and AI infrastructure to
              enterprise cloud, cybersecurity and managed services, TIS Labs
              delivers end-to-end technology solutions that help organizations
              build, modernize, secure and manage their IT environments.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#explore-services"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[15px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
              >
                <span>Explore Our Services</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>
              <Link
                href="/contact-us#contact-form"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-sm px-6 py-3 text-[15px] font-medium text-white hover:bg-white/20 transition-colors"
              >
                Talk to an Expert
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Single-line integrated domain rail */}
        <div className="relative z-10 border-t border-white/10 bg-[#0A2540]/60 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 overflow-x-auto no-scrollbar">
            <div className="flex items-center justify-between gap-2 py-3 min-w-max">
              {SERVICE_DOMAINS.map((domain, idx) => (
                <a
                  key={domain.id}
                  href="#explore-services"
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors whitespace-nowrap",
                    idx === activeIdx
                      ? "bg-[#0284C7]/30 text-[#00D4FF]"
                      : "text-slate-300/85 hover:text-white hover:bg-white/[0.06]"
                  )}
                >
                  {domain.shortTitle}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE OUR SERVICES — Single-Line Expanding Deck in ONE Fold */}
      <section
        id="explore-services"
        className="relative bg-[#F6F9FC] border-b border-[#E2E8F0] py-9 sm:py-10 lg:min-h-[calc(100svh-4rem)] lg:max-h-[720px] flex items-center scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          {/* Compact Header + Prev/Next */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <SectionEyebrow label="Explore Our Services" />
              <h2 className="font-display text-[26px] sm:text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0A2540]">
                Comprehensive technology solutions for modern enterprises.
              </h2>
              <p className="mt-2 text-[14.5px] sm:text-[15px] leading-[1.52] text-[#475569]">
                Explore our service portfolio across 11 technology domains,
                designed to address complex infrastructure challenges and
                support evolving business requirements.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-start md:self-end">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous service"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#013163] hover:border-[#0284C7] hover:bg-[#0284C7] hover:text-white transition-all cursor-pointer shadow-sm"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next service"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#013163] hover:border-[#0284C7] hover:bg-[#0284C7] hover:text-white transition-all cursor-pointer shadow-sm"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Desktop: ALL 11 Services Arranged in ONE Single Expanding Horizontal Line */}
          <div className="hidden lg:flex items-stretch gap-1.5 h-[405px] xl:h-[430px] w-full">
            {SERVICE_DOMAINS.map((service, idx) => {
              const isActive = idx === activeIdx;
              const Icon = service.icon;

              if (isActive) {
                return (
                  <article
                    key={service.id}
                    id={service.id}
                    className="group relative flex-1 min-w-0 overflow-hidden rounded-xl border border-[#0284C7]/60 bg-[#061527] shadow-[0_22px_50px_-18px_rgba(1,49,99,0.42)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] scroll-mt-24"
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="640px"
                      className="object-cover object-center scale-100 opacity-90 transition-transform duration-700"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061527]/96 via-[#061527]/62 to-[#061527]/28"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF] z-20"
                    />

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 h-full w-full p-6 xl:p-8 flex flex-col justify-between text-white"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/12 text-[#00D4FF] backdrop-blur-md border border-white/20">
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                      </div>

                      <div className="max-w-xl">
                        <h3 className="font-display text-[24px] xl:text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-white">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-[14px] xl:text-[15px] leading-[1.58] text-slate-200/95">
                          {service.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {service.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/18 bg-white/10 backdrop-blur-sm px-2.5 py-1 text-[12px] font-medium text-white/95"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <p className="mt-3.5 text-[13px] text-slate-300/90">
                          <span className="font-semibold text-[#00D4FF]">
                            Delivery:{" "}
                          </span>
                          {service.deliveryModel}
                        </p>

                        <div className="mt-5">
                          <Link
                            href="/contact-us#contact-form"
                            className="group/cta inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2.5 text-[13.5px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
                          >
                            <span>Explore {service.shortTitle}</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5"
                              strokeWidth={1.75}
                            />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </article>
                );
              }

              return (
                <button
                  key={service.id}
                  id={service.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-expanded={false}
                  aria-label={service.title}
                  className="group relative flex-[0_0_40px] xl:flex-[0_0_48px] hover:flex-[0_0_52px] xl:hover:flex-[0_0_60px] overflow-hidden rounded-xl border border-[#CBD5E1]/70 bg-[#0A2540] hover:border-[#0284C7]/60 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] cursor-pointer scroll-mt-24"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="80px"
                    className="object-cover object-center scale-105 opacity-45 group-hover:opacity-65 transition-transform duration-700"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-[#0A2540]/75 via-[#013163]/72 to-[#061527]/92"
                  />
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-between py-4 px-1">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[#00D4FF] backdrop-blur-sm border border-white/15 group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                    <span
                      style={{ writingMode: "vertical-rl" }}
                      className="rotate-180 font-display text-[12.5px] font-semibold tracking-[0.01em] text-white/90 group-hover:text-white whitespace-nowrap"
                    >
                      {service.shortTitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile / Tablet: Single-Line Horizontal Scroll-Snap Rail */}
          <div className="lg:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-6 px-6">
            {SERVICE_DOMAINS.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.id}
                  id={`${service.id}-mobile`}
                  className="snap-start shrink-0 w-[84vw] sm:w-[400px] relative overflow-hidden rounded-2xl border border-[#013163]/25 bg-[#061527] text-white min-h-[360px] flex flex-col justify-between p-6"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 84vw, 400px"
                    className="object-cover object-center opacity-70"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#061527]/96 via-[#061527]/68 to-[#061527]/30"
                  />
                  <div className="relative z-10">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/12 text-[#00D4FF] backdrop-blur-md border border-white/20">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </div>
                  <div className="relative z-10">
                    <h3 className="font-display text-[21px] font-bold leading-[1.18] text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.52] text-slate-200">
                      {service.description}
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {service.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/18 bg-white/10 px-2 py-0.5 text-[11.5px] font-medium text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/contact-us#contact-form"
                      className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#00D4FF]"
                    >
                      <span>Talk to an Expert</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TECHNOLOGY EXPERTISE — Compact Dark Interactive Fold */}
      <section className="relative overflow-hidden bg-[#061527] text-white border-b border-white/10 py-14 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-35"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div className="max-w-2xl">
              <SectionEyebrow label="Our Technology Expertise" dark />
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                The right technology for every infrastructure challenge.
              </h2>
              <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.6] text-slate-300">
                We work across open-source and enterprise technology ecosystems
                to deliver flexible, cost-effective and scalable solutions
                without unnecessary vendor dependency.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-xl border border-white/15 bg-white/[0.05] p-1">
                {[
                  { id: "enterprise" as const, label: "Enterprise" },
                  { id: "opensource" as const, label: "Open-Source" },
                ].map((tab) => {
                  const isActive = techTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTechTab(tab.id)}
                      className={cn(
                        "relative px-4 py-2 text-[13px] font-semibold rounded-lg transition-colors cursor-pointer",
                        isActive ? "text-white" : "text-slate-300 hover:text-white"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="services-tech-tab"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <Link
                href="/ecosystem"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2.5 text-[13.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
              >
                <span>Explore Ecosystem</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={techTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {activeTechList.map((tech) => (
                <div
                  key={tech}
                  className="rounded-xl border border-white/12 bg-white/[0.04] backdrop-blur-sm px-5 py-5 text-center font-display text-[15.5px] font-semibold text-white hover:border-[#00D4FF]/55 hover:bg-white/[0.08] transition-all"
                >
                  {tech}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. DELIVERY MODELS — Single-Line Interactive Engagement Track */}
      <section className="bg-white border-b border-[#E2E8F0] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-8">
            <SectionEyebrow label="Our Delivery Models" />
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
              Flexible engagement models designed around your business.
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-[15.5px] leading-[1.6] text-[#475569]">
              Whether you need a one-time infrastructure deployment or a
              long-term technology partner, our delivery models are designed to
              align with your technical, operational and commercial
              requirements.
            </p>
          </div>

          {/* Single-Line Horizontal Track */}
          <div className="overflow-x-auto pb-2 -mx-6 px-6 md:mx-0 md:px-0">
            <div className="inline-flex md:flex items-center gap-2 min-w-max md:min-w-0 border border-[#E2E8F0] bg-[#F6F9FC] rounded-xl p-1.5">
              {DELIVERY_MODELS.map((model, idx) => {
                const isActive = idx === activeModel;
                return (
                  <button
                    key={model.name}
                    type="button"
                    onClick={() => setActiveModel(idx)}
                    onMouseEnter={() => setActiveModel(idx)}
                    className={cn(
                      "relative flex-1 px-4 py-2.5 rounded-lg font-display text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer",
                      isActive ? "text-white" : "text-[#475569] hover:text-[#013163]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="services-model-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{model.short}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail Spotlight Card */}
          <div className="mt-4 rounded-2xl border border-[#E2E8F0] bg-[#F6F9FC]/70 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentModel.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="max-w-2xl"
              >
                <h3 className="font-display text-[21px] sm:text-[23px] font-bold tracking-[-0.02em] text-[#0A2540]">
                  {currentModel.name}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#475569]">
                  {currentModel.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <Link
              href="/contact-us#contact-form"
              className="group shrink-0 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0A2540] hover:to-[#013163] transition-all self-start md:self-center"
            >
              <span>Discuss Engagement</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE */}
      <section className="bg-[#F6F9FC] border-b border-[#E2E8F0] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
            <div className="max-w-2xl">
              <SectionEyebrow label="Industries We Serve" />
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
                Infrastructure solutions tailored to your industry.
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-[15.5px] leading-[1.6] text-[#475569]">
                We understand that every industry has unique infrastructure,
                security, performance and regulatory requirements. Our solutions
                are designed to address these specific challenges.
              </p>
            </div>

            <Link
              href="/#industries"
              className="group shrink-0 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0A2540] hover:to-[#013163] transition-all"
            >
              <span>Explore Industries</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.name}
                  className="group flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-4 hover:border-[#0284C7]/50 hover:shadow-[0_12px_28px_-14px_rgba(1,49,99,0.16)] transition-all"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F6F9FC] border border-[#E2E8F0] text-[#013163] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white group-hover:border-transparent transition-all">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span className="font-display text-[14px] font-semibold text-[#0A2540] leading-snug">
                    {industry.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. WHY TIS LABS */}
      <section className="bg-white border-b border-[#E2E8F0] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <SectionEyebrow label="Why TIS Labs?" />
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
              A technology partner beyond implementation.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY_TIS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7 hover:border-[#0284C7]/45 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-16px_rgba(1,49,99,0.14)] transition-all"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#013163] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6F9FC] border border-[#E2E8F0] text-[#013163] group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white group-hover:border-transparent transition-all">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 font-display text-[18px] font-bold tracking-[-0.015em] text-[#0A2540]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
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
            Let&apos;s build the right infrastructure for your business.
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-slate-200/90">
            Whether you are modernizing existing systems, deploying new
            infrastructure or looking for a reliable managed services partner,
            TIS Labs can help you move forward with confidence.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact-us#contact-form"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3 text-[15px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
            >
              <span>Book an Appointment</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
            <Link
              href="/contact-us#contact-form"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-sm px-7 py-3 text-[15px] font-medium text-white hover:bg-white/20 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
