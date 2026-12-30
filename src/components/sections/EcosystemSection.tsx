"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/homepage";
import { TisLogo } from "@/components/brand/TisLogo";
import { cn } from "@/lib/utils";

/**
 * Coordinates for the 11 technology domains arranged evenly around (50, 50)
 * inside a 100×100 coordinate space. Tuned slightly wider horizontally so
 * pill labels never collide on desktop.
 */
const RADIUS_X = 41.5;
const RADIUS_Y = 39.5;

function getNodePos(index: number, total: number) {
  const angle = -Math.PI / 2 + (2 * Math.PI * index) / total;
  return {
    x: 50 + RADIUS_X * Math.cos(angle),
    y: 50 + RADIUS_Y * Math.sin(angle),
  };
}

export function EcosystemSection() {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[4].id); // Default: HPC & AI Infrastructure
  const selectedIdx = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === selectedId)
  );
  const selected = SERVICES[selectedIdx];

  const handleStep = (delta: number) => {
    const nextIdx = (selectedIdx + delta + SERVICES.length) % SERVICES.length;
    setSelectedId(SERVICES[nextIdx].id);
  };

  return (
    <section
      id="ecosystem"
      className="relative overflow-hidden bg-[#061527] text-white border-b border-white/10"
    >
      {/* Subtle architectural grid & ambient brand lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 62% at 32% 54%, rgba(0, 212, 255, 0.12) 0%, transparent 65%), radial-gradient(ellipse 46% 52% at 82% 28%, rgba(49, 51, 124, 0.28) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
        {/* Section Header — consistent with CredibilitySection eyebrow & typography */}
        <div className="max-w-3xl mb-12 md:mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span
              aria-hidden="true"
              className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
            />
            <span className="text-[13px] font-semibold tracking-[0.04em] text-[#00D4FF]">
              Connected Infrastructure Ecosystem
            </span>
          </div>

          <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
            One infrastructure. Endless possibilities.
          </h2>

          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-slate-300/90 max-w-2xl">
            Bring your computing, cloud, storage, security and enterprise
            environments together through integrated solutions designed to work
            across your organization. From open-source technologies to
            enterprise platforms, TIS Labs connects the systems that power your
            business.
          </p>
        </div>

        {/* Main Interactive Diagram + Inspector Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Desktop Radial Hub-and-Spoke Ecosystem Map */}
          <div className="lg:col-span-7 hidden md:block">
            <div className="relative w-full aspect-[1.12/1] max-w-[680px] mx-auto">
              {/* Architectural Rings, Spokes & Animated Signal Pulse */}
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full pointer-events-none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="tisActiveSpoke"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#0284C7" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#00D4FF" stopOpacity="1" />
                  </linearGradient>
                </defs>

                {/* Outer dashed orbital ring */}
                <ellipse
                  cx="50"
                  cy="50"
                  rx={RADIUS_X}
                  ry={RADIUS_Y}
                  fill="none"
                  stroke="rgba(255,255,255,0.09)"
                  strokeWidth="0.28"
                  strokeDasharray="1.1 1.4"
                />
                {/* Middle precision ring */}
                <ellipse
                  cx="50"
                  cy="50"
                  rx="27.5"
                  ry="26"
                  fill="none"
                  stroke="rgba(0,212,255,0.14)"
                  strokeWidth="0.25"
                />
                {/* Inner hub glow ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="17"
                  fill="none"
                  stroke="rgba(2,132,199,0.22)"
                  strokeWidth="0.25"
                />

                {/* Adjacent subtle neighbor arc links for the active node */}
                {(() => {
                  const prevPos = getNodePos(
                    (selectedIdx - 1 + SERVICES.length) % SERVICES.length,
                    SERVICES.length
                  );
                  const currPos = getNodePos(selectedIdx, SERVICES.length);
                  const nextPos = getNodePos(
                    (selectedIdx + 1) % SERVICES.length,
                    SERVICES.length
                  );
                  return (
                    <g opacity="0.45">
                      <line
                        x1={prevPos.x}
                        y1={prevPos.y}
                        x2={currPos.x}
                        y2={currPos.y}
                        stroke="#00D4FF"
                        strokeWidth="0.22"
                        strokeDasharray="0.8 1.2"
                      />
                      <line
                        x1={currPos.x}
                        y1={currPos.y}
                        x2={nextPos.x}
                        y2={nextPos.y}
                        stroke="#00D4FF"
                        strokeWidth="0.22"
                        strokeDasharray="0.8 1.2"
                      />
                    </g>
                  );
                })()}

                {/* 11 Spoke Lines */}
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
                            ? "url(#tisActiveSpoke)"
                            : "rgba(255,255,255,0.13)"
                        }
                        strokeWidth={isActive ? "0.65" : "0.26"}
                        strokeLinecap="round"
                        style={{ transition: "all 280ms ease" }}
                      />
                      {/* Animated signal pulse traveling along active spoke */}
                      {isActive && (
                        <circle r="0.85" fill="#00D4FF">
                          <animateMotion
                            dur="2.2s"
                            repeatCount="indefinite"
                            path={`M 50 50 L ${pos.x} ${pos.y}`}
                          />
                        </circle>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Central Hub — Official TIS Labs Symbol Mark */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex h-[176px] w-[176px] flex-col items-center justify-center rounded-full border border-[#00D4FF]/45 p-5 text-center shadow-[0_0_64px_-10px_rgba(0,212,255,0.38)]"
                style={{
                  background:
                    "radial-gradient(circle at 30% 25%, #00527A 0%, #013163 58%, #0A2540 100%)",
                }}
              >
                <div className="mb-2 opacity-95">
                  <TisLogo variant="light" layout="symbol" size="md" />
                </div>
                <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#00D4FF]">
                  TIS Labs
                </p>
                <p className="mt-1 text-[12px] font-medium leading-snug text-white/95">
                  Engineering Connected Infrastructure
                </p>
              </div>

              {/* 11 Interactive Technology Domain Nodes */}
              {SERVICES.map((service, idx) => {
                const pos = getNodePos(idx, SERVICES.length);
                const isActive = service.id === selected.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedId(service.id)}
                    aria-pressed={isActive}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 z-20 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 whitespace-nowrap cursor-pointer transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]",
                      isActive
                        ? "bg-gradient-to-r from-[#013163] to-[#0284C7] border-[#00D4FF] text-white shadow-[0_0_26px_-4px_rgba(0,212,255,0.7)] scale-105"
                        : "bg-[#0B223B]/95 border-white/15 text-slate-200/90 hover:border-[#00D4FF]/55 hover:text-white hover:bg-[#0F2D4D]"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[10px] font-semibold tracking-[0.04em]",
                        isActive ? "text-[#00D4FF]" : "text-slate-400"
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[11.5px] font-medium tracking-[-0.005em]">
                      {service.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet Compact Hub + Selector */}
          <div className="md:hidden space-y-4">
            <div
              className="rounded-2xl border border-[#00D4FF]/35 p-5 flex items-center gap-4"
              style={{
                background:
                  "linear-gradient(125deg, #013163 0%, #00527A 65%, #0A2540 100%)",
              }}
            >
              <TisLogo variant="light" layout="symbol" size="md" />
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#00D4FF]">
                  Central Ecosystem Hub
                </p>
                <p className="text-[15px] font-medium text-white leading-snug mt-0.5">
                  TIS Labs — Engineering Connected Infrastructure
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {SERVICES.map((service, idx) => {
                const isActive = service.id === selected.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedId(service.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      isActive
                        ? "bg-[#0284C7] border-[#00D4FF] text-white"
                        : "bg-white/[0.05] border-white/15 text-slate-200 hover:bg-white/10"
                    )}
                  >
                    <span className="font-mono text-[10px] opacity-75">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {service.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial Domain Specification Panel (clean typography, zero decorative icons) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/12 bg-[#081A2E]/90 backdrop-blur-xl overflow-hidden shadow-[0_24px_60px_-16px_rgba(0,0,0,0.45)]">
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
              />

              <div className="p-7 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Top index & technical tag hairline row */}
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                      <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#00D4FF]">
                        {String(selectedIdx + 1).padStart(2, "0")}{" "}
                        <span className="text-slate-500">
                          / {String(SERVICES.length).padStart(2, "0")}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-slate-400">
                        {selected.tag}
                      </span>
                    </div>

                    {/* Pure typographic heading & ecosystem role */}
                    <div className="py-6">
                      <h3 className="text-[26px] sm:text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-white">
                        {selected.title}
                      </h3>
                      <p className="mt-3.5 text-[15px] leading-[1.65] text-slate-300/95">
                        {selected.ecosystemRole}
                      </p>
                    </div>

                    {/* Numbered architectural associated services table */}
                    <div className="border-t border-white/10 pt-5">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400 mb-2">
                        Associated Services
                      </p>
                      <ol className="divide-y divide-white/[0.07]">
                        {selected.associatedServices.map((item, idx) => (
                          <li
                            key={item}
                            className="flex items-baseline gap-4 py-3 text-[14px] leading-snug text-slate-100/90"
                          >
                            <span className="font-mono text-[11px] text-[#00D4FF]/75 tabular-nums shrink-0">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Clean footer action row */}
                    <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <Link
                        href={`#service-${selected.id}`}
                        className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
                      >
                        <span>Explore Our Solutions</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                      </Link>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStep(-1)}
                          aria-label="Previous domain"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] text-slate-300 hover:border-[#00D4FF]/55 hover:text-white transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStep(1)}
                          aria-label="Next domain"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] text-slate-300 hover:border-[#00D4FF]/55 hover:text-white transition-colors cursor-pointer"
                        >
                          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
