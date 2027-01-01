"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Interactive dark glass showcase visual for the Database & Data Platforms hero.
 * Illustrates unified transactional, analytical, and AI data layers without
 * inventing fake metrics, query counts, or monospace telemetry.
 */
export function DatabaseHeroVisual() {
  const [active, setActive] = useState(0);
  const reduced = Boolean(useReducedMotion());

  const tiers = [
    {
      title: "Transactional Databases",
      sub: "Relational · NoSQL · Distributed",
      icon: Database,
      accent: "from-[#0284C7] to-[#00D4FF]",
    },
    {
      title: "Analytical Data Platforms",
      sub: "Warehouses · Lakes · Spark & Hadoop",
      icon: Layers,
      accent: "from-[#0F766E] to-[#2DD4BF]",
    },
    {
      title: "AI & Real-Time Engines",
      sub: "In-Memory · Vector · Time-Series",
      icon: Sparkles,
      accent: "from-[#4F46E5] to-[#818CF8]",
    },
  ];

  const pillars = [
    { label: "Availability", icon: ShieldCheck },
    { label: "Performance", icon: Zap },
    { label: "Scalability", icon: Cpu },
    { label: "Recoverability", icon: Activity },
  ];

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % tiers.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [reduced, tiers.length]);

  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, y: 20 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#06182C]/84 backdrop-blur-xl p-5 sm:p-6 shadow-[0_38px_90px_-28px_rgba(0,0,0,0.78)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1]"
      />

      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0284C7] to-[#00D4FF] text-[#040D19]">
            <Database className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="font-display text-[14.5px] font-semibold text-white">
            Enterprise Data Architecture
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-1 font-sans text-[11.5px] font-medium text-[#7DD3FC]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] animate-pulse" />
          Multi-Engine
        </span>
      </div>

      {/* 3 Animated Data Platform Tiers */}
      <div className="space-y-3">
        {tiers.map((tier, idx) => {
          const Icon = tier.icon;
          const isLit = idx === active;
          return (
            <button
              key={tier.title}
              type="button"
              onMouseEnter={() => setActive(idx)}
              onClick={() => setActive(idx)}
              className={cn(
                "relative w-full overflow-hidden rounded-xl border px-4 py-3.5 text-left flex items-center justify-between gap-3 transition-all duration-300 cursor-pointer",
                isLit
                  ? "border-[#00D4FF]/55 bg-[#0A2B4C]/85 shadow-[0_16px_38px_-18px_rgba(0,212,255,0.42)]"
                  : "border-white/10 bg-white/[0.04] hover:border-white/25"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b transition-opacity",
                  tier.accent,
                  isLit ? "opacity-100" : "opacity-30"
                )}
              />
              <div className="flex items-center gap-3.5 pl-2 min-w-0">
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all",
                    isLit
                      ? cn("bg-gradient-to-br text-white shadow-md", tier.accent)
                      : "bg-white/[0.06] text-[#7DD3FC]"
                  )}
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[14.5px] font-semibold text-white truncate">
                    {tier.title}
                  </p>
                  <p className="font-sans text-[12px] text-slate-300 truncate">
                    {tier.sub}
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full transition-colors",
                  isLit
                    ? "bg-[#00D4FF] shadow-[0_0_10px_#00D4FF]"
                    : "bg-white/20"
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Bottom Foundation Strip */}
      <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.label}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-2 font-sans text-[11px] font-medium text-slate-200"
            >
              <Icon className="h-3 w-3 text-[#00D4FF] shrink-0" strokeWidth={2} />
              <span className="truncate">{p.label}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
