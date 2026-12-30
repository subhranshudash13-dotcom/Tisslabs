export interface TechnologyPartnerItem {
  id: string;
  name: string;
  description: string;
  badge?: string;
  logoSrc?: string;
  logoWidth?: number;
  logoHeight?: number;
  logoClass?: string;
}

export const TECHNOLOGY_PARTNERS_LIST: TechnologyPartnerItem[] = [
  {
    id: "dell",
    name: "Dell Technologies",
    description:
      "Enterprise computing, storage, networking and data centre technologies supporting scalable infrastructure and demanding workloads.",
    logoSrc: "/images/partners/dell-emc.svg",
    logoWidth: 196,
    logoHeight: 36,
    logoClass: "h-6 w-auto",
  },
  {
    id: "hpe",
    name: "Hewlett Packard Enterprise",
    description:
      "Enterprise servers, storage, networking and high-performance computing technologies for modern IT environments.",
    logoSrc: "/images/partners/hpe.svg",
    logoWidth: 140,
    logoHeight: 40,
    logoClass: "h-7 w-auto",
  },
  {
    id: "lenovo",
    name: "Lenovo",
    description:
      "Enterprise computing and server infrastructure technologies supporting data centres, research environments and compute-intensive workloads.",
    logoSrc: "/images/partners/lenovo.svg",
    logoWidth: 150,
    logoHeight: 44,
    logoClass: "h-7 w-auto",
  },
  {
    id: "redhat",
    name: "Red Hat",
    description:
      "Enterprise Linux, open-source infrastructure and cloud technologies supporting secure, flexible and scalable IT environments.",
    logoSrc: "/images/partners/redhat.svg",
    logoWidth: 156,
    logoHeight: 44,
    logoClass: "h-8 w-auto",
  },
  {
    id: "datasafeguard",
    name: "DataSafeguard",
    badge: "Platinum Partner",
    description:
      "As a Platinum Partner of DataSafeguard, TIS Labs brings additional capabilities in data protection, privacy and information security.",
  },
];

export interface StackCategory {
  title: string;
  items: string[];
}

export const OPEN_SOURCE_STACK: StackCategory[] = [
  {
    title: "Linux & Enterprise Systems",
    items: ["Rocky Linux", "AlmaLinux", "Ubuntu Server", "Debian", "openSUSE", "CentOS Stream"],
  },
  {
    title: "Virtualisation & Private Cloud",
    items: ["KVM/QEMU", "Proxmox VE", "oVirt", "Xen", "OpenNebula", "OpenStack"],
  },
  {
    title: "Cloud-Native Infrastructure",
    items: ["Kubernetes", "K3s", "RKE2", "containerd", "Rancher"],
  },
  {
    title: "HPC & Parallel Storage",
    items: ["Lustre", "BeeGFS"],
  },
  {
    title: "Infrastructure Automation",
    items: ["Ansible", "OpenTofu"],
  },
  {
    title: "Databases & Data Platforms",
    items: [
      "PostgreSQL",
      "MariaDB",
      "MySQL",
      "MongoDB Community",
      "Apache Kafka",
      "Apache Hadoop",
      "Apache Spark",
    ],
  },
  {
    title: "Networking",
    items: ["HAProxy", "BIND DNS", "FreeRADIUS"],
  },
  {
    title: "Monitoring & Observability",
    items: ["Prometheus", "Grafana", "Zabbix"],
  },
  {
    title: "Backup & Recovery",
    items: ["Bacula", "UrBackup", "Velero"],
  },
];

