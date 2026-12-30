export type ServiceItem = {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon:
    | "shield"
    | "terminal"
    | "cloud"
    | "container"
    | "cpu"
    | "database-backup"
    | "network"
    | "database"
    | "activity"
    | "workflow"
    | "headset";
  tag: string;
  associatedServices: string[];
  ecosystemRole: string;
};

export const SERVICES: ServiceItem[] = [
  {
    id: "security",
    slug: "security",
    title: "Security",
    shortTitle: "Security",
    description:
      "Protect your infrastructure, applications and data through comprehensive security assessments, technical controls and proactive security operations.",
    icon: "shield",
    tag: "VAPT · ZERO TRUST",
    associatedServices: [
      "Vulnerability Assessment & Penetration Testing (VAPT)",
      "Infrastructure Hardening & Compliance Audits",
      "Identity, Access & Zero-Trust Controls",
      "24×7 Proactive Security Operations",
    ],
    ecosystemRole:
      "Wraps every compute, storage, network and cloud layer with continuous risk assessment, hardening and policy enforcement.",
  },
  {
    id: "linux",
    slug: "linux-enterprise-systems",
    title: "Linux & Enterprise Systems",
    shortTitle: "Linux & Systems",
    description:
      "Build reliable, secure and efficient enterprise environments with expert Linux deployment, administration, migration and lifecycle management.",
    icon: "terminal",
    tag: "RHEL · LIFECYCLE",
    associatedServices: [
      "Enterprise Linux Deployment & Administration",
      "OS Migration & Version Upgrades",
      "Patch Management & Lifecycle Governance",
      "Performance Tuning & High Availability",
    ],
    ecosystemRole:
      "Provides the hardened operating system foundation powering enterprise workloads, databases, containers and HPC clusters.",
  },
  {
    id: "virtualization",
    slug: "virtualization-cloud-infrastructure",
    title: "Virtualization & Cloud Infrastructure",
    shortTitle: "Cloud & Virtualization",
    description:
      "Modernize your IT environment with flexible virtualization, private cloud, public cloud and hybrid infrastructure solutions.",
    icon: "cloud",
    tag: "KVM · HYBRID CLOUD",
    associatedServices: [
      "Enterprise Virtualization & Consolidation",
      "Private, Public & Hybrid Cloud Design",
      "Workload Mobility & Cloud Migration",
      "Resource Pooling & Governance",
    ],
    ecosystemRole:
      "Abstracts physical compute and storage into elastic, policy-driven pools spanning on-premises data centers and public clouds.",
  },
  {
    id: "cloud-native",
    slug: "cloud-native-container-platforms",
    title: "Cloud-Native & Container Platforms",
    shortTitle: "Cloud-Native",
    description:
      "Build scalable, portable and resilient applications through modern container platforms and cloud-native infrastructure.",
    icon: "container",
    tag: "K8S · OPENSHIFT",
    associatedServices: [
      "Kubernetes & Enterprise Container Platforms",
      "CI/CD & DevSecOps Pipelines",
      "Microservices Architecture Enablement",
      "Multi-Cluster Operations & Resilience",
    ],
    ecosystemRole:
      "Connects developer workflows with resilient, portable runtime environments across hybrid infrastructure.",
  },
  {
    id: "hpc-ai",
    slug: "hpc-ai-infrastructure",
    title: "HPC & AI Infrastructure",
    shortTitle: "HPC & AI",
    description:
      "Accelerate scientific discovery, artificial intelligence and computational innovation with purpose-built high-performance infrastructure.",
    icon: "cpu",
    tag: "SLURM · GPU · GENAI",
    associatedServices: [
      "Large-Scale HPC Cluster Design & Deployment",
      "AI / GenAI & GPU Orchestration Platforms",
      "High-Speed Interconnects & Parallel Storage",
      "Job Scheduling & Workload Optimization",
    ],
    ecosystemRole:
      "Unites dense compute, GPU fabrics and high-throughput storage to power mission-critical simulation and AI innovation.",
  },
  {
    id: "storage",
    slug: "enterprise-storage-business-continuity",
    title: "Enterprise Storage & Business Continuity",
    shortTitle: "Storage & Resilience",
    description:
      "Protect critical data and maintain operational continuity with scalable storage, backup, disaster recovery and cyber resilience solutions.",
    icon: "database-backup",
    tag: "CEPH · DR · BACKUP",
    associatedServices: [
      "Software-Defined & Enterprise Storage (SAN/NAS/Object)",
      "Automated Backup & Retention Architectures",
      "Disaster Recovery & Failover Orchestration",
      "Cyber Resilience & Immutable Data Protection",
    ],
    ecosystemRole:
      "Safeguards enterprise and research data with high-throughput availability, replication and rapid recovery guarantees.",
  },
  {
    id: "network",
    slug: "network-connectivity-services",
    title: "Network & Connectivity Services",
    shortTitle: "Networking",
    description:
      "Connect your infrastructure through secure, reliable and high-performance enterprise networks designed for modern workloads.",
    icon: "network",
    tag: "FABRIC · LOW-LATENCY",
    associatedServices: [
      "Data Center & Campus Network Architecture",
      "High-Speed Switching & Low-Latency Fabrics",
      "WAN, SD-WAN & Hybrid Cloud Interconnects",
      "Network Segmentation & Perimeter Defense",
    ],
    ecosystemRole:
      "Forms the high-bandwidth, low-latency backbone linking compute nodes, storage arrays, branch offices and cloud regions.",
  },
  {
    id: "database",
    slug: "database-data-platforms",
    title: "Database & Data Platforms",
    shortTitle: "Data Platforms",
    description:
      "Deploy, manage and modernize database environments that deliver the performance, availability and scalability your applications demand.",
    icon: "database",
    tag: "HA · ANALYTICS",
    associatedServices: [
      "Enterprise Relational & Open-Source Databases",
      "High Availability, Clustering & Replication",
      "Database Migration & Modernization",
      "Performance Tuning & Capacity Planning",
    ],
    ecosystemRole:
      "Delivers consistent, high-availability data services supporting transactional enterprise apps and analytics pipelines.",
  },
  {
    id: "automation",
    slug: "automation-observability",
    title: "Automation & Observability",
    shortTitle: "Automation",
    description:
      "Improve operational efficiency through infrastructure automation, intelligent monitoring and greater visibility across your IT environment.",
    icon: "activity",
    tag: "IaC · TELEMETRY",
    associatedServices: [
      "Infrastructure as Code & Configuration Automation",
      "Full-Stack Metrics, Logging & Tracing",
      "Event Correlation & Proactive Alerting",
      "Capacity Analytics & SLA Reporting",
    ],
    ecosystemRole:
      "Provides continuous telemetry and automated remediation across every domain to eliminate manual toil and blind spots.",
  },
  {
    id: "enterprise-apps",
    slug: "enterprise-applications-integration",
    title: "Enterprise Applications & Integration",
    shortTitle: "Enterprise Apps",
    description:
      "Connect enterprise applications, platforms and operational tools to create a more unified and efficient technology environment.",
    icon: "workflow",
    tag: "SAP · API · INTEGRATION",
    associatedServices: [
      "Enterprise Application Hosting & Modernization",
      "API & Middleware Integration Services",
      "SAP S/4 HANA Infrastructure Readiness",
      "Operational Tooling & Workflow Unification",
    ],
    ecosystemRole:
      "Bridges core business systems with underlying infrastructure so enterprise workflows operate as a unified platform.",
  },
  {
    id: "managed-services",
    slug: "managed-services-support-enablement",
    title: "Managed Services, Support & Enablement",
    shortTitle: "Managed Services",
    description:
      "Extend your technology capabilities with dependable infrastructure management, round-the-clock monitoring, expert support and technical training.",
    icon: "headset",
    tag: "24×7 NOC · SLA",
    associatedServices: [
      "24×7 NOC Monitoring & Incident Response",
      "L2/L3 Infrastructure Administration & Support",
      "SLA-Backed Managed Operations",
      "Technical Enablement & Hands-On Training",
    ],
    ecosystemRole:
      "Sustains long-term reliability, uptime and team capability across the entire connected infrastructure lifecycle.",
  },
];

