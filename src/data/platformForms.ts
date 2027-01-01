/**
 * Canonical TIS Labs platform taxonomy shared across all intake forms
 * (Technical Assessment, Request a Proposal, General Business Enquiry, Book an Appointment).
 * Keep aligned with src/data/homepage.ts and src/components/services/ServicesPageContent.tsx.
 */

export const PLATFORM_SERVICE_DOMAINS = [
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

export const PLATFORM_DELIVERY_MODELS = [
  "Consulting & Advisory",
  "Project-Based Implementation",
  "Managed Services",
  "Technical Support & AMC",
  "Migration & Modernization",
  "Staff Augmentation",
  "Training & Enablement",
] as const;

export const PLATFORM_INDUSTRIES = [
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
  "Other Enterprise",
] as const;

export const PLATFORM_OFFICES = [
  "Kolkata (Head Office)",
  "Bengaluru",
  "Mumbai",
  "Delhi",
  "Dubai",
  "Sharjah",
  "Singapore",
] as const;

export const PLATFORM_TECH_STACK_GROUPS = [
  {
    group: "Linux & OS",
    items: ["Red Hat Enterprise Linux", "SUSE", "Ubuntu", "Rocky Linux", "AlmaLinux"],
  },
  {
    group: "Virtualization & Cloud",
    items: ["VMware", "Proxmox", "OpenStack", "KVM", "Microsoft Hyper-V"],
  },
  {
    group: "Containers & Cloud-Native",
    items: ["Kubernetes", "Red Hat OpenShift", "Docker", "Rancher"],
  },
  {
    group: "HPC & AI",
    items: ["NVIDIA", "AMD", "Slurm", "InfiniBand"],
  },
  {
    group: "Storage & Backup",
    items: ["Ceph", "Lustre", "IBM Storage", "NetApp", "Veeam"],
  },
  {
    group: "Network & Security",
    items: ["Cisco", "Juniper", "Fortinet", "SIEM / EDR / VAPT"],
  },
  {
    group: "Data & Automation",
    items: ["PostgreSQL", "Oracle / MySQL", "MongoDB", "Ansible", "Terraform", "Prometheus / Grafana"],
  },
] as const;

export const PLATFORM_COMPLIANCE_FRAMEWORKS = [
  "ISO 27001",
  "SOC 2",
  "Internal Security Audit / Governance",
  "Sector / Regulatory Compliance",
  "Not Applicable",
] as const;

export const PLATFORM_DEPLOYMENT_MODELS = [
  "On-Premises Data Center",
  "Private Cloud",
  "Public Cloud",
  "Hybrid / Multi-Cloud",
  "Colocation / Managed Facility",
] as const;

export const PLATFORM_ECOSYSTEM_PREFERENCES = [
  "Vendor-Neutral Recommendation",
  "Open-Source First",
  "Enterprise Commercial Stack",
  "Hybrid (Open-Source + Enterprise)",
] as const;
