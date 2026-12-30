"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const SERVICE_DOMAINS = [
  {
    index: "01",
    id: "security-compliance",
    title: "Security & Compliance",
    description:
      "Protect your infrastructure, applications and data with comprehensive cybersecurity, vulnerability assessments, security audits and compliance solutions.",
    technologies: ["VAPT", "SIEM", "EDR", "ISO 27001", "SOC 2", "Firewall", "IAM"],
    deliveryModel: "Consulting, assessment, implementation and managed security",
    image: "/images/services/security.jpg",
  },
  {
    index: "02",
    id: "linux-enterprise-systems",
    title: "Linux & Enterprise Systems",
    description:
      "Build, deploy and manage reliable enterprise environments with Linux, open-source technologies and enterprise-grade operating systems.",
    technologies: ["Red Hat", "Ubuntu", "SUSE", "Rocky Linux", "AlmaLinux"],
    deliveryModel: "Consulting, deployment, migration, subscription and support",
    image: "/images/services/linux.jpg",
  },
  {
    index: "03",
    id: "virtualization-cloud",
    title: "Virtualization & Cloud Infrastructure",
    description:
      "Modernize traditional IT environments with scalable virtualization, private cloud, hybrid cloud and enterprise infrastructure solutions.",
    technologies: ["VMware", "Proxmox", "OpenStack", "KVM", "Microsoft Hyper-V"],
    deliveryModel: "Architecture, implementation, migration and managed infrastructure",
    image: "/images/services/virtualization.jpg",
  },
  {
    index: "04",
    id: "cloud-native-containers",
    title: "Cloud-Native & Container Platforms",
    description:
      "Accelerate application modernization with container orchestration, cloud-native platforms and enterprise Kubernetes environments.",
    technologies: ["Kubernetes", "Docker", "Red Hat OpenShift", "Rancher", "Helm"],
    deliveryModel: "Consulting, platform deployment, integration and support",
    image: "/images/services/cloud-native.jpg",
  },
  {
    index: "05",
    id: "hpc-ai-infrastructure",
    title: "HPC & AI Infrastructure",
    description:
      "Power computationally intensive workloads, scientific research and artificial intelligence with purpose-built high-performance computing infrastructure.",
    technologies: ["NVIDIA", "AMD", "Slurm", "CUDA", "InfiniBand", "GPU Clusters"],
    deliveryModel: "Architecture, deployment, optimization and infrastructure management",
    image: "/images/services/hpc-datacenter.webp",
  },
  {
    index: "06",
    id: "enterprise-storage",
    title: "Enterprise Storage & Business Continuity",
    description:
      "Protect business-critical data with scalable storage, backup, disaster recovery and business continuity solutions.",
    technologies: ["Ceph", "Lustre", "IBM Storage", "NetApp", "Veeam", "NFS"],
    deliveryModel: "Consulting, deployment, migration, backup and disaster recovery",
    image: "/images/services/storage.jpg",
  },
  {
    index: "07",
    id: "network-connectivity",
    title: "Network & Connectivity Services",
    description:
      "Establish secure, reliable and high-performance connectivity across enterprise networks, data centers and distributed environments.",
    technologies: ["Cisco", "Juniper", "Fortinet", "SD-WAN", "Ethernet", "InfiniBand"],
    deliveryModel: "Network design, implementation, optimization and management",
    image: "/images/services/network-fiber.jpg",
  },
  {
    index: "08",
    id: "database-data-platforms",
    title: "Database & Data Platforms",
    description:
      "Deploy, optimize and manage enterprise database environments that deliver performance, availability and scalability for critical workloads.",
    technologies: ["PostgreSQL", "MySQL", "MariaDB", "MongoDB", "Oracle Database"],
    deliveryModel: "Consulting, deployment, migration, optimization and administration",
    image: "/images/services/database.jpg",
  },
  {
    index: "09",
    id: "automation-observability",
    title: "Automation & Observability",
    description:
      "Reduce operational complexity through infrastructure automation, configuration management, monitoring and centralized observability.",
    technologies: ["Ansible", "Terraform", "Prometheus", "Grafana", "ELK Stack", "Zabbix"],
    deliveryModel: "Consulting, automation implementation, integration and monitoring",
    image: "/images/services/automation.jpg",
  },
  {
    index: "10",
    id: "enterprise-applications",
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
  },
  {
    index: "11",
    id: "managed-services",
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
  },
] as const;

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
    name: "Consulting & Advisory",
    description:
      "Technology assessments, infrastructure audits, architecture design and modernization roadmaps.",
  },
  {
    name: "Project-Based Implementation",
    description:
      "End-to-end planning, deployment, configuration and integration of technology solutions.",
  },
  {
    name: "Managed Services",
    description:
      "Continuous monitoring, administration, maintenance and optimization of enterprise infrastructure.",
  },
  {
    name: "Technical Support & AMC",
    description:
      "Preventive maintenance, troubleshooting, technical assistance and annual maintenance contracts.",
  },
  {
    name: "Migration & Modernization",
    description:
      "Migration of existing infrastructure, applications and workloads to modern technology platforms.",
  },
  {
    name: "Staff Augmentation",
    description:
      "Dedicated technical professionals to support internal IT teams and infrastructure projects.",
  },
  {
    name: "Training & Enablement",
    description:
      "Technical workshops, knowledge transfer and capability development for internal teams.",
  },
] as const;