export const TECHNOLOGY_PARTNERS = [
  { id: "hpe", name: "HPE" },
  { id: "dell-emc", name: "Dell EMC" },
  { id: "lenovo", name: "Lenovo" },
  { id: "red-hat", name: "Red Hat" },
] as const;

export const CLIENT_LOGO_SLOTS = Array.from({ length: 12 }, (_, idx) => ({
  id: `client-${String(idx + 1).padStart(2, "0")}`,
  label: `Client Logo ${String(idx + 1).padStart(2, "0")}`,
  index: idx + 1,
}));

export const COMPANY_INFO = {
  legalName: "TIS Labs Private Limited",
  domain: "tislabs.in",
  tagline: "Consult, Create, Commit",
  promise: "Simplify The Complex",
  headquarters:
    "Astra Towers, Rajarhat IT Park, New Town, Kolkata – 700156",
  presence: "PAN India Presence",
  boilerplate:
    "TIS Labs Pvt. Ltd. is a specialized enterprise IT infrastructure company headquartered in Kolkata. Backed by 135+ certified engineers, we deliver Linux, High Performance Computing (HPC), AI/GenAI, Cloud, Cybersecurity, and 24x7 Managed Services — built on our promise to Consult, Create, Commit.",
  socialChannels: ["LinkedIn", "X", "YouTube"],
} as const;