export const ENTERPRISE_STACK: StackCategory[] = [
  {
    title: "Enterprise Operating Systems",
    items: [
      "Red Hat Enterprise Linux",
      "SUSE Linux Enterprise Server",
      "Ubuntu Pro",
      "Oracle Linux",
      "IBM AIX",
    ],
  },
  {
    title: "Virtualisation & Private Cloud",
    items: ["VMware vSphere", "VMware Cloud Foundation", "Nutanix AHV", "HPE VM Essentials"],
  },
  {
    title: "Cloud Infrastructure",
    items: ["Amazon Web Services", "Microsoft Azure", "Google Cloud"],
  },
  {
    title: "Cloud-Native Platforms",
    items: ["Red Hat OpenShift", "SUSE Rancher Prime", "VMware Tanzu"],
  },
  {
    title: "HPC & Storage",
    items: ["IBM Spectrum Scale"],
  },
  {
    title: "Enterprise Databases",
    items: ["Oracle Database", "Microsoft SQL Server", "SAP HANA"],
  },
  {
    title: "Enterprise Applications",
    items: ["SAP S/4HANA", "SAP Basis"],
  },
  {
    title: "Business Continuity",
    items: ["Veeam", "Commvault", "Veritas NetBackup", "Dell PowerProtect"],
  },
  {
    title: "Enterprise Networking",
    items: ["Cisco", "F5"],
  },
  {
    title: "Infrastructure Management",
    items: ["Red Hat Satellite", "SUSE Manager", "Canonical Landscape"],
  },
];

export interface ClientEntry {
  name: string;
  logo: string;
}

export interface ClientGroup {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  note?: string;
  clients: ClientEntry[];
}

