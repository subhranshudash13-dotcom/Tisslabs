"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Cpu, HardDrive, Network, Server, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Stripe Billing-inspired interactive modular showcase card for the
 * HPC & AI Infrastructure hero: illuminated GPU compute nodes and
 * interconnected high-speed fabric with zero invented metrics or mono fonts.
 */
export function HpcHeroVisual() {
  const [mode, setMode] = useState<"cluster" | "fabric">("cluster");
  const [litNode, setLitNode] = useState(0);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    if (reduced || mode !== "cluster") return;
    const timer = window.setInterval(() => {
      setLitNode((prev) => (prev + 1) % 6);
    }, 1700);
    return () => window.clearInterval(timer);
  }, [reduced, mode]);

  const nodes = [
    { id: 0, title: "Compute Node", sub: "CPU · GPU" },
    { id: 1, title: "Compute Node", sub: "Accelerated" },
    { id: 2, title: "Compute Node", sub: "Training" },
    { id: 3, title: "Compute Node", sub: "Inference" },
    { id: 4, title: "Compute Node", sub: "Simulation" },
    { id: 5, title: "Compute Node", sub: "Analytics" },
  ];

  const fabricLanes = [
    { label: "Compute", detail: "CPU & GPU resources", icon: Cpu },
    { label: "Networking", detail: "High-bandwidth, low-latency", icon: Network },
    { label: "Storage", detail: "Parallel file systems", icon: HardDrive },
    { label: "Software", detail: "Schedulers & management", icon: Server },
  ];

  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, y: 20 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden rounded-2xl border border-white/18 bg-[#06182C]/82 backdrop-blur-xl text-white shadow-[0_38px_90px_-28px_rgba(0,0,0,0.78)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1]"
      />

      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 px-5 py-4 bg-white/[0.03]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0284C7] to-[#00D4FF] text-[#040D19] shadow-[0_8px_18px_-6px_rgba(0,212,255,0.55)]">
            <Cpu className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="font-display text-[14.5px] font-semibold tracking-[-0.015em] text-white">
            HPC &amp; AI Cluster
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-1 font-sans text-[11.5px] font-medium text-[#7DD3FC]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] animate-pulse" />
          Accelerated Compute
        </span>
      </div>

      {/* Interactive Toggle */}
      <div className="flex items-center justify-between gap-3 px-5 pt-4">
        <div className="inline-flex rounded-lg border border-white/12 bg-white/[0.04] p-0.5">
          {(
            [
              { id: "cluster", label: "GPU Nodes" },
              { id: "fabric", label: "Architecture" },
            ] as const
          ).map((item) => {
            const isSelected = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={cn(
                  "relative px-3.5 py-1.5 rounded-md font-sans text-[12.5px] font-semibold transition-colors cursor-pointer",
                  isSelected ? "text-[#040D19]" : "text-slate-300 hover:text-white"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hpc-hero-toggle"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-gradient-to-r from-[#67E8F9] to-[#00D4FF]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <span className="font-sans text-[12px] text-slate-400 hidden sm:inline">
          High-speed interconnect
        </span>
      </div>

      {/* Body */}
      <div className="p-5 min-h-[290px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {mode === "cluster" ? (
            <motion.div
              key="cluster"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="flex flex-col gap-3.5"
            >
              {/* 3x2 Illuminated Compute Node Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {nodes.map((node) => {
                  const isActive = node.id === litNode;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => setLitNode(node.id)}
                      onClick={() => setLitNode(node.id)}
                      className={cn(
                        "relative overflow-hidden rounded-xl border p-3.5 text-left transition-all duration-300 cursor-pointer",
                        isActive
                          ? "border-[#00D4FF]/65 bg-gradient-to-br from-[#0B2E52] to-[#16214D] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)]"
                          : "border-white/10 bg-white/[0.04] hover:border-white/25"
                      )}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <Sparkles
                          className={cn(
                            "h-3.5 w-3.5 transition-colors",
                            isActive ? "text-[#00D4FF]" : "text-slate-400"
                          )}
                          strokeWidth={1.9}
                        />
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full transition-colors",
                            isActive
                              ? "bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]"
                              : "bg-white/20"
                          )}
                        />
                      </div>
                      <p className="font-display text-[12.5px] font-semibold text-white leading-tight">
                        {node.title}
                      </p>
                      <p className="mt-0.5 font-sans text-[11px] text-slate-300/85">
                        {node.sub}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Animated High-Speed Fabric Pulse Strip */}
              <div className="relative overflow-hidden rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Network className="h-4 w-4 text-[#00D4FF]" strokeWidth={1.9} />
                  <span className="font-sans text-[12.5px] font-medium text-slate-100">
                    Low-Latency Interconnect &amp; Parallel Storage
                  </span>
                </div>
                {!reduced && (
                  <div className="hidden sm:flex items-center gap-1">
                    {[0, 1, 2, 3].map((bar) => (
                      <motion.span
                        key={bar}
                        animate={{ opacity: [0.3, 1, 0.3], scaleY: [0.6, 1, 0.6] }}
                        transition={{
                          duration: 1.5,
                          delay: bar * 0.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="h-3.5 w-1 rounded-full bg-gradient-to-t from-[#0284C7] to-[#00D4FF]"
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="fabric"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="space-y-2.5"
            >
              {fabricLanes.map((lane, idx) => {
                const Icon = lane.icon;
                return (
                  <motion.div
                    key={lane.label}
                    initial={reduced ? undefined : { opacity: 0, x: 8 }}
                    animate={reduced ? undefined : { opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.06 }}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-xl border px-4 py-3",
                      idx === 0
                        ? "border-[#00D4FF]/45 bg-[#0A2B4C]/80"
                        : "border-white/10 bg-white/[0.04]"
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0284C7]/25 text-[#7DD3FC]">
                        <Icon className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-[13.5px] font-semibold text-white truncate">
                          {lane.label}
                        </p>
                        <p className="font-sans text-[12px] text-slate-300 truncate">
                          {lane.detail}
                        </p>
                      </div>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-[#00D4FF]/70 shrink-0" />
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