const INDUSTRIES = [
  "Manufacturing",
  "Education & Research",
  "Healthcare & Life Sciences",
  "BFSI",
  "Government & Public Sector",
  "IT & ITES",
  "Telecommunications",
  "Energy & Utilities",
  "Media & Entertainment",
  "Retail & E-commerce",
  "AI & Technology Companies",
] as const;

const WHY_TIS = [
  {
    title: "End-to-End Expertise",
    description:
      "From infrastructure architecture and procurement to deployment, optimization and ongoing support.",
  },
  {
    title: "Open-Source & Enterprise Expertise",
    description:
      "Solutions across both open-source and commercial technology ecosystems.",
  },
  {
    title: "Technology-Agnostic Approach",
    description:
      "Infrastructure recommendations based on business requirements, performance and total cost of ownership.",
  },
  {
    title: "Experienced Technical Team",
    description:
      "Expertise across cloud, Linux, HPC, AI, storage, networking and cybersecurity.",
  },
  {
    title: "Scalable Solutions",
    description:
      "Infrastructure designed to support future growth and evolving workloads.",
  },
  {
    title: "Long-Term Support",
    description:
      "Continuous technical assistance and managed infrastructure services beyond initial deployment.",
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
    <div className="flex items-center gap-3 mb-4">
      <span
        aria-hidden="true"
        className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
      />
      <span
        className={cn(
          "text-[13px] font-semibold tracking-[0.04em]",
          dark ? "text-[#00D4FF]" : "text-[#013163]"
        )}
      >
        {label}
      </span>
    </div>
  );
}