export const CLIENT_GROUPS: ClientGroup[] = [
  {
    id: "gov-psu",
    tabLabel: "Government, PSU & Institutional",
    title: "Government, PSU & Institutional Clients",
    description:
      "We support public sector organisations, government institutions and research bodies with infrastructure that prioritises reliability, security, operational continuity and scalability.",
    clients: [
      { name: "State Bank of India", logo: "/images/clients/sbi.webp" },
      { name: "Indian Bank", logo: "/images/clients/indian-bank.webp" },
      { name: "UCO Bank", logo: "/images/clients/uco-bank.webp" },
      { name: "Life Insurance Corporation of India", logo: "/images/clients/lic.webp" },
      { name: "POWERGRID", logo: "/images/clients/powergrid.png" },
      { name: "Odisha Power Transmission Corporation Limited", logo: "/images/clients/optcl.webp" },
      { name: "Odisha Forest Development Corporation", logo: "/images/clients/ofdc.webp" },
      { name: "Chhattisgarh State Electricity", logo: "/images/clients/cse.webp" },
      { name: "Steel Authority of India Limited", logo: "/images/clients/sail.webp" },
      { name: "Indian Army", logo: "/images/clients/indian-army.svg" },
      { name: "DRDO", logo: "/images/clients/drdo.webp" },
      { name: "CSIR", logo: "/images/clients/csir.png" },
      { name: "Institute of Life Sciences", logo: "/images/clients/ils.webp" },
      { name: "Indian Institute of Chemical Biology", logo: "/images/clients/iicb.webp" },
      { name: "IIT Kharagpur", logo: "/images/clients/iit-kharagpur.webp" },
      { name: "IIT Patna", logo: "/images/clients/iit-patna.webp" },
      { name: "NIT Meghalaya", logo: "/images/clients/nit-meghalaya.webp" },
      { name: "NIT Tiruchirappalli", logo: "/images/clients/nit-trichy.webp" },
      { name: "IISER Kolkata", logo: "/images/clients/iiser-kolkata.webp" },
      { name: "North-Eastern Hill University", logo: "/images/clients/nehu.webp" },
      { name: "Bihar State Archives", logo: "/images/clients/bihar-state-archives.webp" },
      { name: "Insurance Information Bureau", logo: "/images/clients/iib.webp" },
    ],
  },
  {
    id: "bfsi",
    tabLabel: "Banking & Financial Services",
    title: "Banking & Financial Services",
    description:
      "Financial institutions require secure, resilient and highly available infrastructure to support critical operations and protect sensitive information.",
    note: "Our experience includes infrastructure environments where availability, disaster recovery, security and performance are important considerations.",
    clients: [
      { name: "State Bank of India", logo: "/images/clients/sbi.webp" },
      { name: "Indian Bank", logo: "/images/clients/indian-bank.webp" },
      { name: "UCO Bank", logo: "/images/clients/uco-bank.webp" },
      { name: "Yes Bank", logo: "/images/clients/yes-bank.webp" },
      { name: "Bandhan Bank", logo: "/images/clients/bandhan-bank.webp" },
      { name: "HDFC Life", logo: "/images/clients/hdfc-life.webp" },
      { name: "LIC", logo: "/images/clients/lic.webp" },
      { name: "Insurance Information Bureau", logo: "/images/clients/iib.webp" },
    ],
  },
  {
    id: "enterprise",
    tabLabel: "Enterprise & Corporate",
    title: "Enterprise & Corporate Clients",
    description:
      "We work with enterprises across technology, telecommunications, manufacturing, automotive, engineering and professional services.",
    clients: [
      { name: "Capgemini", logo: "/images/clients/capgemini.webp" },
      { name: "Cognizant", logo: "/images/clients/cognizant.svg" },
      { name: "Infosys", logo: "/images/clients/infosys.svg" },
      { name: "Tata Consultancy Services", logo: "/images/clients/tcs.png" },
      { name: "Deloitte", logo: "/images/clients/deloitte.webp" },
      { name: "Siemens", logo: "/images/clients/siemens.webp" },
      { name: "Nokia", logo: "/images/clients/nokia.webp" },
      { name: "Samsung", logo: "/images/clients/samsung.webp" },
      { name: "Vodafone", logo: "/images/clients/vodafone.webp" },
      { name: "Airtel", logo: "/images/clients/airtel.svg" },
      { name: "Tata Teleservices", logo: "/images/clients/tata-teleservices.webp" },
      { name: "Yotta", logo: "/images/clients/yotta.webp" },
      { name: "Mercedes-Benz", logo: "/images/clients/mercedes-benz.svg" },
      { name: "Volkswagen", logo: "/images/clients/volkswagen.webp" },
      { name: "Hyundai", logo: "/images/clients/hyundai.webp" },
      { name: "Voith", logo: "/images/clients/voith.webp" },
      { name: "Yokogawa", logo: "/images/clients/yokogawa.webp" },
      { name: "Xylem", logo: "/images/clients/xylem.webp" },
      { name: "Sterlite", logo: "/images/clients/sterlite.webp" },
      { name: "Times of India", logo: "/images/clients/times-of-india.png" },
      { name: "AMPL", logo: "/images/clients/ampl.webp" },
      { name: "Cyient", logo: "/images/clients/cyient.webp" },
      { name: "Crimson Cloud", logo: "/images/clients/crimson-cloud.webp" },
    ],
  },
  {
    id: "international",
    tabLabel: "International",
    title: "International Clients",
    description:
      "Our international client portfolio reflects our experience working with organisations across different markets, industries and infrastructure requirements.",
    clients: [
      { name: "Bolder", logo: "/images/clients/bolder.webp" },
      { name: "NSSF", logo: "/images/clients/nssf.webp" },
      { name: "SGC Singapore", logo: "/images/clients/sgc-singapore.webp" },
      { name: "Tax Direct", logo: "/images/clients/tax-direct.webp" },
      { name: "Litens", logo: "/images/clients/litens.webp" },
      { name: "AAC", logo: "/images/clients/aac.webp" },
      { name: "PAGASA", logo: "/images/clients/pagasa.png" },
      { name: "TEX", logo: "/images/clients/tex.webp" },
      { name: "University of Adelaide", logo: "/images/clients/adelaide.webp" },
      { name: "SCC", logo: "/images/clients/scc.webp" },
      { name: "Banque des Mascareignes", logo: "/images/clients/banque-des-mascareignes.webp" },
      { name: "MOGAS", logo: "/images/clients/mogas.webp" },
    ],
  },
];
