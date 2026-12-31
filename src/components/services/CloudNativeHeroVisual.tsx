"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Boxes, Cloud, Cpu, HardDrive, Layers, Network, Server } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Stripe Data Pipeline-inspired elevated white floating showcase card.
 * Displays animated modular containers arranged in interconnected clusters
 * representing application portability and orchestration.
 * Contains zero invented numbers, metrics, or fake telemetry.
 */
export function CloudNativeHeroVisual() {
  const [tab, setTab] = useState<"clusters" | "orchestration">("clusters");
  const [activePod, setActivePod] = useState(0);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    if (reduced || tab !== "clusters") return;
    const timer = window.setInterval(() => {
      setActivePod((prev) => (prev + 1) % 6);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [reduced, tab]);

  const clusters = [
    {
      name: "Cluster A",
      env: "On-Premises",
      pods: [
        { id: 0, label: "App" },
        { id: 1, label: "API" },
      ],
    },
    {
      name: "Cluster B",
      env: "Private Cloud",
      pods: [
        { id: 2, label: "Service" },
        { id: 3, label: "Worker" },
      ],
    },
    {
      name: "Cluster C",
      env: "Hybrid Cloud",
      pods: [
        { id: 4, label: "Data" },
        { id: 5, label: "Gateway" },
      ],
    },
  ];

  const layers = [
    { label: "Enterprise Applications", sub: "Applications, services and workloads", icon: Layers },
    { label: "Containers", sub: "Portable application environments", icon: Boxes },
    { label: "Kubernetes & Orchestration", sub: "Deployment, scheduling and scaling", icon: Cpu },
    { label: "Compute · Storage · Networking", sub: "Enterprise infrastructure resources", icon: Server },
  ];

  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, y: 20 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_40px_95px_-30px_rgba(1,49,99,0.28)]"
    >
      {/* Top crisp Stripe-style luminous accent hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#6366F1]"
      />

      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] px-5 py-4 bg-[#FAFBFD]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#013163] via-[#0284C7] to-[#4F46E5] text-white shadow-sm">
            <Boxes className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="font-display text-[14.5px] font-bold tracking-[-0.015em] text-[#0A2540]">
            Container Platform
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#EFF8FF] px-3 py-1 font-sans text-[11.5px] font-semibold text-[#0284C7]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] animate-pulse" />
          Kubernetes Orchestration
        </span>
      </div>

      {/* Mode Switcher Bar */}
      <div className="flex items-center justify-between gap-3 px-5 pt-4">
        <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F6F9FC] p-0.5">
          {(
            [
              { id: "clusters", label: "Clusters" },
              { id: "orchestration", label: "Architecture" },
            ] as const
          ).map((item) => {
            const isSelected = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "relative px-3.5 py-1.5 rounded-md font-sans text-[12.5px] font-semibold transition-colors cursor-pointer",
                  isSelected ? "text-white" : "text-[#475569] hover:text-[#0A2540]"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="cloud-native-hero-tab"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-[#0A2540]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <span className="font-sans text-[12px] font-medium text-[#64748B] hidden sm:inline">
          Portable across environments
        </span>
      </div>

      {/* Dynamic Body */}
      <div className="p-5 min-h-[296px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {tab === "clusters" ? (
            <motion.div
              key="clusters"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-4"
            >
              {/* Interconnected Cluster Control Plane Banner */}
              <div className="relative overflow-hidden rounded-xl border border-[#CBD5E1]/70 bg-gradient-to-r from-[#041223] via-[#07213B] to-[#1E1B4B] px-4 py-3 text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Cloud className="h-4 w-4 text-[#00D4FF]" strokeWidth={2} />
                  <span className="font-display text-[13px] font-semibold">
                    Unified Orchestration Plane
                  </span>
                </div>
                <span className="font-sans text-[11.5px] font-medium text-[#A5B4FC]">
                  Scheduling · Scaling
                </span>
              </div>

              {/* Animated SVG Signal Connectors */}
              <div aria-hidden="true" className="relative h-6 -my-3 pointer-events-none">
                <svg
                  viewBox="0 0 420 24"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  {[70, 210, 350].map((x, idx) => (
                    <g key={x}>
                      <line
                        x1={x}
                        y1={0}
                        x2={x}
                        y2={24}
                        stroke="#CBD5E1"
                        strokeWidth="1.25"
                        strokeDasharray="3 3"
                      />
                      {!reduced && (
                        <motion.circle
                          cx={x}
                          r="2.6"
                          fill={idx === 1 ? "#6366F1" : "#0284C7"}
                          initial={{ cy: 2, opacity: 0 }}
                          animate={{ cy: 22, opacity: [0, 1, 0] }}
                          transition={{
                            duration: 2,
                            delay: idx * 0.35,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </g>
                  ))}
                </svg>
              </div>

              {/* 3 Interconnected Modular Clusters */}
              <div className="grid grid-cols-3 gap-3">
                {clusters.map((cluster) => (
                  <div
                    key={cluster.name}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 flex flex-col gap-2.5"
                  >
                    <div>
                      <p className="font-display text-[12.5px] font-bold text-[#0A2540]">
                        {cluster.name}
                      </p>
                      <p className="font-sans text-[11px] text-[#64748B]">
                        {cluster.env}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      {cluster.pods.map((pod) => {
                        const isLit = pod.id === activePod;
                        return (
                          <button
                            key={pod.id}
                            type="button"
                            onMouseEnter={() => setActivePod(pod.id)}
                            onClick={() => setActivePod(pod.id)}
                            className={cn(
                              "w-full rounded-lg border px-2.5 py-2 flex items-center justify-between transition-all duration-300 cursor-pointer",
                              isLit
                                ? "border-[#0284C7]/60 bg-gradient-to-r from-[#EFF8FF] to-[#EEF2FF] shadow-sm"
                                : "border-[#E2E8F0] bg-white hover:border-[#94A3B8]"
                            )}
                          >
                            <span className="font-sans text-[11.5px] font-semibold text-[#0A2540]">
                              {pod.label}
                            </span>
                            <span
                              className={cn(
                                "h-2 w-2 rounded-full transition-colors",
                                isLit
                                  ? "bg-[#0284C7] shadow-[0_0_8px_rgba(2,132,199,0.75)]"
                                  : "bg-[#CBD5E1]"
                              )}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Infrastructure Footer Bar */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#F1F5F9]">
                {[
                  { label: "Compute", icon: Cpu },
                  { label: "Storage", icon: HardDrive },
                  { label: "Networking", icon: Network },
                ].map((res) => {
                  const Icon = res.icon;
                  return (
                    <div
                      key={res.label}
                      className="flex items-center justify-center gap-1.5 rounded-lg bg-[#F6F9FC] py-2 font-sans text-[11.5px] font-medium text-[#334155]"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#0284C7]" strokeWidth={1.9} />
                      <span>{res.label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="orchestration"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="space-y-2.5"
            >
              {layers.map((layer, idx) => {
                const Icon = layer.icon;
                return (
                  <motion.div
                    key={layer.label}
                    initial={reduced ? undefined : { opacity: 0, x: 8 }}
                    animate={reduced ? undefined : { opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.06 }}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-xl border px-4 py-3",
                      idx === 2
                        ? "border-[#0284C7]/45 bg-gradient-to-r from-[#EFF8FF] to-[#EEF2FF]"
                        : "border-[#E2E8F0] bg-[#F8FAFC]"
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                          idx === 2
                            ? "bg-gradient-to-br from-[#013163] to-[#4F46E5] text-white"
                            : "bg-white border border-[#E2E8F0] text-[#0284C7]"
                        )}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.85} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-[13.5px] font-semibold text-[#0A2540] truncate">
                          {layer.label}
                        </p>
                        <p className="font-sans text-[11.5px] text-[#64748B] truncate">
                          {layer.sub}
                        </p>
                      </div>
                    </div>
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#0284C7]/60" />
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
