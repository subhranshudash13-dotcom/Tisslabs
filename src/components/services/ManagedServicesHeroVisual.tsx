"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  BarChart3,
  ClipboardCheck,
  Eye,
  Headphones,
  LifeBuoy,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Interactive dark glass console for the Managed Services hero.
 * Animates the real 6-stage Managed Services Framework and highlights the
 * 6 Operational Priorities with zero fake uptime stats or ticket counters.
 */
export function ManagedServicesHeroVisual() {
  const [active, setActive] = useState(0);
  const reduced = Boolean(useReducedMotion());

  const framework = [
    { label: "Assess & Onboard", sub: "Infrastructure & scope", icon: ClipboardCheck },
    { label: "Define Responsibilities", sub: "SLAs & escalations", icon: ShieldCheck },
    { label: "Monitor & Manage", sub: "Ongoing operations", icon: Activity },
    { label: "Respond & Resolve", sub: "Structured workflows", icon: LifeBuoy },
    { label: "Report & Review", sub: "Operational insights", icon: BarChart3 },
    { label: "Optimize & Improve", sub: "Efficiency & reliability", icon: TrendingUp },
  ];

  const priorities = [
    { label: "Availability", icon: ShieldCheck },
    { label: "Visibility", icon: Eye },
    { label: "Responsiveness", icon: Zap },
    { label: "Efficiency", icon: RefreshCw },
  ];

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % framework.length);
    }, 1900);
    return () => window.clearInterval(timer);
  }, [reduced, framework.length]);

  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, y: 20 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#06182C]/86 backdrop-blur-xl p-5 sm:p-6 shadow-[0_38px_90px_-28px_rgba(0,0,0,0.78)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#14B8A6]"
      />

      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0284C7] to-[#14B8A6] text-[#040D19]">
            <Headphones className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="font-display text-[14.5px] font-semibold text-white">
            Managed Operations Framework
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-sans text-[11.5px] font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          24×7 Support
        </span>
      </div>

      {/* 3×2 Interactive Framework Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {framework.map((stage, idx) => {
          const Icon = stage.icon;
          const isActive = idx === active;
          return (
            <button
              key={stage.label}
              type="button"
              onMouseEnter={() => setActive(idx)}
              onClick={() => setActive(idx)}
              className={cn(
                "relative overflow-hidden rounded-xl border p-3.5 text-left transition-all duration-300 cursor-pointer",
                isActive
                  ? "border-[#00D4FF]/65 bg-gradient-to-br from-[#0B2E52] to-[#0C3B4D] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)]"
                  : "border-white/10 bg-white/[0.04] hover:border-white/25"
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-lg transition-colors",
                    isActive
                      ? "bg-[#00D4FF] text-[#040D19]"
                      : "bg-white/[0.06] text-[#7DD3FC]"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-colors",
                    isActive ? "bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" : "bg-white/20"
                  )}
                />
              </div>
              <p className="font-display text-[12.5px] font-semibold text-white leading-snug">
                {stage.label}
              </p>
              <p className="mt-0.5 font-sans text-[11px] text-slate-300/85">
                {stage.sub}
              </p>
            </button>
          );
        })}
      </div>

      {/* Operational Priorities Strip */}
      <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {priorities.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.label}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] py-2 font-sans text-[11px] font-medium text-slate-200"
            >
              <Icon className="h-3 w-3 text-[#00D4FF] shrink-0" strokeWidth={1.9} />
              <span>{p.label}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
