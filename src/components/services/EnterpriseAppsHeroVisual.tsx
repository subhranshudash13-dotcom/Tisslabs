"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AppWindow,
  Cloud,
  Database,
  Layers,
  Network,
  Server,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Interactive dark glass stack for the Enterprise Applications & Integration hero.
 * Animates the real 4 enterprise layers from Section 4 with glowing data conduits
 * and zero fake telemetry or invented metrics.
 */
export function EnterpriseAppsHeroVisual() {
  const [active, setActive] = useState(0);
  const reduced = Boolean(useReducedMotion());

  const layers = [
    {
      label: "Enterprise Applications",
      detail: "ERP · CRM · Business Applications",
      icon: AppWindow,
      accent: "from-[#0284C7] to-[#00D4FF]",
    },
    {
      label: "Integration Layer",
      detail: "APIs · Middleware · Messaging",
      icon: Workflow,
      accent: "from-[#0EA5E9] to-[#14B8A6]",
    },
    {
      label: "Data & Infrastructure Layer",
      detail: "Databases · Compute · Storage · Networking",
      icon: Database,
      accent: "from-[#0369A1] to-[#38BDF8]",
    },
    {
      label: "Deployment Environment",
      detail: "On-Premises · Private Cloud · Public Cloud",
      icon: Cloud,
      accent: "from-[#0F766E] to-[#2DD4BF]",
    },
  ];

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % layers.length);
    }, 2100);
    return () => window.clearInterval(timer);
  }, [reduced, layers.length]);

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
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0284C7] to-[#00D4FF] text-[#040D19]">
            <Layers className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="font-display text-[14.5px] font-semibold text-white">
            Connected Enterprise Stack
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-1 font-sans text-[11.5px] font-medium text-[#7DD3FC]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] animate-pulse" />
          Integrated
        </span>
      </div>

      {/* 4 Stacked Connected Layers */}
      <div className="relative flex flex-col gap-3">
        {/* Vertical animated backbone */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[27px] top-6 bottom-6 w-[2px] bg-white/10 overflow-hidden"
        >
          {!reduced && (
            <motion.span
              animate={{ y: ["-100%", "220%"] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
              className="block h-1/2 w-full bg-gradient-to-b from-transparent via-[#00D4FF] to-transparent"
            />
          )}
        </span>

        {layers.map((layer, idx) => {
          const Icon = layer.icon;
          const isActive = idx === active;
          return (
            <button
              key={layer.label}
              type="button"
              onMouseEnter={() => setActive(idx)}
              onClick={() => setActive(idx)}
              className={cn(
                "relative flex items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all duration-300 cursor-pointer",
                isActive
                  ? "border-[#00D4FF]/65 bg-gradient-to-r from-[#0B2E52] to-[#0C3B4D] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)] translate-x-1"
                  : "border-white/10 bg-white/[0.04] hover:border-white/25"
              )}
            >
              <span
                className={cn(
                  "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all",
                  isActive
                    ? `bg-gradient-to-br ${layer.accent} text-[#040D19] shadow-[0_0_16px_rgba(0,212,255,0.45)]`
                    : "bg-[#092038] border border-white/15 text-[#7DD3FC]"
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="font-display text-[13.5px] font-semibold text-white leading-tight">
                  {layer.label}
                </p>
                <p className="mt-0.5 font-sans text-[11.5px] text-slate-300/88 truncate">
                  {layer.detail}
                </p>
              </div>

              <span
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full transition-all",
                  isActive
                    ? "bg-[#00D4FF] shadow-[0_0_10px_#00D4FF] scale-110"
                    : "bg-white/20"
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Footer connectivity pill strip */}
      <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-3 gap-2">
        {[
          { label: "APIs", icon: Network },
          { label: "Middleware", icon: Server },
          { label: "Messaging", icon: Workflow },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] py-2 font-sans text-[11.5px] font-medium text-slate-200"
            >
              <Icon className="h-3.5 w-3.5 text-[#00D4FF]" strokeWidth={1.9} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
