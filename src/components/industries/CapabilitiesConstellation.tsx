"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Boxes,
  Cloud,
  Cpu,
  Database,
  HardDrive,
  Headphones,
  Layers,
  Network,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CapabilityItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

const CAPABILITIES: readonly CapabilityItem[] = [
  {
    title: "High-Performance Computing & AI Infrastructure",
    href: "/services#hpc-ai",
    icon: Cpu,
  },
  {
    title: "Linux & Enterprise Systems",
    href: "/services#linux-enterprise",
    icon: Terminal,
  },
  {
    title: "Private, Hybrid & Multi-Cloud Infrastructure",
    href: "/services#virtualization-cloud",
    icon: Cloud,
  },
  {
    title: "Virtualization & Container Platforms",
    href: "/services#cloud-native",
    icon: Boxes,
  },
  {
    title: "Enterprise Storage & Data Management",
    href: "/services#storage-continuity",
    icon: HardDrive,
  },
  {
    title: "Networking & Connectivity",
    href: "/services#network-connectivity",
    icon: Network,
  },
  {
    title: "Cybersecurity & Compliance",
    href: "/services#security-compliance",
    icon: ShieldCheck,
  },
  {
    title: "Database & Data Platforms",
    href: "/services#database-platforms",
    icon: Database,
  },
  {
    title: "Automation & Observability",
    href: "/services#automation-observability",
    icon: Activity,
  },
  {
    title: "Enterprise Applications & Integration",
    href: "/services#enterprise-applications",
    icon: Layers,
  },
  {
    title: "Managed Infrastructure & Technical Support",
    href: "/services#managed-services",
    icon: Headphones,
  },
] as const;

const PULSE_INTERVAL_MS = 2400;

/**
 * Animated SVG orbital fiber trails sweeping gracefully across the dark
 * capabilities canvas with glowing travelling signal pulses.
 */
