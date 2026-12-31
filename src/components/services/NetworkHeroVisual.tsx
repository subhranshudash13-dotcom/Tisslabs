"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cloud, Cpu, HardDrive, Network, Server, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Interactive dark hero visualization featuring interconnected network nodes,
 * switches, and illuminated SVG data pathways pulsing seamlessly.
 * Contains zero invented metrics, bandwidth numbers, or mono fonts.
 */
export function NetworkHeroVisual() {
  const [activeNode, setActiveNode] = useState(0);
  const reduced = Boolean(useReducedMotion());

  const nodes = [
    { id: 0, label: "Data Center Fabric", sub: "Core Routing & Switching", icon: Network, x: 50, y: 24 },
    { id: 1, label: "Compute Nodes", sub: "HPC & AI Clusters", icon: Cpu, x: 18, y: 54 },
    { id: 2, label: "Security Edge", sub: "Segmentation & Control", icon: ShieldCheck, x: 82, y: 54 },
    { id: 3, label: "Storage Fabric", sub: "SAN · Parallel Access", icon: HardDrive, x: 24, y: 84 },
    { id: 4, label: "Hybrid Cloud", sub: "On-Prem & Cloud Links", icon: Cloud, x: 76, y: 84 },
  ];

  const links = [
    { from: [50, 24], to: [18, 54], delay: 0 },
    { from: [50, 24], to: [82, 54], delay: 0.45 },
    { from: [18, 54], to: [24, 84], delay: 0.9 },
    { from: [82, 54], to: [76, 84], delay: 1.35 },
    { from: [18, 54], to: [76, 84], delay: 1.8 },
    { from: [24, 84], to: [76, 84], delay: 2.2 },
    { from: [50, 24], to: [24, 84], delay: 0.6 },
    { from: [50, 24], to: [76, 84], delay: 1.1 },
  ];

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActiveNode((prev) => (prev + 1) % nodes.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reduced, nodes.length]);

  const active = nodes[activeNode];

  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, y: 18 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#06182C]/82 backdrop-blur-xl shadow-[0_38px_90px_-28px_rgba(0,0,0,0.8)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-[#4F46E5]"
      />

      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 bg-white/[0.03]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0284C7] to-[#00D4FF] text-[#040D19]">
            <Server className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="font-display text-[14.5px] font-semibold text-white">
            Interconnected Fabric
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-1 font-sans text-[11.5px] font-medium text-[#7DD3FC]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] animate-pulse" />
          Live Pathways
        </span>
      </div>

      {/* Interactive SVG Topology Stage */}
      <div className="relative h-[300px] sm:h-[320px] w-full p-4">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {links.map((link, idx) => (
            <g key={idx}>
              <line
                x1={link.from[0]}
                y1={link.from[1]}
                x2={link.to[0]}
                y2={link.to[1]}
                stroke="rgba(125,211,252,0.22)"
                strokeWidth="0.35"
              />
              {!reduced && (
                <motion.circle
                  r="0.85"
                  fill="#00D4FF"
                  initial={{ cx: link.from[0], cy: link.from[1], opacity: 0 }}
                  animate={{
                    cx: [link.from[0], link.to[0]],
                    cy: [link.from[1], link.to[1]],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2.8,
                    delay: link.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}
            </g>
          ))}
        </svg>

        {nodes.map((node) => {
          const Icon = node.icon;
          const isSelected = node.id === activeNode;
          return (
            <button
              key={node.id}
              type="button"
              onMouseEnter={() => setActiveNode(node.id)}
              onClick={() => setActiveNode(node.id)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none"
            >
              <span
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300",
                  isSelected
                    ? "border-[#00D4FF] bg-gradient-to-br from-[#0284C7] to-[#00D4FF] text-[#040D19] scale-110 shadow-[0_0_24px_rgba(0,212,255,0.55)]"
                    : "border-white/20 bg-[#0A223A]/90 text-[#7DD3FC] hover:border-[#00D4FF]/60"
                )}
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
              </span>
              <span className="rounded-md bg-[#041223]/90 px-2 py-0.5 font-sans text-[10.5px] font-medium text-slate-200 whitespace-nowrap border border-white/10">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Node Footer */}
      <div className="border-t border-white/10 px-5 py-3.5 bg-white/[0.025] flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-[13.5px] font-semibold text-white">
            {active.label}
          </p>
          <p className="font-sans text-[12px] text-slate-300">{active.sub}</p>
        </div>
        <span className="font-sans text-[12px] font-medium text-[#7DD3FC]">
          Node {active.id + 1} of {nodes.length}
        </span>
      </div>
    </motion.div>
  );
}