export const CLIENT_LOGOS = [
  { id: "powergrid", name: "POWERGRID", src: "/images/clients/powergrid.png", width: 194, height: 121 },
  { id: "drdo", name: "DRDO", src: "/images/clients/drdo.webp", width: 206, height: 200 },
  { id: "iit-kharagpur", name: "IIT Kharagpur", src: "/images/clients/iit-kharagpur.webp", width: 184, height: 200 },
  { id: "iit-patna", name: "IIT Patna", src: "/images/clients/iit-patna.webp", width: 200, height: 200 },
  { id: "iiser-kolkata", name: "IISER Kolkata", src: "/images/clients/iiser-kolkata.webp", width: 190, height: 200 },
  { id: "ils", name: "Institute of Life Sciences", src: "/images/clients/ils.webp", width: 251, height: 140 },
  { id: "nit-trichy", name: "NIT Trichy", src: "/images/clients/nit-trichy.webp", width: 203, height: 200 },
  { id: "adelaide", name: "University of Adelaide", src: "/images/clients/adelaide.webp", width: 200, height: 200 },
  { id: "sail", name: "SAIL", src: "/images/clients/sail.webp", width: 249, height: 200 },
  { id: "lic", name: "LIC", src: "/images/clients/lic.webp", width: 229, height: 200 },
  { id: "tcs", name: "Tata Consultancy Services", src: "/images/clients/tcs.png", width: 300, height: 147 },
  { id: "deloitte", name: "Deloitte", src: "/images/clients/deloitte.webp", width: 300, height: 122 },
  { id: "siemens", name: "Siemens", src: "/images/clients/siemens.webp", width: 300, height: 200 },
  { id: "capgemini", name: "Capgemini", src: "/images/clients/capgemini.webp", width: 300, height: 200 },
  { id: "samsung", name: "Samsung", src: "/images/clients/samsung.webp", width: 300, height: 158 },
  { id: "yotta", name: "Yotta", src: "/images/clients/yotta.webp", width: 300, height: 188 },
  { id: "crimson-cloud", name: "Crimson Cloud", src: "/images/clients/crimson-cloud.webp", width: 150, height: 150 },
] as const;

export const CREDIBILITY_STATS = [
  { value: "16+", label: "Years of industry experience" },
  { value: "1,300", label: "HPC nodes in a reported deployment" },
  { value: "11 PF", label: "Computing capacity in a reported HPC project" },
  { value: "7+", label: "Major office locations across Asia" },
] as const;

export const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Understand",
    lead: "Every successful technology transformation begins with the right questions.",
    description:
      "We assess your existing infrastructure, understand your business requirements and identify opportunities for improvement.",
  },
  {
    step: "02",
    title: "Architect",
    lead: "The right infrastructure is designed around your ambitions.",
    description:
      "We develop technology architectures that balance performance, scalability, reliability and investment.",
  },
  {
    step: "03",
    title: "Build",
    lead: "Strategy becomes reality through precise engineering.",
    description:
      "Our teams deploy, configure and integrate infrastructure solutions tailored to your operational requirements.",
  },
  {
    step: "04",
    title: "Manage",
    lead: "Your infrastructure should continue to perform as your business evolves.",
    description:
      "We provide ongoing management, monitoring and technical support to maintain reliability and operational continuity.",
  },
  {
    step: "05",
    title: "Optimize",
    lead: "Technology should never stand still.",
    description:
      "We continuously evaluate infrastructure performance and identify opportunities to improve efficiency, capacity and resilience.",
  },
] as const;

export const HOMEPAGE_INDUSTRIES = [
  {
    id: "research",
    title: "Research & Academia",
    description:
      "Computing infrastructure that accelerates discovery and scientific innovation.",
    icon: "flask" as const,
  },
  {
    id: "government",
    title: "Government & Public Sector",
    description:
      "Reliable technology environments supporting critical public infrastructure.",
    icon: "landmark" as const,
  },
  {
    id: "enterprise",
    title: "Enterprise & Technology",
    description:
      "Scalable IT foundations for organizations navigating digital transformation.",
    icon: "building" as const,
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description:
      "Infrastructure that supports intelligent operations, automation and industrial innovation.",
    icon: "factory" as const,
  },
  {
    id: "bfsi",
    title: "Banking & Financial Services",
    description:
      "Secure and dependable infrastructure for data-intensive financial operations.",
    icon: "shield-check" as const,
  },
  {
    id: "healthcare",
    title: "Healthcare & Life Sciences",
    description:
      "Technology foundations that support research, complex workloads and evolving digital healthcare requirements.",
    icon: "heart-pulse" as const,
  },
] as const;