function OrbitalSignalBackdrop({ reduced }: { reduced: boolean }) {
  const paths = [
    { d: "M-80,140 C260,40 620,260 1120,120 S1460,40 1600,110", duration: 9.5, delay: 0 },
    { d: "M-80,340 C300,420 580,180 960,300 S1380,460 1600,320", duration: 11.5, delay: 1.8 },
    { d: "M-80,520 C240,420 680,620 1100,460 S1420,380 1600,490", duration: 10.5, delay: 3.1 },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Ambient shifting radial light blooms */}
      <motion.div
        animate={
          reduced
            ? undefined
            : { x: [0, 38, -24, 0], y: [0, -24, 18, 0], scale: [1, 1.12, 0.96, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-28 right-[12%] h-[420px] w-[520px] rounded-full bg-[#0284C7]/22 blur-[110px]"
      />
      <motion.div
        animate={
          reduced
            ? undefined
            : { x: [0, -32, 20, 0], y: [0, 26, -16, 0], scale: [1, 0.94, 1.08, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-32 left-[8%] h-[380px] w-[480px] rounded-full bg-[#31337C]/35 blur-[110px]"
      />

      {/* Luminous flowing fiber curves */}
      <svg
        viewBox="0 0 1440 620"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="cap-fiber-base" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0" />
            <stop offset="35%" stopColor="#0284C7" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#00D4FF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#31337C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cap-fiber-pulse" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#67E8F9" stopOpacity="1" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {paths.map((p, i) => (
          <g key={i}>
            <path
              d={p.d}
              fill="none"
              stroke="url(#cap-fiber-base)"
              strokeWidth="1.25"
            />
            {!reduced && (
              <motion.path
                d={p.d}
                fill="none"
                stroke="url(#cap-fiber-pulse)"
                strokeWidth="2.2"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="0.14 0.86"
                initial={{ strokeDashoffset: 1.14 }}
                animate={{ strokeDashoffset: -0.14 }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            )}
          </g>
        ))}
      </svg>

      {/* Subtle architectural dot matrix fade */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(125,211,252,0.75) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage:
            "radial-gradient(ellipse 75% 75% at 50% 50%, black 35%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 75% at 50% 50%, black 35%, transparent 92%)",
        }}
      />
    </div>
  );
}

export function CapabilitiesConstellation() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50, visible: false });
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  // Traveling highlight cycling smoothly across all 11 capability tiles
  useEffect(() => {
    if (hoveredIdx !== null || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CAPABILITIES.length);
    }, PULSE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [hoveredIdx, prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  const currentFocus = hoveredIdx ?? activeIdx;

  return (
    <section className="relative overflow-hidden bg-[#040D19] text-white border-b border-white/10 py-14 sm:py-16 lg:py-[72px]">
      <OrbitalSignalBackdrop reduced={prefersReducedMotion} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="font-sans text-[13px] font-semibold tracking-[0.01em] text-[#00D4FF]">
                Technology Capabilities Across Industries
              </span>
            </div>
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.09] tracking-[-0.03em] text-white text-balance">
              One integrated portfolio backing every sector.
            </h2>
            <p className="mt-3.5 font-sans text-[15.5px] sm:text-[16.5px] leading-[1.6] text-slate-300">
              Our industry solutions are supported by a broad portfolio of
              enterprise technologies and services.
            </p>
          </div>

          <Link
            href="/services"
            className="group shrink-0 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 font-sans text-[14px] font-semibold text-[#040D19] shadow-[0_12px_30px_-14px_rgba(0,212,255,0.45)] hover:bg-[#E0F2FE] transition-all"
          >
            <span>View All Services</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </Link>
        </motion.div>

        {/* Cursor-spotlight 4×3 constellation grid (11 capabilities + 1 CTA tile = zero gaps) */}
        <div
          ref={gridRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            setHoveredIdx(null);
            setPointer((p) => ({ ...p, visible: false }));
          }}
          className="relative"
        >
          {/* Soft cursor-tracking cyan beam across the grid */}
          {pointer.visible && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 z-0 rounded-3xl transition-opacity duration-300"
              style={{
                background: `radial-gradient(340px circle at ${pointer.x + 16}px ${pointer.y + 16}px, rgba(0, 212, 255, 0.14), transparent 70%)`,
              }}
            />
          )}

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              const isActive = idx === currentFocus;
              return (
                <motion.div
                  key={cap.title}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 18 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={cap.href}
                    onMouseEnter={() => {
                      setHoveredIdx(idx);
                      setActiveIdx(idx);
                    }}
                    onFocus={() => {
                      setHoveredIdx(idx);
                      setActiveIdx(idx);
                    }}
                    className={cn(
                      "group relative flex h-full min-h-[126px] flex-col justify-between overflow-hidden rounded-2xl border p-5 backdrop-blur-md transition-all duration-300",
                      isActive
                        ? "border-[#00D4FF]/55 bg-[#07213B]/80 shadow-[0_18px_44px_-20px_rgba(0,212,255,0.42)] -translate-y-0.5"
                        : "border-white/10 bg-white/[0.035] hover:border-[#00D4FF]/40 hover:bg-white/[0.06]"
                    )}
                  >
                    {/* Traveling shared cyan beam gliding smoothly onto the active tile */}
                    {isActive && (
                      <motion.span
                        layoutId="capabilities-active-beam"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 32,
                        }}
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#67E8F9]"
                      />
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-300",
                          isActive
                            ? "border-[#00D4FF]/40 bg-gradient-to-br from-[#0284C7] to-[#00D4FF] text-[#040D19] shadow-[0_8px_20px_-6px_rgba(0,212,255,0.6)]"
                            : "border-white/12 bg-white/[0.06] text-[#7DD3FC]"
                        )}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <ArrowRight
                        className={cn(
                          "h-4 w-4 transition-all duration-300",
                          isActive
                            ? "translate-x-0 opacity-100 text-[#00D4FF]"
                            : "-translate-x-1 opacity-0 text-slate-400 group-hover:translate-x-0 group-hover:opacity-100"
                        )}
                        strokeWidth={1.9}
                      />
                    </div>

                    <p
                      className={cn(
                        "mt-4 font-display text-[15px] font-semibold leading-[1.35] tracking-[-0.015em] transition-colors",
                        isActive ? "text-white" : "text-slate-100/90"
                      )}
                    >
                      {cap.title}
                    </p>
                  </Link>
                </motion.div>
              );
            })}

            {/* 12th symmetric tile completing the 4×3 constellation */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: CAPABILITIES.length * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href="/services"
                className="group relative flex h-full min-h-[126px] flex-col justify-between overflow-hidden rounded-2xl border border-[#00D4FF]/35 bg-gradient-to-br from-[#013163] via-[#0264A0] to-[#0284C7] p-5 text-white shadow-[0_18px_42px_-18px_rgba(2,132,199,0.6)] hover:shadow-[0_22px_50px_-16px_rgba(0,212,255,0.52)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#00D4FF]/28 blur-2xl group-hover:bg-[#00D4FF]/40 transition-colors"
                />
                <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-white/12 backdrop-blur-sm">
                  <ArrowRight
                    className="h-4 w-4 text-white transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </span>
                <div className="relative z-10 mt-4">
                  <p className="font-display text-[16px] font-bold leading-snug text-white">
                    View All Services
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
