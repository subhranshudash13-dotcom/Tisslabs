import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  HardDrive,
  Headset,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import { SERVICES } from "@/data/homepage";

/** Subtle expand button in top-right corner of every bento card */
function ExpandBadge({ light = false }: { light?: boolean }) {
  return (
    <span
      className={
        light
          ? "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white group-hover:bg-white group-hover:text-[#0A2540] transition-colors"
          : "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F6F9FC] border border-[#E2E8F0] text-[#475569] group-hover:bg-[#0284C7] group-hover:border-[#0284C7] group-hover:text-white transition-colors"
      }
      aria-hidden="true"
    >
      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
    </span>
  );
}

/**
 * Brand-aligned bento grid for ALL 11 TIS Labs services (§3, §4, §5, §6):
 * - 16px card radius (`rounded-2xl`), 1px solid #E2E8F0, hover lift + slate shadow
 * - Strictly core brand gradient meshes (Deep Navy, Ocean Teal, Midnight Indigo,
 *   Slate Violet, Action Blue, subtle Electric Cyan)
 * - Emerald (#059669) and Amber (#D97706) reserved strictly for semantic status badges
 */
export function ServicesSection() {
  const byId = Object.fromEntries(SERVICES.map((s) => [s.id, s]));

  return (
    <section
      id="services"
      className="bg-white border-b border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-14 md:py-24">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-12 md:mb-14">
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#0284C7]">
            Services
          </p>
          <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#013163]">
            Everything you need to build, secure, scale and manage modern
            infrastructure.
          </h2>
          <p className="text-[18px] leading-[1.6] text-[#475569]">
            From high-performance computing and cloud platforms to enterprise
            applications, cybersecurity and managed services, we bring together
            the expertise required to support every layer of your IT
            environment.
          </p>
        </div>

        {/* Asymmetric Bento Grid (16px card radius) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. HPC & AI Infrastructure — WIDE (2 cols) */}
          <Link
            href="#ecosystem"
            id="service-hpc-ai"
            className="group lg:col-span-2 relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(10,37,64,0.08)] hover:border-[#0284C7]/40 transition-all scroll-mt-24"
          >
            <div className="p-7 pb-4 flex items-start justify-between gap-4">
              <div className="max-w-md">
                <h3 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A2540]">
                  {byId["hpc-ai"].title}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-[#475569]">
                  {byId["hpc-ai"].description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0284C7]">
                  Learn More
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </span>
              </div>
              <ExpandBadge />
            </div>

            {/* Brand Gradient Canvas + Floating Mini UI */}
            <div
              className="relative mx-4 mb-4 rounded-xl overflow-hidden pt-7 px-5 sm:px-7 pb-0 min-h-[220px]"
              style={{
                background:
                  "linear-gradient(125deg, #013163 0%, #00527A 45%, #1B1C5E 85%, #0284C7 100%)",
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <div className="sm:col-span-5 rounded-t-xl bg-white p-4 shadow-[0_12px_30px_-10px_rgba(10,37,64,0.28)] border border-white/60">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#475569]">
                    <span className="flex items-center gap-1.5 text-[#013163] font-semibold">
                      <Cpu
                        className="h-3.5 w-3.5 text-[#0284C7]"
                        strokeWidth={1.75}
                      />
                      SLURM CLUSTER
                    </span>
                    <span className="text-[#059669] font-semibold">LIVE</span>
                  </div>
                  <p className="mt-3 text-[28px] font-bold tracking-[-0.03em] text-[#0A2540] leading-none">
                    1,300
                  </p>
                  <p className="text-[12px] text-[#475569] mt-1">
                    Active compute nodes
                  </p>
                  <div className="mt-3 h-2 w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                    <div
                      className="h-full w-[88%] rounded-full"
                      style={{
                        background:
                          "linear-gradient(90deg, #013163, #0284C7, #00D4FF)",
                      }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] font-mono text-[#475569]">
                    11 PF peak capacity
                  </p>
                </div>

                <div className="sm:col-span-7 rounded-t-xl bg-white p-4 shadow-[0_12px_30px_-10px_rgba(10,37,64,0.28)] border border-white/60">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] font-semibold text-[#0A2540]">
                      GPU &amp; Job Throughput
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#0284C7]/10 text-[#0284C7] font-semibold">
                      AI / GenAI
                    </span>
                  </div>
                  <div className="flex items-end gap-1.5 h-[84px]">
                    {[38, 52, 46, 68, 60, 79, 72, 90, 84, 96, 88, 94].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-sm"
                          style={{
                            height: `${h}%`,
                            background:
                              i >= 9
                                ? "linear-gradient(180deg, #00D4FF, #0284C7)"
                                : "linear-gradient(180deg, #0284C7, #1B1C5E)",
                          }}
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Link>

          {/* 2. Security — TALL (1 col) */}
          <Link
            href="#ecosystem"
            id="service-security"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(10,37,64,0.08)] hover:border-[#0284C7]/40 transition-all scroll-mt-24"
          >
            <div className="p-7 pb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A2540]">
                  {byId["security"].title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#475569]">
                  {byId["security"].description}
                </p>
                <span className="mt-3.5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#31337C]">
                  Learn More
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </span>
              </div>
              <ExpandBadge />
            </div>

            <div
              className="relative mx-4 mb-4 rounded-xl p-5 pt-6 min-h-[220px] flex items-end"
              style={{
                background:
                  "linear-gradient(145deg, #1B1C5E 0%, #31337C 52%, #00527A 100%)",
              }}
            >
              <div className="w-full rounded-xl bg-white p-4 shadow-[0_12px_30px_-10px_rgba(10,37,64,0.28)] space-y-2.5">
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#0A2540]">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-[#059669]"
                      strokeWidth={1.75}
                    />
                    Security Posture
                  </span>
                  <span className="font-mono text-[#059669]">VAPT</span>
                </div>
                {[
                  { label: "Zero-Trust Controls", status: "Protected", color: "text-[#059669] bg-[#059669]/10" },
                  { label: "Perimeter Hardening", status: "Verified", color: "text-[#0284C7] bg-[#0284C7]/10" },
                  { label: "Active Threat Alerts", status: "0 Critical", color: "text-[#D97706] bg-[#D97706]/10" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded-lg bg-[#F6F9FC] px-2.5 py-2 text-[11.5px]"
                  >
                    <span className="text-[#334155] font-medium">
                      {row.label}
                    </span>
                    <span
                      className={`font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full ${row.color}`}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Link>

          {/* 3. Linux & Enterprise Systems */}
          <Link
            href="#ecosystem"
            id="service-linux"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(10,37,64,0.08)] hover:border-[#0284C7]/40 transition-all scroll-mt-24"
          >
            <div className="p-6 pb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A2540]">
                  {byId["linux"].title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                  {byId["linux"].description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#00527A]">
                  Learn More <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>
              <ExpandBadge />
            </div>
            <div
              className="mx-4 mb-4 rounded-xl p-4 pt-5"
              style={{
                background:
                  "linear-gradient(135deg, #013163 0%, #00527A 65%, #0284C7 100%)",
              }}
            >
              <div className="rounded-lg bg-[#0A2540] p-3.5 font-mono text-[11px] text-slate-200 shadow-lg space-y-1">
                <div className="flex items-center gap-1.5 text-[#00D4FF] mb-1.5">
                  <Terminal className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>rhel-fleet-sync</span>
                </div>
                <p className="text-slate-400">$ systemctl status cluster.target</p>
                <p className="text-emerald-400">● active (running) — 99.99% uptime</p>
                <p className="text-slate-300">patch compliance: 100% verified</p>
              </div>
            </div>
          </Link>

          {/* 4. Virtualization & Cloud Infrastructure */}
          <Link
            href="#ecosystem"
            id="service-virtualization"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(10,37,64,0.08)] hover:border-[#0284C7]/40 transition-all scroll-mt-24"
          >
            <div className="p-6 pb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A2540]">
                  {byId["virtualization"].title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                  {byId["virtualization"].description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#0284C7]">
                  Learn More <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>
              <ExpandBadge />
            </div>
            <div
              className="mx-4 mb-4 rounded-xl p-4 pt-5"
              style={{
                background:
                  "linear-gradient(135deg, #31337C 0%, #013163 52%, #0284C7 100%)",
              }}
            >
              <div className="rounded-lg bg-white p-3.5 shadow-lg space-y-2">
                <div className="flex justify-between text-[11.5px] font-semibold text-[#0A2540]">
                  <span className="flex items-center gap-1.5">
                    <Server
                      className="h-3.5 w-3.5 text-[#0284C7]"
                      strokeWidth={1.75}
                    />
                    Hybrid Cloud Pool
                  </span>
                  <span className="font-mono text-[#0284C7]">KVM</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    { k: "Private", v: "62%" },
                    { k: "Public", v: "26%" },
                    { k: "Edge", v: "12%" },
                  ].map((m) => (
                    <div
                      key={m.k}
                      className="rounded-lg bg-[#F6F9FC] py-2 border border-[#E2E8F0]"
                    >
                      <p className="text-[13px] font-bold text-[#013163]">
                        {m.v}
                      </p>
                      <p className="text-[10px] text-[#475569]">{m.k}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Link>

          {/* 5. Cloud-Native & Container Platforms */}
          <Link
            href="#ecosystem"
            id="service-cloud-native"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(10,37,64,0.08)] hover:border-[#0284C7]/40 transition-all scroll-mt-24"
          >
            <div className="p-6 pb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A2540]">
                  {byId["cloud-native"].title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                  {byId["cloud-native"].description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#31337C]">
                  Learn More <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>
              <ExpandBadge />
            </div>
            <div
              className="mx-4 mb-4 rounded-xl p-4 pt-5"
              style={{
                background:
                  "linear-gradient(135deg, #1B1C5E 0%, #31337C 55%, #00527A 100%)",
              }}
            >
              <div className="rounded-lg bg-white p-3.5 shadow-lg space-y-2">
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#0A2540]">
                  <span className="flex items-center gap-1.5">
                    <Layers
                      className="h-3.5 w-3.5 text-[#31337C]"
                      strokeWidth={1.75}
                    />
                    Kubernetes Clusters
                  </span>
                  <span className="text-[#059669] font-mono text-[10px] font-semibold">
                    Healthy
                  </span>
                </div>
                <div className="flex gap-1.5">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-4 flex-1 rounded-sm"
                      style={{
                        backgroundColor:
                          i % 5 === 0 ? "#00D4FF" : i % 3 === 0 ? "#31337C" : "#059669",
                        opacity: 0.85,
                      }}
                    />
                  ))}
                </div>
                <p className="text-[11px] font-mono text-[#475569]">
                  prod-in · dr-west · edge-01 synced
                </p>
              </div>
            </div>
          </Link>

          {/* 6. Enterprise Storage & Business Continuity — WIDE (2 cols) */}
          <Link
            href="#ecosystem"
            id="service-storage"
            className="group lg:col-span-2 relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(10,37,64,0.08)] hover:border-[#0284C7]/40 transition-all scroll-mt-24"
          >
            <div className="p-7 pb-4 flex items-start justify-between gap-4">
              <div className="max-w-lg">
                <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A2540]">
                  {byId["storage"].title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#475569]">
                  {byId["storage"].description}
                </p>
                <span className="mt-3.5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#00527A]">
                  Learn More
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </span>
              </div>
              <ExpandBadge />
            </div>
            <div
              className="mx-4 mb-4 rounded-xl px-5 sm:px-7 pt-6 pb-0 overflow-hidden"
              style={{
                background:
                  "linear-gradient(125deg, #00527A 0%, #013163 45%, #1B1C5E 78%, #0284C7 100%)",
              }}
            >
              <div className="rounded-t-xl bg-white shadow-[0_12px_30px_-10px_rgba(10,37,64,0.28)] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E2E8F0] bg-[#F6F9FC] text-[11px] font-mono text-[#475569]">
                  <span className="flex items-center gap-1.5 font-semibold text-[#0A2540]">
                    <HardDrive
                      className="h-3.5 w-3.5 text-[#00527A]"
                      strokeWidth={1.75}
                    />
                    Storage &amp; Disaster Recovery Fabric
                  </span>
                  <span className="text-[#059669] font-semibold">RPO &lt; 60s</span>
                </div>
                <div className="divide-y divide-[#E2E8F0] text-[12px]">
                  {[
                    { pool: "Ceph Object Pool", cap: "2.4 PB", state: "Replicated", badge: "bg-[#059669]/10 text-[#059669]" },
                    { pool: "Immutable Backup Vault", cap: "840 TB", state: "Air-Gapped", badge: "bg-[#0284C7]/10 text-[#0284C7]" },
                    { pool: "DR Failover Site", cap: "Active-Standby", state: "Verified", badge: "bg-[#31337C]/10 text-[#31337C]" },
                  ].map((r) => (
                    <div
                      key={r.pool}
                      className="flex items-center justify-between px-4 py-2.5"
                    >
                      <span className="font-medium text-[#0A2540]">
                        {r.pool}
                      </span>
                      <span className="hidden sm:inline font-mono text-[11px] text-[#475569]">
                        {r.cap}
                      </span>
                      <span
                        className={`font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full ${r.badge}`}
                      >
                        {r.state}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Link>

          {/* 7. Network & Connectivity Services */}
          <Link
            href="#ecosystem"
            id="service-network"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(10,37,64,0.08)] hover:border-[#0284C7]/40 transition-all scroll-mt-24"
          >
            <div className="p-6 pb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A2540]">
                  {byId["network"].title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                  {byId["network"].description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#0284C7]">
                  Learn More <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>
              <ExpandBadge />
            </div>
            <div
              className="mx-4 mb-4 rounded-xl p-4 pt-5"
              style={{
                background:
                  "linear-gradient(135deg, #00527A 0%, #0284C7 70%, #00D4FF 100%)",
              }}
            >
              <div className="rounded-lg bg-white p-3.5 shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Network
                    className="h-4 w-4 text-[#0284C7]"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="text-[12px] font-semibold text-[#0A2540]">
                      Low-Latency Fabric
                    </p>
                    <p className="text-[11px] font-mono text-[#475569]">
                      SD-WAN · 400GbE ready
                    </p>
                  </div>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-[#059669]" />
              </div>
            </div>
          </Link>

          {/* 8. Database & Data Platforms */}
          <Link
            href="#ecosystem"
            id="service-database"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(10,37,64,0.08)] hover:border-[#0284C7]/40 transition-all scroll-mt-24"
          >
            <div className="p-6 pb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A2540]">
                  {byId["database"].title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                  {byId["database"].description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#1B1C5E]">
                  Learn More <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>
              <ExpandBadge />
            </div>
            <div
              className="mx-4 mb-4 rounded-xl p-4"
              style={{
                background:
                  "linear-gradient(135deg, #0A2540 0%, #1B1C5E 60%, #31337C 100%)",
              }}
            >
              <div className="rounded-lg bg-white p-3.5 shadow-lg flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12px] font-semibold text-[#0A2540]">
                  <Database
                    className="h-4 w-4 text-[#1B1C5E]"
                    strokeWidth={1.75}
                  />
                  HA Database Mesh
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#059669] bg-[#059669]/10 px-2 py-0.5 rounded-full">
                  SYNC
                </span>
              </div>
            </div>
          </Link>

          {/* 9. Automation & Observability */}
          <Link
            href="#ecosystem"
            id="service-automation"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(10,37,64,0.08)] hover:border-[#0284C7]/40 transition-all scroll-mt-24"
          >
            <div className="p-6 pb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A2540]">
                  {byId["automation"].title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                  {byId["automation"].description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#00527A]">
                  Learn More <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>
              <ExpandBadge />
            </div>
            <div
              className="mx-4 mb-4 rounded-xl p-4"
              style={{
                background:
                  "linear-gradient(135deg, #00527A 0%, #013163 60%, #0284C7 100%)",
              }}
            >
              <div className="rounded-lg bg-white p-3.5 shadow-lg flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12px] font-semibold text-[#0A2540]">
                  <Activity
                    className="h-4 w-4 text-[#0284C7]"
                    strokeWidth={1.75}
                  />
                  IaC &amp; Full-Stack Telemetry
                </span>
                <CheckCircle2
                  className="h-4 w-4 text-[#059669]"
                  strokeWidth={1.75}
                />
              </div>
            </div>
          </Link>

          {/* 10. Enterprise Applications & Integration */}
          <Link
            href="#ecosystem"
            id="service-enterprise-apps"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(10,37,64,0.08)] hover:border-[#0284C7]/40 transition-all scroll-mt-24"
          >
            <div className="p-6 pb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A2540]">
                  {byId["enterprise-apps"].title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                  {byId["enterprise-apps"].description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#013163]">
                  Learn More <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>
              <ExpandBadge />
            </div>
            <div
              className="mx-4 mb-4 rounded-xl p-4"
              style={{
                background:
                  "linear-gradient(135deg, #013163 0%, #31337C 60%, #1B1C5E 100%)",
              }}
            >
              <div className="rounded-lg bg-white p-3.5 shadow-lg flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12px] font-semibold text-[#0A2540]">
                  <Workflow
                    className="h-4 w-4 text-[#31337C]"
                    strokeWidth={1.75}
                  />
                  SAP S/4 HANA &amp; APIs
                </span>
                <Lock
                  className="h-3.5 w-3.5 text-[#0284C7]"
                  strokeWidth={1.75}
                />
              </div>
            </div>
          </Link>

          {/* 11. Managed Services, Support & Enablement — WIDE (2 cols) */}
          <Link
            href="#contact"
            id="service-managed-services"
            className="group lg:col-span-2 relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#013163] bg-[#0A2540] text-white hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(1,49,99,0.4)] transition-all scroll-mt-24"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 88% 85%, rgba(0,212,255,0.2) 0%, transparent 65%), linear-gradient(125deg, #013163 0%, #00527A 55%, #1B1C5E 100%)",
              }}
            />
            <div className="relative p-7 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-lg">
                <span className="inline-flex items-center gap-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#00D4FF] mb-2">
                  <Headset className="h-3.5 w-3.5" strokeWidth={1.75} />
                  24×7 Managed NOC · SLA-Backed
                </span>
                <h3 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.01em] text-white">
                  {byId["managed-services"].title}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-slate-200/90">
                  {byId["managed-services"].description}
                </p>
              </div>
              <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
                <ExpandBadge light />
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-5 py-2.5 text-[14px] font-medium text-white group-hover:bg-white group-hover:text-[#0A2540] transition-colors">
                  Explore All Services
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