export function ServicesPageContent() {
  const [activeModel, setActiveModel] = useState(0);

  return (
    <>
      {/* Section 1 – Hero Section */}
      <section className="relative mt-16 overflow-hidden bg-[#061527] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 56% 72% at 86% 22%, rgba(0, 212, 255, 0.16) 0%, transparent 65%), radial-gradient(ellipse 48% 56% at 14% 85%, rgba(49, 51, 124, 0.35) 0%, transparent 65%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <div className="max-w-4xl">
            <SectionEyebrow label="Services" dark />
            <h1 className="text-[36px] sm:text-[48px] lg:text-[58px] font-medium leading-[1.06] tracking-[-0.035em] text-white">
              Enterprise infrastructure built for performance, security and
              scale.
            </h1>
            <p className="mt-7 max-w-2xl text-[16.5px] sm:text-[18px] leading-[1.6] text-slate-300/95">
              From high-performance computing and AI infrastructure to
              enterprise cloud, cybersecurity and managed services, TIS Labs
              delivers end-to-end technology solutions that help organizations
              build, modernize, secure and manage their IT environments.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#explore-services"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
              >
                <span>Explore Our Services</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.04] px-6 py-3 text-[14.5px] font-medium text-white hover:bg-white/12 transition-colors"
              >
                <span>Talk to an Expert</span>
                <ArrowRight
                  className="h-4 w-4 opacity-80 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Jump Rail */}
      <div className="bg-[#FAFBFD] border-b border-[#E2E8F0] overflow-x-auto">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 flex items-center gap-2 py-3.5 min-w-max">
          {SERVICE_DOMAINS.map((domain) => (
            <a
              key={domain.id}
              href={`#${domain.id}`}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-[12px] font-medium text-[#334155] hover:border-[#0284C7] hover:text-[#013163] transition-colors whitespace-nowrap"
            >
              <span className="font-mono text-[10px] text-[#0284C7]">
                {domain.index}
              </span>
              <span>{domain.title.split("&")[0].trim()}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Section 2 – Explore Our Services (All 11 Domains) */}
      <section
        id="explore-services"
        className="bg-white border-b border-[#E2E8F0] scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="max-w-3xl mb-14">
            <SectionEyebrow label="Explore Our Services" />
            <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Comprehensive technology solutions for modern enterprises.
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-[#475569]">
              Explore our service portfolio across 11 technology domains,
              designed to address complex infrastructure challenges and support
              evolving business requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {SERVICE_DOMAINS.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="group grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-md border border-[#E2E8F0] bg-white hover:border-[#0284C7]/50 hover:shadow-[0_18px_40px_-16px_rgba(10,37,64,0.14)] transition-all scroll-mt-24"
              >
                {/* Left Photo */}
                <div className="relative lg:col-span-4 min-h-[220px] lg:min-h-full overflow-hidden bg-[#0A2540]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#061527]/60 via-transparent to-[#061527]/25"
                  />
                  <span className="absolute top-4 left-4 font-mono text-[11px] font-semibold tracking-[0.1em] text-white bg-[#061527]/75 backdrop-blur-sm border border-white/15 px-2.5 py-1">
                    {service.index} / 11
                  </span>
                </div>

                {/* Right Editorial Spec Sheet */}
                <div className="lg:col-span-8 p-7 sm:p-8 lg:p-9 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[23px] sm:text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-[#0A2540] group-hover:text-[#013163] transition-colors">
                      {service.index}. {service.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[#475569] max-w-2xl">
                      {service.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-[#E2E8F0]">
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#0284C7] mb-2">
                          Technologies
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {service.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-[11px] text-[#334155] bg-[#F6F9FC] border border-[#E2E8F0] px-2 py-0.5 rounded-sm"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#0284C7] mb-2">
                          Delivery model
                        </p>
                        <p className="text-[14px] leading-[1.55] text-[#334155]">
                          {service.deliveryModel}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
                    <Link
                      href="/#contact"
                      className="inline-flex items-center gap-2 text-[14px] font-medium text-[#013163] group-hover:text-[#0284C7] transition-colors"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        strokeWidth={1.75}
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 – Our Technology Expertise */}
      <section className="bg-[#061527] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <SectionEyebrow label="Our Technology Expertise" dark />
              <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
                The right technology for every infrastructure challenge.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-slate-300/90">
                We work across open-source and enterprise technology ecosystems
                to deliver flexible, cost-effective and scalable solutions
                without unnecessary vendor dependency.
              </p>
            </div>

            <Link
              href="/#ecosystem"
              className="group shrink-0 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0A2540] hover:to-[#013163] transition-all"
            >
              <span>Explore Our Technology Ecosystem</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 border border-white/12 divide-y lg:divide-y-0 lg:divide-x divide-white/12">
            <div className="p-8 sm:p-10">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF] mb-6">
                Enterprise technologies
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ENTERPRISE_TECH.map((tech) => (
                  <div
                    key={tech}
                    className="border border-white/12 bg-white/[0.03] px-4 py-4 text-center text-[14px] font-medium text-white hover:border-[#00D4FF]/55 hover:bg-white/[0.07] transition-colors"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 sm:p-10">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF] mb-6">
                Open-source technologies
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {OPENSOURCE_TECH.map((tech) => (
                  <div
                    key={tech}
                    className="border border-white/12 bg-white/[0.03] px-4 py-4 text-center text-[14px] font-medium text-white hover:border-[#00D4FF]/55 hover:bg-white/[0.07] transition-colors"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 – Our Delivery Models */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="max-w-3xl mb-12">
            <SectionEyebrow label="Our Delivery Models" />
            <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              Flexible engagement models designed around your business.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#475569]">
              Whether you need a one-time infrastructure deployment or a
              long-term technology partner, our delivery models are designed to
              align with your technical, operational and commercial
              requirements.
            </p>
          </div>

          <div className="border-t border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {DELIVERY_MODELS.map((model, idx) => {
              const isActive = idx === activeModel;
              return (
                <button
                  key={model.name}
                  type="button"
                  onMouseEnter={() => setActiveModel(idx)}
                  onClick={() => setActiveModel(idx)}
                  className={cn(
                    "relative w-full text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center py-6 px-3 sm:px-5 transition-colors cursor-pointer",
                    isActive ? "bg-[#F6F9FC]" : "hover:bg-[#FAFBFD]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="services-delivery-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#013163] to-[#00D4FF]"
                    />
                  )}
                  <div className="md:col-span-5 flex items-center gap-4">
                    <span className="font-mono text-[11px] font-semibold text-[#0284C7] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[18px] font-medium text-[#0A2540]">
                      {model.name}
                    </span>
                  </div>
                  <p className="md:col-span-7 text-[15px] leading-[1.6] text-[#475569]">
                    {model.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5 – Industries We Serve */}
      <section className="bg-[#FAFBFD] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow label="Industries We Serve" />
              <h2 className="text-[32px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
                Infrastructure solutions tailored to your industry.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#475569]">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E8F0] bg-white">
            {INDUSTRIES.map((industry, idx) => (
              <div
                key={industry}
                className="border-r border-b border-[#E2E8F0] p-6 hover:bg-[#F6F9FC] transition-colors"
              >
                <span className="font-mono text-[10px] text-[#0284C7] tracking-[0.08em]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="mt-2.5 text-[15.5px] font-medium text-[#0A2540]">
                  {industry}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 – Why TIS Labs? */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow label="Why TIS Labs?" />
            <h2 className="text-[32px] sm:text-[38px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A2540]">
              A technology partner beyond implementation.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0]">
            {WHY_TIS.map((item, idx) => (
              <div
                key={item.title}
                className="group relative border-r border-b border-[#E2E8F0] p-7 sm:p-8 hover:bg-[#FAFBFD] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#013163] to-[#00D4FF] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                />
                <span className="font-mono text-[11px] font-semibold text-[#0284C7] tracking-[0.08em]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[19px] font-medium tracking-[-0.015em] text-[#0A2540]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 – Final CTA */}
      <section className="relative overflow-hidden bg-[#040D19] text-white py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(2, 132, 199, 0.22) 0%, transparent 68%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl px-6 md:px-8 text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF] mb-4">
            Get Started
          </p>
          <h2 className="text-[34px] sm:text-[44px] font-medium leading-[1.08] tracking-[-0.03em] text-white">
            Let&apos;s build the right infrastructure for your business.
          </h2>
          <p className="mt-5 text-[16.5px] sm:text-[17.5px] leading-[1.6] text-slate-300/90 max-w-2xl mx-auto">
            Whether you are modernizing existing systems, deploying new
            infrastructure or looking for a reliable managed services partner,
            TIS Labs can help you move forward with confidence.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-7 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.04] px-7 py-3 text-[14.5px] font-medium text-white hover:bg-white/12 transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4 opacity-80 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