export const RECENT_RESOURCES = [
  {
    id: "res-1",
    category: "HPC & AI Infrastructure",
    date: "December 2026",
    title:
      "Architecting Petascale HPC Clusters for Research & Mission-Critical Workloads",
    href: "#resources",
    accent: "from-[#013163] via-[#00527A] to-[#0284C7]",
    tag: "WHITE PAPER",
  },
  {
    id: "res-2",
    category: "Linux & Enterprise Systems",
    date: "November 2026",
    title:
      "Zero-Downtime Enterprise Linux Modernization & Lifecycle Governance",
    href: "#resources",
    accent: "from-[#1B1C5E] via-[#31337C] to-[#013163]",
    tag: "TECHNICAL INSIGHT",
  },
  {
    id: "res-3",
    category: "Security & Compliance",
    date: "October 2026",
    title:
      "Strengthening Hybrid Infrastructure Resilience Through Continuous VAPT",
    href: "#resources",
    accent: "from-[#00527A] via-[#0A2540] to-[#1B1C5E]",
    tag: "ARTICLE",
  },
] as const;

export const FOOTER_COLUMNS = {
  company: [
    { label: "About TIS Labs", href: "/about" },
    { label: "Why TIS Labs", href: "/about" },
    { label: "Leadership", href: "/about#leadership" },
    { label: "Our Delivery Approach", href: "/#delivery-model" },
    { label: "Our Ecosystem", href: "/ecosystem" },
    { label: "Careers", href: "/careers" },
    { label: "Contact Us", href: "/contact-us" },
  ],
  services: [
    { label: "Security & Compliance", href: "/services#security-compliance" },
    { label: "Linux & Enterprise Systems", href: "/services#linux-enterprise-systems" },
    { label: "Virtualization & Cloud Infrastructure", href: "/services#virtualization-cloud" },
    { label: "Cloud-Native & Container Platforms", href: "/services#cloud-native-containers" },
    { label: "HPC & AI Infrastructure", href: "/services#hpc-ai-infrastructure" },
    { label: "Enterprise Storage & Business Continuity", href: "/services#enterprise-storage" },
    { label: "Network & Connectivity Services", href: "/services#network-connectivity" },
    { label: "Database & Data Platforms", href: "/services#database-data-platforms" },
    { label: "Automation & Observability", href: "/services#automation-observability" },
    { label: "Enterprise Applications & Integration", href: "/services#enterprise-applications" },
    { label: "Managed Services, Support & Enablement", href: "/services#managed-services" },
    { label: "View All Services", href: "/services", emphasize: true },
  ],
  industries: [
    { label: "Government & Public Sector", href: "/industries#government-public-sector" },
    { label: "Banking & Financial Services", href: "/industries#banking-financial-services" },
    { label: "Manufacturing & Industrial", href: "/industries#manufacturing-industrial" },
    { label: "Research & Education", href: "/industries#research-education" },
    { label: "Healthcare & Life Sciences", href: "/industries#healthcare-life-sciences" },
    { label: "Technology, IT & Telecommunications", href: "/industries#technology-it-telecom" },
    { label: "Energy & Utilities", href: "/industries#energy-utilities" },
    { label: "Data Centers & Cloud Providers", href: "/industries#data-centers-cloud-providers" },
    { label: "Aerospace & Defence", href: "/industries#aerospace-defence" },
    { label: "Automotive & Engineering", href: "/industries#automotive-engineering" },
    { label: "View All Industries", href: "/industries", emphasize: true },
  ],
  resources: [
    { label: "Resource Center", href: "/resources" },
    { label: "Case Studies", href: "/resources?tab=case-studies" },
    { label: "Articles & Technical Insights", href: "/resources?tab=articles" },
    { label: "Whitepapers & Guides", href: "/resources?tab=guides" },
    { label: "Webinars", href: "/resources" },
    { label: "FAQs", href: "/customer-support#faqs" },
  ],
  getStarted: [
    { label: "Book an Appointment", href: "/contact-us#contact-form" },
    { label: "General Business Enquiry", href: "/contact-us#contact-form" },
    { label: "Request a Proposal", href: "/contact-us#contact-form" },
    { label: "Request a Technical Assessment", href: "/contact-us#contact-form" },
    { label: "Contact Us", href: "/contact-us" },
  ],
  support: [
    { label: "Customer Support", href: "/customer-support" },
    { label: "Submit a Support Ticket", href: "/customer-support#support-request" },
    { label: "Support Escalation", href: "/customer-support#support-services" },
    { label: "Knowledge Base", href: "/customer-support#faqs" },
    { label: "Customer Login", href: "/customer-support" },
  ],
} as const;
