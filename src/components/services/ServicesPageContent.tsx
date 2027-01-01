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
  href?: string;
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
    href: "/services/security",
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
    href: "/services/linux-enterprise-systems",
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
    href: "/services/virtualization-cloud",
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
    href: "/services/cloud-native-containers",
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
    href: "/services/hpc-ai-infrastructure",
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
    href: "/services/enterprise-storage",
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
    href: "/services/network-connectivity",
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
    href: "/services/database-data-platforms",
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
    href: "/services/automation-observability",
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
    href: "/services/enterprise-applications",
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
    href: "/services/managed-services",
  },
];

type TechLogoItem = {
  name: string;
  src: string;
  width: number;
  height: number;
  className?: string;
  showLabel?: boolean;
};

const ENTERPRISE_TECH: ReadonlyArray<TechLogoItem> = [
  { name: "Red Hat", src: "/images/partners/redhat.svg", width: 156, height: 44, className: "h-8 w-auto" },
  { name: "VMware", src: "/images/tech/vmware.svg", width: 150, height: 34, className: "h-5 sm:h-6 w-auto" },
  { name: "NVIDIA", src: "/images/tech/nvidia.svg", width: 156, height: 34, className: "h-6 sm:h-7 w-auto" },
  { name: "IBM", src: "/images/tech/ibm.svg", width: 112, height: 44, className: "h-7 sm:h-8 w-auto" },
  { name: "NetApp", src: "/images/tech/netapp.svg", width: 156, height: 36, className: "h-7 sm:h-8 w-auto" },
  { name: "Cisco", src: "/images/tech/cisco.svg", width: 120, height: 48, className: "h-8 sm:h-9 w-auto" },
  { name: "Fortinet", src: "/images/tech/fortinet.svg", width: 164, height: 32, className: "h-5 sm:h-6 w-auto" },
  { name: "Veeam", src: "/images/tech/veeam.svg", width: 148, height: 36, className: "h-6 sm:h-7 w-auto" },
];

const OPENSOURCE_TECH: ReadonlyArray<TechLogoItem> = [
  { name: "Linux", src: "/images/tech/linux.svg", width: 44, height: 50, className: "h-9 w-auto", showLabel: true },
  { name: "Kubernetes", src: "/images/tech/kubernetes.svg", width: 44, height: 44, className: "h-9 w-auto", showLabel: true },
  { name: "OpenStack", src: "/images/tech/openstack.svg", width: 150, height: 40, className: "h-8 w-auto" },
  { name: "Ceph", src: "/images/tech/ceph.png", width: 96, height: 56, className: "h-11 w-auto" },
  { name: "Proxmox", src: "/images/tech/proxmox.svg", width: 156, height: 34, className: "h-7 w-auto" },
  { name: "Ansible", src: "/images/tech/ansible.svg", width: 44, height: 44, className: "h-9 w-auto", showLabel: true },
  { name: "PostgreSQL", src: "/images/tech/postgresql.svg", width: 44, height: 44, className: "h-9 w-auto", showLabel: true },
  { name: "Prometheus", src: "/images/tech/prometheus.svg", width: 44, height: 44, className: "h-9 w-auto", showLabel: true },
];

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

