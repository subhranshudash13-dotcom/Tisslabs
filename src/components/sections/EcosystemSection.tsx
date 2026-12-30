"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/homepage";
import { ServiceIcon } from "@/components/ui/domain-icon";
import { cn } from "@/lib/utils";

/** Fixed node coordinates around center (50, 50) inside a 100x100 SVG viewBox */
const NODE_RADIUS_X = 41;
const NODE_RADIUS_Y = 39;

function getNodePos(index: number, total: number) {
  // Start from top (-90 deg) and distribute clockwise
  const angle = (-Math.PI / 2) + (2 * Math.PI * index) / total;
  return {
    x: 50 + NODE_RADIUS_X * Math.cos(angle),
    y: 50 + NODE_RADIUS_Y * Math.sin(angle),
  };
}

export function EcosystemSection() {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[4].id); // Default highlight: HPC & AI Infrastructure
  const selected =
    SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];

  return (
    <section
      id="ecosystem"
      className="bg-[#0A2540] text-white py-14 md:py-24 relative overflow-hidden"
    >
      {/* Subtle dark grid & ambient cyan glow */}
      <div className="absolute inset-0 tis-grid-overlay opacity-75 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full bg-[#00D4FF]/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="max-w-3xl space-y-4 mb-14">
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#00D4FF]">
            Connected Infrastructure Ecosystem
          </p>
          <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
            One infrastructure. Endless possibilities.
          </h2>
          <p className="text-[17px] leading-[1.6] text-slate-300">
            Bring your computing, cloud, storage, security and enterprise
            environments together through integrated solutions designed to work
            across your organization. From open-source technologies to
            enterprise platforms, TIS Labs connects the systems that power your
            business.
          </p>
        </div>

        {/* Interactive Hub-and-Spoke Diagram + Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Desktop Interactive SVG Radial Diagram */}
          <div className="lg:col-span-7 hidden md:block">
            <div className="relative w-full aspect-[1.08/1] max-w-[640px] mx-auto">
              {/* Connection Lines & Rings */}
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full pointer-events-none"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="0.3"
                  strokeDasharray="1.2 1.2"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="24"
                  fill="none"
                  stroke="rgba(0,212,255,0.16)"
                  strokeWidth="0.3"
                />
                {SERVICES.map((service, idx) => {
                  const pos = getNodePos(idx, SERVICES.length);
                  const isActive = service.id === selected.id;
                  return (
                    <g key={service.id}>
                      <line
                        x1="50"
                        y1="50"
                        x2={pos.x}
                        y2={pos.y}
                        stroke={
                          isActive
                            ? "#00D4FF"
                            : "rgba(255, 255, 255, 0.16)"
                        }
                        strokeWidth={isActive ? "0.7" : "0.3"}
                        strokeLinecap="round"
                        style={{ transition: "all 250ms ease" }}
                      />
                      {isActive && (
                        <circle
                          cx={(50 + pos.x) / 2}
                          cy={(50 + pos.y) / 2}
                          r="0.9"
                          fill="#00D4FF"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Central Hub */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[184px] h-[184px] rounded-full flex flex-col items-center justify-center text-center p-5 border border-[#00D4FF]/55 shadow-[0_0_55px_-8px_rgba(0,212,255,0.4)]"
                style={{
                  background:
                    "radial-gradient(circle at 30% 25%, #00527A 0%, #013163 55%, #1B1C5E 100%)",
                }}
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#00D4FF]">
                  TIS Labs
                </span>
                <p className="mt-1.5 text-[14px] font-semibold leading-snug text-white">
                  Engineering Connected Infrastructure
                </p>
              </div>

              {/* 11 Interactive Domain Nodes */}
              {SERVICES.map((service, idx) => {
                const pos = getNodePos(idx, SERVICES.length);
                const isActive = service.id === selected.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedId(service.id)}
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                    }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-2 rounded-full border px-3 py-1.5 text-left transition-all cursor-pointer whitespace-nowrap",
                      isActive
                        ? "bg-[#0284C7] border-[#00D4FF] text-white shadow-[0_0_24px_-4px_rgba(0,212,255,0.75)] scale-105"
                        : "bg-[#013163]/95 border-white/18 text-slate-200 hover:border-[#00D4FF]/55 hover:text-white"
                    )}
                  >
                    <ServiceIcon
                      name={service.icon}
                      className={cn(
                        "h-3.5 w-3.5 shrink-0",
                        isActive ? "text-white" : "text-[#00D4FF]"
                      )}
                    />
                    <span className="text-[11px] font-medium">
                      {service.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile/Tablet Domain Selector Pills */}
          <div className="md:hidden space-y-4">
            <div className="rounded-2xl border border-[#00D4FF]/40 bg-[#013163]/80 p-4 text-center">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#00D4FF]">
                Central Hub
              </span>
              <p className="text-sm font-semibold text-white mt-0.5">
                TIS Labs — Engineering Connected Infrastructure
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((service) => {
                const isActive = service.id === selected.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedId(service.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      isActive
                        ? "bg-[#0284C7] border-[#00D4FF] text-white"
                        : "bg-white/6 border-white/15 text-slate-200 hover:bg-white/12"
                    )}
                  >
                    <ServiceIcon name={service.icon} className="h-3.5 w-3.5" />
                    {service.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Domain Detail Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-7 md:p-8"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0284C7] text-white shadow-lg">
                    <ServiceIcon name={selected.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#00D4FF]">
                      {selected.tag}
                    </p>
                    <h3 className="text-[20px] font-semibold text-white leading-tight">
                      {selected.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-200/90">
                  {selected.ecosystemRole}
                </p>

                <div className="mt-6 pt-5 border-t border-white/12">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-slate-300 mb-3">
                    Associated Services
                  </p>
                  <ul className="space-y-2.5">
                    {selected.associatedServices.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-slate-100"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`#service-${selected.id}`}
                    className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2.5 text-sm font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
                  >
                    <span>Explore Our Solutions</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
