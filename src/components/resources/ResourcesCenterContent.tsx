"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ResourceCategory = "Articles" | "Case Studies" | "Guides";

export type ResourceRecord = {
  id: string;
  index: string;
  category: ResourceCategory;
  domain: string;
  date: string;
  sortOrder: number; // higher = newer
  readTime: string;
  title: string;
  summary: string;
  featured?: boolean;
  tags: string[];
  accent: string;
  highlights: string[];
  body: string[];
};

const RESOURCES_DATA: ResourceRecord[] = [
  {
    id: "hpc-defence-case-study",
    index: "01",
    category: "Case Studies",
    domain: "HPC & AI Infrastructure",
    date: "December 2026",
    sortOrder: 9,
    readTime: "7 min read",
    featured: true,
    title:
      "Delivering a 1,300-Node, 11 Petaflop HPC Cluster for Mission-Critical Research",
    summary:
      "How TIS Labs architected, deployed and commissioned a large-scale high-performance computing environment for an Indian government defence organization.",
    tags: ["HPC", "Slurm", "InfiniBand", "Parallel Storage"],
    accent: "#013163",
    highlights: [
      "1,300 compute nodes orchestrated under a unified Slurm scheduling architecture",
      "11 petaflops of publicly reported peak computing capacity",
      "High-speed low-latency interconnect fabric paired with parallel storage tiers",
      "End-to-end engineering delivery, commissioning and ongoing operational support",
    ],
    body: [
      "Large-scale scientific simulation and defence engineering workloads demand predictable throughput, ultra-low interconnect latency and continuous operational stability across thousands of cores.",
      "TIS Labs collaborated across architecture design, rack integration, interconnect tuning and cluster validation to deliver a resilient 1,300-node HPC environment engineered for sustained petascale workloads.",
      "By combining disciplined Linux lifecycle governance with balanced parallel storage and workload scheduling policies, the cluster supports demanding computational pipelines with clear operational visibility.",
    ],
  },
  {
    id: "petascale-hpc-guide",
    index: "02",
    category: "Guides",
    domain: "HPC & AI Infrastructure",
    date: "December 2026",
    sortOrder: 8,
    readTime: "10 min read",
    title:
      "Architecture Guide: Planning Petascale HPC & GPU Clusters for Enterprise AI",
    summary:
      "A practical engineering blueprint covering compute sizing, InfiniBand fabrics, parallel storage selection, cooling and Slurm job scheduling.",
    tags: ["GPU Clusters", "NVIDIA", "Slurm", "Architecture"],
    accent: "#0284C7",
    highlights: [
      "Matching CPU/GPU node density to training, inference and simulation profiles",
      "Evaluating Ethernet vs InfiniBand topologies for multi-node scaling",
      "Structuring hot NVMe scratch tiers alongside high-capacity Ceph or Lustre pools",
      "Establishing observability baselines before production cutover",
    ],
    body: [
      "Building an HPC or GenAI cluster requires far more than procuring GPU servers. Bottlenecks routinely emerge in interconnect contention, metadata performance on shared storage, and inefficient job scheduling.",
      "This guide walks infrastructure architects through a phased design framework — starting with workload profiling and power/cooling envelopes before finalizing fabric topology, scheduler queues and monitoring stacks.",
    ],
  },
  {
    id: "linux-modernization-article",
    index: "03",
    category: "Articles",
    domain: "Linux & Enterprise Systems",
    date: "November 2026",
    sortOrder: 7,
    readTime: "6 min read",
    title:
      "Zero-Downtime Enterprise Linux Modernization & Lifecycle Governance",
    summary:
      "Strategies for migrating legacy Linux estates cleanly while strengthening patch compliance, security baselines and kernel stability.",
    tags: ["Red Hat", "Linux", "Migration", "Governance"],
    accent: "#31337C",
    highlights: [
      "Standardizing base images across RHEL, Rocky Linux, AlmaLinux and Ubuntu",
      "Rolling upgrade patterns that eliminate prolonged maintenance windows",
      "Automated patch compliance integrated with change approval workflows",
    ],
    body: [
      "Enterprise Linux fleets often grow organically over years, creating drift across kernel versions, package repositories and security configurations.",
      "By introducing repeatable automation, staged canary environments and clear lifecycle milestones, IT teams can modernize critical operating systems without disrupting production workloads.",
    ],
  },
  {
    id: "continuous-vapt-article",
    index: "04",
    category: "Articles",
    domain: "Security & Compliance",
    date: "November 2026",
    sortOrder: 6,
    readTime: "5 min read",
    title:
      "Strengthening Hybrid Infrastructure Resilience Through Continuous VAPT",
    summary:
      "Moving beyond annual checklist audits toward proactive vulnerability assessment, hardening and rapid remediation across cloud and on-prem layers.",
    tags: ["VAPT", "Zero-Trust", "ISO 27001", "SOC 2"],
    accent: "#00527A",
    highlights: [
      "Integrating VAPT cycles into major infrastructure and application releases",
      "Prioritizing remediation by exposure, asset criticality and blast radius",
      "Aligning technical controls cleanly with ISO 27001 and SOC 2 evidence",
    ],
    body: [
      "Annual point-in-time security assessments leave long visibility gaps in dynamic hybrid environments where firewall rules, containers and APIs change every week.",
      "Continuous vulnerability management pairs automated scanning with expert penetration testing and clear engineering remediation SLAs across Linux, network, cloud and database layers.",
    ],
  },
  {
    id: "kubernetes-open-source-guide",
    index: "05",
    category: "Guides",
    domain: "Cloud-Native & Container Platforms",
    date: "October 2026",
    sortOrder: 5,
    readTime: "9 min read",
    title:
      "Field Guide: Production Readiness Checklist for Enterprise Kubernetes",
    summary:
      "Essential architectural guardrails for RBAC, network policies, ingress, persistent storage, backup and multi-cluster observability.",
    tags: ["Kubernetes", "OpenShift", "Helm", "Observability"],
    accent: "#1B1C5E",
    highlights: [
      "Namespace isolation, least-privilege RBAC and secrets management",
      "Automated backups for etcd and stateful application volumes",
      "Unified metrics, logs and alerting via Prometheus, Grafana and ELK Stack",
    ],
    body: [
      "Standing up a Kubernetes cluster takes minutes; operating it safely for mission-critical enterprise workloads requires disciplined platform engineering.",
      "Use this checklist to validate identity, networking, storage resilience, upgrade automation and incident runbooks before onboarding Tier-1 applications.",
    ],
  },
  {
    id: "storage-dr-case-study",
    index: "06",
    category: "Case Studies",
    domain: "Enterprise Storage & Business Continuity",
    date: "October 2026",
    sortOrder: 4,
    readTime: "6 min read",
    title:
      "Modernizing Enterprise Storage & Disaster Recovery With Software-Defined Resilience",
    summary:
      "How consolidating fragmented storage silos improved recoverability, capacity scalability and operational predictability for an enterprise client.",
    tags: ["Ceph", "Veeam", "Disaster Recovery", "Backup"],
    accent: "#00527A",
    highlights: [
      "Unified scalable storage architecture replacing aging standalone arrays",
      "Automated backup verification and documented DR failover procedures",
      "Lower total cost of ownership through open-source software-defined storage",
    ],
    body: [
      "Fragmented storage arrays create unpredictable capacity crunches and slow recovery timelines during unplanned outages.",
      "TIS Labs consolidated critical workloads onto a resilient, monitored storage and backup fabric backed by tested disaster recovery runbooks and immutable retention policies.",
    ],
  },
  {
    id: "automation-iac-guide",
    index: "07",
    category: "Guides",
    domain: "Automation & Observability",
    date: "September 2026",
    sortOrder: 3,
    readTime: "8 min read",
    title:
      "Getting Started With Infrastructure as Code Using Ansible & Terraform",
    summary:
      "A step-by-step adoption guide for replacing manual server provisioning with repeatable, version-controlled infrastructure workflows.",
    tags: ["Ansible", "Terraform", "IaC", "Automation"],
    accent: "#013163",
    highlights: [
      "Separating immutable provisioning (Terraform) from configuration (Ansible)",
      "Structuring reusable roles and environment-specific variables cleanly",
      "Establishing automated drift detection across hybrid infrastructure",
    ],
    body: [
      "Manual ticket-driven provisioning slows engineering teams and introduces silent configuration drift between staging and production.",
      "This guide outlines a low-risk path to automate routine builds, OS hardening and monitoring agent deployment one domain at a time.",
    ],
  },
  {
    id: "hybrid-cloud-case-study",
    index: "08",
    category: "Case Studies",
    domain: "Virtualization & Cloud Infrastructure",
    date: "September 2026",
    sortOrder: 2,
    readTime: "5 min read",
    title:
      "Transitioning Mission-Critical Virtualization to Open, Scalable Infrastructure",
    summary:
      "Designing a phased migration path to optimize licensing costs while retaining enterprise performance, uptime and high availability.",
    tags: ["KVM", "Proxmox", "OpenStack", "Virtualization"],
    accent: "#31337C",
    highlights: [
      "Comprehensive workload dependency mapping prior to migration waves",
      "Zero unplanned downtime during staged cutovers to modernized clusters",
      "Ongoing 24×7 monitoring and L2/L3 infrastructure support handover",
    ],
    body: [
      "Rising commercial virtualization costs are prompting enterprises to evaluate open-source hypervisors and private cloud architectures.",
      "Through disciplined assessment, pilot validation and phased workload transitions, TIS Labs enabled predictable performance without vendor lock-in.",
    ],
  },
  {
    id: "observability-article",
    index: "09",
    category: "Articles",
    domain: "Managed Services, Support & Enablement",
    date: "August 2026",
    sortOrder: 1,
    readTime: "5 min read",
    title:
      "From Reactive Alerts to Proactive Operations: Modern 24×7 NOC Design",
    summary:
      "How correlating infrastructure metrics, logs and SLOs reduces alert fatigue and accelerates incident resolution across enterprise environments.",
    tags: ["24×7 NOC", "Prometheus", "Grafana", "SLA"],
    accent: "#0284C7",
    highlights: [
      "Cutting noisy threshold alerts with service-level objective monitoring",
      "Linking automated runbooks directly to high-priority incident tiers",
      "Closing the feedback loop between operations and capacity planning",
    ],
    body: [
      "When every minor CPU spike triggers an alert, operations teams quickly lose sight of the signals that genuinely threaten uptime.",
      "Modern managed services combine clean telemetry pipelines with disciplined escalation matrices and proactive tuning so critical environments stay reliable around the clock.",
    ],
  },
];