const INDUSTRIES: { name: string; image: string; icon: LucideIcon }[] = [
  { name: "Manufacturing", image: "/images/industries/manufacturing.jpg", icon: Factory },
  { name: "Education & Research", image: "/images/industries/research.jpg", icon: FlaskConical },
  { name: "Healthcare & Life Sciences", image: "/images/industries/healthcare.jpg", icon: HeartPulse },
  { name: "BFSI", image: "/images/industries/bfsi.jpg", icon: Landmark },
  { name: "Government & Public Sector", image: "/images/industries/government.jpg", icon: Building2 },
  { name: "IT & ITES", image: "/images/industries/datacenters.jpg", icon: Server },
  { name: "Telecommunications", image: "/images/industries/telecom.jpg", icon: Radio },
  { name: "Energy & Utilities", image: "/images/industries/energy.jpg", icon: Zap },
  { name: "Media & Entertainment", image: "/images/industries/media.jpg", icon: Tv },
  { name: "Retail & E-commerce", image: "/images/industries/retail.jpg", icon: ShoppingBag },
  { name: "AI & Technology Companies", image: "/images/industries/ai-tech.jpg", icon: Sparkles },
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

/** Clean Stripe-inspired frosted glass visuals for each of the 7 engagement models */
function DeliveryModelIllustration({ index }: { index: number }) {
  const cardShell =
    "relative w-full max-w-[420px] overflow-hidden rounded-2xl border border-white/15 bg-[#0A1E34]/85 backdrop-blur-xl p-6 text-white shadow-[0_28px_60px_-24px_rgba(0,0,0,0.68)]";
  const topHairline = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-transparent"
    />
  );

  if (index === 0) {
    return (
      <div className={cardShell}>
        {topHairline}
        <div className="flex items-center justify-between mb-5">
          <h4 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
            Advisory Framework
          </h4>
          <span className="rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#7DD3FC]">
            Assessment
          </span>
        </div>
        <div className="space-y-3">
          {[
            { label: "Compute & HPC", tone: "from-[#0284C7] to-[#00D4FF]", w: "88%" },
            { label: "Security & Compliance", tone: "from-[#0284C7] to-[#38BDF8]", w: "74%" },
            { label: "Storage & Business Continuity", tone: "from-[#0369A1] to-[#00D4FF]", w: "68%" },
            { label: "Network Fabric", tone: "from-[#0284C7] to-[#67E8F9]", w: "82%" },
          ].map((row, idx) => (
            <div key={row.label} className="space-y-1.5">
              <div className="flex items-center justify-between font-sans text-[13px] font-medium text-slate-200">
                <span>{row.label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("h-full origin-left rounded-full bg-gradient-to-r", row.tone)}
                  style={{ width: row.w }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className={cardShell}>
        {topHairline}
        <div className="flex items-center justify-between mb-5">
          <h4 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
            Deployment Roadmap
          </h4>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-emerald-300">
            End-to-End
          </span>
        </div>
        <div className="relative space-y-2.5 pl-6">
          <span
            aria-hidden="true"
            className="absolute left-[7px] top-2.5 bottom-2.5 w-px bg-gradient-to-b from-[#00D4FF] via-[#0284C7]/60 to-white/15"
          />
          {[
            { phase: "Architecture Sign-off", done: true },
            { phase: "Hardware & OS Build", done: true },
            { phase: "Integration & Testing", done: false, active: true },
            { phase: "Production Handover", done: false },
          ].map((m, idx) => (
            <motion.div
              key={m.phase}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.32, delay: idx * 0.07 }}
              className={cn(
                "relative flex items-center justify-between rounded-xl border px-3.5 py-2.5 font-sans text-[13px]",
                m.active
                  ? "border-[#00D4FF]/40 bg-[#0284C7]/18 text-white font-medium"
                  : "border-white/10 bg-white/[0.04] text-slate-200"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[22px] h-2.5 w-2.5 rounded-full ring-4 ring-[#0A1E34]",
                  m.done
                    ? "bg-emerald-400"
                    : m.active
                      ? "bg-[#00D4FF]"
                      : "bg-slate-500"
                )}
              />
              <span>{m.phase}</span>
              <span
                className={cn(
                  "text-[11px] font-medium",
                  m.done
                    ? "text-emerald-300"
                    : m.active
                      ? "text-[#7DD3FC]"
                      : "text-slate-400"
                )}
              >
                {m.done ? "Ready" : m.active ? "Active" : "Next"}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className={cardShell}>
        {topHairline}
        <div className="flex items-center justify-between mb-5">
          <h4 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
            Managed Operations
          </h4>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Continuous
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3.5">
            <p className="font-sans text-[11.5px] text-slate-400">Operations</p>
            <p className="mt-1 font-display text-[18px] font-semibold text-white">
              Monitoring
            </p>
          </div>
          <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3.5">
            <p className="font-sans text-[11.5px] text-slate-400">Lifecycle</p>
            <p className="mt-1 font-display text-[18px] font-semibold text-[#7DD3FC]">
              Optimization
            </p>
          </div>
        </div>
        <div className="flex items-end gap-1.5 h-12">
          {[48, 60, 52, 70, 64, 78, 72, 86, 80, 92, 84, 96].map((h, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0.2 }}
              animate={{ scaleY: [0.65, 1, 0.72] }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                repeatType: "mirror",
                delay: i * 0.08,
                ease: "easeInOut",
              }}
              className="flex-1 origin-bottom rounded-sm bg-gradient-to-t from-[#0284C7] to-[#00D4FF]/90"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (index === 3) {
    return (
      <div className={cardShell}>
        {topHairline}
        <div className="flex items-center justify-between mb-5">
          <h4 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
            Support &amp; AMC Coverage
          </h4>
          <span className="rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#7DD3FC]">
            Contracted
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            "Preventive Maintenance",
            "Troubleshooting",
            "Technical Assistance",
            "Annual Maintenance",
          ].map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-3 font-sans text-[13px] font-medium text-slate-100"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D4FF]" strokeWidth={1.9} />
              <span>{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (index === 4) {
    return (
      <div className={cardShell}>
        {topHairline}
        <div className="flex items-center justify-between mb-5">
          <h4 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
            Modernization Phases
          </h4>
          <span className="rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#7DD3FC]">
            Phased
          </span>
        </div>
        <div className="space-y-3">
          {[
            { wave: "Non-Production Environments", w: "100%", status: "Complete", tone: "text-emerald-300" },
            { wave: "Core Applications", w: "78%", status: "In Progress", tone: "text-[#7DD3FC]" },
            { wave: "Database Platforms", w: "44%", status: "Planned", tone: "text-slate-400" },
          ].map((item, idx) => (
            <motion.div
              key={item.wave}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 space-y-2"
            >
              <div className="flex items-center justify-between gap-2 font-sans text-[13px]">
                <span className="font-medium text-white">{item.wave}</span>
                <span className={cn("text-[11.5px] font-medium shrink-0", item.tone)}>
                  {item.status}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full origin-left rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#00D4FF]"
                  style={{ width: item.w }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (index === 5) {
    return (
      <div className={cardShell}>
        {topHairline}
        <div className="flex items-center justify-between mb-5">
          <h4 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
            Dedicated Specialists
          </h4>
          <span className="rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#7DD3FC]">
            On-Site &amp; Remote
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            "Linux Architects",
            "Cloud Engineers",
            "HPC Specialists",
            "Security Analysts",
            "Storage Admins",
            "NOC Operators",
          ].map((role, idx) => (
            <motion.div
              key={role}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.05 }}
              className="rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 font-sans text-[13px] font-medium text-slate-100"
            >
              {role}
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cardShell}>
      {topHairline}
      <div className="flex items-center justify-between mb-5">
        <h4 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
          Enablement Tracks
        </h4>
        <span className="rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#7DD3FC]">
          Hands-On
        </span>
      </div>
      <div className="space-y-2.5">
        {[
          "Linux & Virtualization Foundations",
          "Container & Cloud Operations",
          "HPC, Storage & Observability",
          "Security Hardening & Runbooks",
        ].map((topic, idx) => (
          <motion.div
            key={topic}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.06 }}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-sans text-[13px] font-medium text-slate-100"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0284C7]/25 text-[11.5px] font-semibold text-[#7DD3FC]">
              {idx + 1}
            </span>
            <span>{topic}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function ServicesPageContent() {
  const [activeIdx, setActiveIdx] = useState(4); // Default spotlight: HPC & AI Infrastructure
  const [techTab, setTechTab] = useState<"enterprise" | "opensource">("enterprise");
  const [activeModel, setActiveModel] = useState(0);
  const [activeWhy, setActiveWhy] = useState(0);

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
  const enterpriseActive = techTab === "enterprise";

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO — Single-Fold Moving Atmospheric Canvas */}
      <section className="relative mt-16 overflow-hidden bg-[#061527] text-white border-b border-white/10 min-h-[calc(100svh-4rem)] lg:max-h-[600px] flex flex-col justify-between">
        {/* Slowly panning & zooming (Ken Burns) background photograph — clearly visible on the right */}
        <motion.div
          aria-hidden="true"
          initial={{ scale: 1.02, x: "0%", y: "0%" }}
          animate={{ scale: [1.02, 1.12, 1.04], x: ["0%", "-2.5%", "1%"], y: ["0%", "-1.5%", "0.5%"] }}
          transition={{ duration: 24, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 right-0 lg:-right-[10%] w-full lg:w-[70%]"
        >
          <Image
            src="/images/services/hero-motion.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover object-right opacity-90"
          />
        </motion.div>

        {/* Left-focused gradient scrim leaving the right side bright & visible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #061527 0%, rgba(6, 21, 39, 0.96) 36%, rgba(1, 49, 99, 0.48) 62%, rgba(4, 13, 25, 0.14) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-25"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 pt-16 sm:pt-20 pb-12 my-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[590px]"
          >
            <SectionEyebrow label="Services" dark />
            <h1 className="font-display text-[31px] sm:text-[43px] lg:text-[53px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Enterprise infrastructure built for performance, security and
              scale.
            </h1>
            <p className="mt-5 max-w-2xl text-[13px] leading-[1.6] text-slate-200/95">
              From high-performance computing and AI infrastructure to
              enterprise cloud, cybersecurity and managed services, TIS Labs
              delivers end-to-end technology solutions that help organizations
              build, modernize, secure and manage their IT environments.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#explore-services"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[12px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
              >
                <span>Explore Our Services</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>
              <Link
                href="/contact-us#contact-form"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-sm px-6 py-3 text-[12px] font-medium text-white hover:bg-white/20 transition-colors"
              >
                Talk to an Expert
              </Link>
            </div>
          </motion.div>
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
                            href={service.href ?? "/contact-us#contact-form"}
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
              {(enterpriseActive ? ENTERPRISE_TECH : OPENSOURCE_TECH).map(
                (tech) => (
                  <div
                    key={tech.name}
                    title={tech.name}
                    className="flex h-[84px] items-center justify-center gap-3 rounded-md border border-white/20 bg-white px-5 py-4 hover:border-[#00D4FF] hover:shadow-[0_12px_30px_-10px_rgba(0,212,255,0.35)] transition-all"
                  >
                    <Image
                      src={tech.src}
                      alt={tech.name}
                      width={tech.width}
                      height={tech.height}
                      unoptimized
                      className={cn("object-contain shrink-0", tech.className)}
                    />
                    {tech.showLabel && (
                      <span className="font-display text-[15px] font-semibold text-[#0A2540] whitespace-nowrap">
                        {tech.name}
                      </span>
                    )}
                  </div>
                )
              )}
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
            <div className="inline-flex md:flex items-center gap-2 min-w-max md:min-w-0 border border-[#E2E8F0] bg-[#F6F9FC] rounded-sm p-1.5">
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

          {/* Illustrated Split Spotlight Card */}
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-sm border border-[#E2E8F0] bg-white shadow-[0_22px_50px_-24px_rgba(10,37,64,0.14)]">
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentModel.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#EFF8FF] px-3 py-1 font-sans text-[12px] font-semibold text-[#0284C7] tabular-nums mb-4">
                    Model {activeModel + 1} of {DELIVERY_MODELS.length}
                  </span>
                  <h3 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.025em] leading-[1.14] text-[#0A2540]">
                    {currentModel.name}
                  </h3>
                  <p className="mt-3 font-sans text-[15.5px] leading-[1.65] text-[#475569] max-w-lg">
                    {currentModel.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8">
                <Link
                  href="/contact-us#contact-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 font-sans text-[14px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(2,132,199,0.55)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
                >
                  <span>Discuss Engagement</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.9}
                  />
                </Link>
              </div>
            </div>

            {/* Right Elevated Dark-Sapphire Visual Stage */}
            <div className="lg:col-span-6 relative bg-[#041223] p-6 sm:p-9 flex items-center justify-center min-h-[290px] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 70% 70% at 65% 30%, rgba(0,212,255,0.20) 0%, transparent 65%), radial-gradient(ellipse 60% 60% at 15% 85%, rgba(27,28,94,0.45) 0%, transparent 65%)",
                }}
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModel}
                  initial={{ opacity: 0, scale: 0.96, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 w-full flex items-center justify-center"
                >
                  <DeliveryModelIllustration index={activeModel} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE — Balanced 4×3 Full-Bleed Photo Grid */}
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
              href="/industries"
              className="group shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 font-sans text-[14px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(2,132,199,0.55)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
            >
              <span>Explore Industries</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.9}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon;
              return (
                <Link
                  key={industry.name}
                  href="/industries"
                  className="group relative overflow-hidden rounded-sm border border-[#CBD5E1]/70 bg-[#041223] h-[142px] sm:h-[154px] flex items-end shadow-[0_10px_26px_-18px_rgba(10,37,64,0.35)] hover:border-[#0284C7]/70 hover:shadow-[0_18px_36px_-16px_rgba(1,49,99,0.38)] transition-all duration-300"
                >
                  <Image
                    src={industry.image}
                    alt={industry.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.07]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#040D19]/92 via-[#041326]/42 to-transparent transition-opacity duration-300 group-hover:from-[#013163]/92"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-transparent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <div className="relative z-10 flex w-full items-center justify-between gap-2.5 p-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/14 backdrop-blur-md border border-white/20 text-[#7DD3FC] group-hover:bg-[#00D4FF] group-hover:text-[#040D19] group-hover:border-transparent transition-colors">
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
                      </span>
                      <span className="font-display text-[14.5px] font-semibold text-white leading-snug truncate">
                        {industry.name}
                      </span>
                    </div>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-white/60 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-[#00D4FF] transition-all"
                      strokeWidth={2}
                    />
                  </div>
                </Link>
              );
            })}

            {/* 12th slot — fills the 4×3 grid symmetrically */}
            <Link
              href="/industries"
              className="group relative overflow-hidden rounded-sm border border-[#0284C7]/45 bg-gradient-to-br from-[#041223] via-[#013163] to-[#0284C7] h-[142px] sm:h-[154px] p-5 flex flex-col justify-between text-white shadow-[0_14px_32px_-16px_rgba(1,49,99,0.5)] hover:shadow-[0_20px_42px_-14px_rgba(2,132,199,0.55)] transition-all duration-300"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#00D4FF]/22 blur-2xl group-hover:bg-[#00D4FF]/34 transition-colors"
              />
              <span className="relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm">
                <ArrowRight
                  className="h-4 w-4 text-[#00D4FF] transition-transform group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </span>
              <div className="relative z-10">
                <p className="font-display text-[17px] font-bold leading-snug text-white">
                  Explore Industries
                </p>
                <p className="mt-0.5 font-sans text-[12.5px] text-slate-200/85">
                  View all sector solutions
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. WHY TIS LABS — Interactive Asymmetric Spotlight */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-11">
            <SectionEyebrow label="Why TIS Labs?" />
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0A2540]">
              A technology partner beyond implementation.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white shadow-[0_22px_50px_-24px_rgba(10,37,64,0.12)]">
            {/* Left Dark Spotlight Panel */}
            <div className="lg:col-span-5 relative overflow-hidden bg-[#041223] text-white p-8 sm:p-10 flex flex-col justify-between min-h-[340px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 70% at 85% 15%, rgba(0,212,255,0.20) 0%, transparent 62%), radial-gradient(ellipse 65% 65% at 10% 90%, rgba(27,28,94,0.48) 0%, transparent 65%)",
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-transparent"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-1 font-sans text-[12px] font-medium text-[#7DD3FC] tabular-nums">
                  {activeWhy + 1} of {WHY_TIS.length}
                </span>
                <span className="font-sans text-[12px] font-medium text-slate-300">
                  Core Advantage
                </span>
              </div>

              <AnimatePresence mode="wait">
                {(() => {
                  const ActiveIcon = WHY_TIS[activeWhy].icon;
                  return (
                    <motion.div
                      key={WHY_TIS[activeWhy].title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 py-8"
                    >
                      <span
                        aria-hidden="true"
                        className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#00D4FF]/85 text-[#040D19] shadow-[0_14px_34px_-10px_rgba(0,212,255,0.45)]"
                      >
                        <ActiveIcon className="h-6 w-6 text-white" strokeWidth={1.9} />
                      </span>
                      <h3 className="font-display text-[26px] sm:text-[30px] font-bold leading-[1.14] tracking-[-0.025em] text-white">
                        {WHY_TIS[activeWhy].title}
                      </h3>
                      <p className="mt-3.5 font-sans text-[15.5px] leading-[1.65] text-slate-200/90 max-w-[38ch]">
                        {WHY_TIS[activeWhy].description}
                      </p>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>

              {/* Clean 6-segment indicator */}
              <div aria-hidden="true" className="relative z-10 grid grid-cols-6 gap-1.5">
                {WHY_TIS.map((seg, segIdx) => (
                  <span
                    key={seg.title}
                    className={cn(
                      "h-[3px] rounded-full transition-colors duration-300",
                      segIdx === activeWhy
                        ? "bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                        : "bg-white/15"
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Right Interactive 6-Row Index */}
            <div className="lg:col-span-7 divide-y divide-[#E2E8F0] border-t lg:border-t-0 lg:border-l border-[#E2E8F0]">
              {WHY_TIS.map((item, idx) => {
                const isActive = idx === activeWhy;
                const Icon = item.icon;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onMouseEnter={() => setActiveWhy(idx)}
                    onClick={() => setActiveWhy(idx)}
                    className={cn(
                      "relative w-full text-left flex items-center justify-between gap-5 px-6 sm:px-8 py-4.5 transition-colors cursor-pointer",
                      isActive ? "bg-[#F4FAFF]" : "hover:bg-[#FAFBFD]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="services-why-bar"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#013163] to-[#00D4FF]"
                      />
                    )}
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300",
                          isActive
                            ? "bg-gradient-to-br from-[#013163] to-[#0284C7] text-white shadow-[0_8px_18px_-8px_rgba(2,132,199,0.55)]"
                            : "bg-[#F1F5F9] text-[#475569]"
                        )}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.85} />
                      </span>
                      <span
                        className={cn(
                          "font-display text-[16px] font-semibold tracking-[-0.015em] truncate transition-colors",
                          isActive ? "text-[#0A2540]" : "text-[#475569]"
                        )}
                      >
                        {item.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-all",
                        isActive
                          ? "text-[#0284C7] translate-x-0.5"
                          : "text-slate-300"
                      )}
                      strokeWidth={1.75}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CREATIVE FINAL CTA — Full-Bleed Architectural Image Backdrop */}
      <section className="relative overflow-hidden bg-[#040D19] text-white min-h-[440px] flex items-center">
        <Image
          src="/images/services/cta-blueprint.jpg"
          alt="High-density circuit board and enterprise infrastructure engineering"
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
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-35"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-5">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-8 bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF]">
                  Start Your Infrastructure Transformation
                </span>
              </div>

              <h2 className="font-display text-[32px] sm:text-[44px] lg:text-[50px] font-bold leading-[1.06] tracking-[-0.03em] text-white max-w-[17ch]">
                Let&apos;s build the right infrastructure for your business.
              </h2>

              <p className="mt-5 text-[14px] sm:text-[15.5px] leading-[1.6] text-slate-200/90 max-w-xl">
                Whether you are modernizing existing systems, deploying new
                infrastructure or looking for a reliable managed services
                partner, TIS Labs can help you move forward with confidence.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end">
              <div className="flex flex-wrap lg:flex-col gap-3 w-full sm:w-auto lg:w-[240px]">
                <Link
                  href="/contact-us#contact-form"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-[14.5px] font-medium text-[#040D19] hover:bg-[#E2E8F0] transition-colors shadow-xl"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
                <Link
                  href="/contact-us#contact-form"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/[0.08] backdrop-blur-md px-7 py-3.5 text-[14.5px] font-medium text-white hover:bg-white/18 transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight
                    className="h-4 w-4 opacity-85 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