const CATEGORIES: ReadonlyArray<"All" | ResourceCategory> = [
  "All",
  "Articles",
  "Case Studies",
  "Guides",
];

const TAB_PARAM_MAP: Record<string, "All" | ResourceCategory> = {
  all: "All",
  articles: "Articles",
  "case-studies": "Case Studies",
  guides: "Guides",
};

export function ResourcesCenterContent() {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<
    "All" | ResourceCategory
  >("All");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"latest" | "oldest">("latest");
  const [selectedResource, setSelectedResource] =
    useState<ResourceRecord | null>(null);

  // Sync initial category from ?tab= query param (e.g., /resources?tab=case-studies)
  useEffect(() => {
    const param = searchParams.get("tab")?.toLowerCase();
    if (param && TAB_PARAM_MAP[param]) {
      setActiveCategory(TAB_PARAM_MAP[param]);
    }
  }, [searchParams]);

  // Escape key closes reader drawer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedResource(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const counts = useMemo(
    () => ({
      All: RESOURCES_DATA.length,
      Articles: RESOURCES_DATA.filter((r) => r.category === "Articles").length,
      "Case Studies": RESOURCES_DATA.filter(
        (r) => r.category === "Case Studies"
      ).length,
      Guides: RESOURCES_DATA.filter((r) => r.category === "Guides").length,
    }),
    []
  );

  const featured = RESOURCES_DATA.find((r) => r.featured);

  const filteredResources = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = RESOURCES_DATA.filter((item) => {
      const catMatch =
        activeCategory === "All" || item.category === activeCategory;
      const queryMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });

    return [...list].sort((a, b) =>
      sortOrder === "latest"
        ? b.sortOrder - a.sortOrder
        : a.sortOrder - b.sortOrder
    );
  }, [activeCategory, query, sortOrder]);

  const showFeaturedBanner =
    activeCategory === "All" && !query.trim() && featured;

  const gridItems = showFeaturedBanner
    ? filteredResources.filter((r) => r.id !== featured.id)
    : filteredResources;

  return (
    <>
      {/* 1. Resource Centre Hero with Integrated Search */}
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
              "radial-gradient(ellipse 56% 72% at 86% 20%, rgba(0, 212, 255, 0.16) 0%, transparent 65%), radial-gradient(ellipse 46% 58% at 15% 88%, rgba(49, 51, 124, 0.35) 0%, transparent 65%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="text-[13px] font-semibold tracking-[0.04em] text-[#00D4FF]">
                Resource Centre
              </span>
            </div>

            <h1 className="text-[36px] sm:text-[48px] lg:text-[54px] font-medium leading-[1.06] tracking-[-0.035em] text-white">
              Articles, case studies and practical guides.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.6] text-slate-300/95 max-w-2xl">
              Explore engineering perspectives, real-world deployments and
              implementation guides across HPC, AI, cloud, Linux, security and
              managed infrastructure.
            </p>

            {/* Clean Search Input */}
            <div className="mt-8 max-w-xl">
              <div className="flex items-center gap-3 rounded-md border border-white/20 bg-white/[0.06] backdrop-blur-sm px-4 py-3 focus-within:border-[#00D4FF]/70 transition-colors">
                <Search
                  className="h-4 w-4 text-slate-300 shrink-0"
                  strokeWidth={1.75}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles, case studies, guides or topics (e.g., HPC, VAPT, Kubernetes)..."
                  aria-label="Search Resource Centre"
                  className="w-full bg-transparent text-[14px] text-white placeholder:text-slate-400 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category Filter Bar (All / Articles / Case Studies / Guides) */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter resources by category"
            className="flex items-center gap-6 sm:gap-8 overflow-x-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative py-4 text-[14px] font-medium whitespace-nowrap transition-colors cursor-pointer inline-flex items-center gap-2",
                    isActive
                      ? "text-[#0A2540]"
                      : "text-[#64748B] hover:text-[#013163]"
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      "font-mono text-[10.5px] px-1.5 py-0.5 rounded-sm",
                      isActive
                        ? "bg-[#013163] text-white"
                        : "bg-[#F1F5F9] text-[#475569]"
                    )}
                  >
                    {counts[category]}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="resources-centre-tab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 34,
                      }}
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#013163] to-[#0284C7]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 py-2 sm:py-0 text-[12.5px] text-[#475569]">
            <span className="font-mono text-[11px] hidden sm:inline">
              {filteredResources.length}{" "}
              {filteredResources.length === 1 ? "result" : "results"}
            </span>
            <select
              aria-label="Sort resources"
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value as "latest" | "oldest")
              }
              className="rounded-sm border border-[#E2E8F0] bg-[#FAFBFD] px-2.5 py-1.5 text-[12.5px] font-medium text-[#0A2540] focus:outline-none focus:border-[#0284C7] cursor-pointer"
            >
              <option value="latest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3. Main Content Canvas */}
      <section className="bg-[#FAFBFD] min-h-[60vh]">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-12 sm:py-16 space-y-12">
          {/* Featured Spotlight (shown on "All" without active search) */}
          {showFeaturedBanner && (
            <button
              type="button"
              onClick={() => setSelectedResource(featured)}
              className="group w-full text-left grid grid-cols-1 lg:grid-cols-12 rounded-md overflow-hidden border border-[#E2E8F0] bg-[#061527] text-white hover:border-[#0284C7]/60 hover:shadow-[0_24px_54px_-16px_rgba(1,49,99,0.34)] transition-all cursor-pointer"
            >
              <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] bg-[#0284C7] text-white px-2.5 py-1 rounded-sm">
                      Featured · {featured.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-300">
                      {featured.date} · {featured.readTime}
                    </span>
                  </div>

                  <h2 className="text-[26px] sm:text-[32px] lg:text-[36px] font-medium leading-[1.14] tracking-[-0.025em] text-white">
                    {featured.title}
                  </h2>

                  <p className="mt-4 text-[15.5px] leading-[1.65] text-slate-300/95 max-w-2xl">
                    {featured.summary}
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-2 text-[14px] font-medium text-[#00D4FF]">
                  <span>Read Case Study</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>

              <div
                className="lg:col-span-5 p-8 sm:p-10 lg:p-12 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(1,49,99,0.65) 0%, rgba(10,37,64,0.85) 100%)",
                }}
              >
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF]">
                      Cluster Scale
                    </p>
                    <p className="mt-2 text-[40px] font-medium leading-none tracking-[-0.03em] text-white">
                      1,300
                    </p>
                    <p className="mt-1.5 text-[12.5px] text-slate-300">
                      HPC Nodes
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#00D4FF]">
                      Peak Capacity
                    </p>
                    <p className="mt-2 text-[40px] font-medium leading-none tracking-[-0.03em] text-white">
                      11 PF
                    </p>
                    <p className="mt-1.5 text-[12.5px] text-slate-300">
                      Petaflops
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap gap-2">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10.5px] text-slate-200 border border-white/15 bg-white/[0.04] px-2.5 py-1 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          )}

          {/* Responsive 3-Column Filtered Grid */}
          {gridItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <AnimatePresence mode="popLayout">
                {gridItems.map((resource) => (
                  <motion.article
                    key={resource.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedResource(resource)}
                      className="group h-full w-full text-left flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-white p-6 sm:p-7 hover:border-[#0284C7]/55 hover:shadow-[0_16px_38px_-14px_rgba(10,37,64,0.14)] transition-all cursor-pointer relative overflow-hidden"
                    >
                      {/* Subtle category top accent */}
                      <span
                        aria-hidden="true"
                        className="absolute top-0 inset-x-0 h-[3px]"
                        style={{ backgroundColor: resource.accent }}
                      />

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span
                            className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded-sm text-white"
                            style={{ backgroundColor: resource.accent }}
                          >
                            {resource.category}
                          </span>
                          <span className="font-mono text-[11px] text-[#64748B]">
                            {resource.readTime}
                          </span>
                        </div>

                        <p className="font-mono text-[10.5px] text-[#475569] mb-2">
                          {resource.domain}
                        </p>

                        <h3 className="text-[19px] font-medium leading-[1.28] tracking-[-0.015em] text-[#0A2540] group-hover:text-[#013163] transition-colors">
                          {resource.title}
                        </h3>

                        <p className="mt-3 text-[14px] leading-[1.6] text-[#475569]">
                          {resource.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] text-[#64748B]">
                          {resource.date}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#013163] group-hover:text-[#0284C7] transition-colors">
                          <span>Read</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </button>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="rounded-md border border-[#E2E8F0] bg-white p-14 text-center">
              <p className="text-[17px] font-medium text-[#0A2540]">
                No resources match &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-2 text-[14px] text-[#475569]">
                Try clearing your search or switching to another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All");
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#013163] px-5 py-2 text-[13.5px] font-medium text-white hover:bg-[#0284C7] transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Final CTA */}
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
        <div className="relative z-10 mx-auto max-w-3xl px-6 md:px-8 text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D4FF] mb-4">
            Speak With Our Architects
          </p>
          <h2 className="text-[32px] sm:text-[42px] font-medium leading-[1.1] tracking-[-0.03em] text-white">
            Need guidance tailored to your environment?
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-slate-300/90">
            Connect with our engineers to discuss architecture reviews,
            modernization plans or managed infrastructure support.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[14.5px] font-medium text-white ring-1 ring-inset ring-white/15 hover:from-[#0A2540] hover:to-[#013163] transition-all"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.04] px-6 py-3 text-[14.5px] font-medium text-white hover:bg-white/12 transition-colors"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4 opacity-80 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Slide-Over Editorial Reader Drawer */}
      <AnimatePresence>
        {selectedResource && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedResource(null)}
              className="absolute inset-0 bg-[#040D19]/60 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label={selectedResource.title}
              className="relative z-10 h-full w-full max-w-2xl bg-white shadow-2xl overflow-y-auto flex flex-col"
            >
              <div
                aria-hidden="true"
                className="h-[3px] w-full shrink-0"
                style={{ backgroundColor: selectedResource.accent }}
              />
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-4 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <span
                    className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded-sm text-white"
                    style={{ backgroundColor: selectedResource.accent }}
                  >
                    {selectedResource.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B]">
                    {selectedResource.date} · {selectedResource.readTime}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedResource(null)}
                  aria-label="Close resource reader"
                  className="rounded-sm p-1.5 text-[#475569] hover:text-[#0A2540] hover:bg-[#F6F9FC] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-10 flex-1 space-y-7">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#0284C7] mb-3">
                    {selectedResource.domain}
                  </p>
                  <h2 className="text-[26px] sm:text-[32px] font-medium leading-[1.18] tracking-[-0.025em] text-[#0A2540]">
                    {selectedResource.title}
                  </h2>
                  <p className="mt-4 text-[16px] leading-[1.65] text-[#475569]">
                    {selectedResource.summary}
                  </p>
                </div>

                <div className="border-t border-b border-[#E2E8F0] py-6">
                  <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#013163] mb-3">
                    Key Highlights
                  </p>
                  <ol className="divide-y divide-[#E2E8F0]">
                    {selectedResource.highlights.map((h, i) => (
                      <li
                        key={h}
                        className="flex items-baseline gap-4 py-3 text-[14.5px] text-[#0A2540] leading-snug"
                      >
                        <span className="font-mono text-[11px] text-[#0284C7] tabular-nums shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-4 text-[15.5px] leading-[1.7] text-[#334155]">
                  {selectedResource.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {selectedResource.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] text-[#475569] bg-[#F6F9FC] border border-[#E2E8F0] px-2.5 py-1 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E2E8F0] bg-[#FAFBFD] px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[13.5px] text-[#475569]">
                  Want to explore this architecture for your organization?
                </p>
                <Link
                  href="/#contact"
                  onClick={() => setSelectedResource(null)}
                  className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2.5 text-[13.5px] font-medium text-white hover:from-[#0A2540] hover:to-[#013163] transition-all"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
