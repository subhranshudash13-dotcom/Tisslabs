"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/homepage";
import { TisLogo } from "@/components/brand/TisLogo";
import { cn } from "@/lib/utils";

const RADIUS_X = 41.5;
const RADIUS_Y = 39.5;

// Round coordinates cleanly to avoid SSR/client floating-point hydration mismatches
function getNodePos(index: number, total: number) {
  const angle = -Math.PI / 2 + (2 * Math.PI * index) / total;
  return {
    x: Number((50 + RADIUS_X * Math.cos(angle)).toFixed(2)),
    y: Number((50 + RADIUS_Y * Math.sin(angle)).toFixed(2)),
  };
}

/**
 * Compact, single-fold Connected Infrastructure Ecosystem section.
 * Features counter-rotating orbital rings, pulsing central hub, multi-spoke
 * live signal pulses, and a crisp zero-clutter typographic inspector panel.
 */
export function EcosystemSection() {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[4].id); // Default: HPC & AI
  const [paused, setPaused] = useState(false);

  const selectedIdx = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === selectedId)
  );
  const selected = SERVICES[selectedIdx];

  const handleStep = (delta: number) => {
    const nextIdx = (selectedIdx + delta + SERVICES.length) % SERVICES.length;
    setSelectedId(SERVICES[nextIdx].id);
  };

  // Gentle auto-progression through ecosystem domains when user isn't interacting
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setSelectedId((curr) => {
        const idx = SERVICES.findIndex((s) => s.id === curr);
        return SERVICES[(idx + 1) % SERVICES.length].id;
      });
    }, 4200);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      id="ecosystem"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-[#061527] text-white border-b border-white/10 py-10 sm:py-12 lg:min-h-[calc(100svh-4rem)] lg:max-h-[700px] flex items-center"
    >
      {/* Subtle architectural grid & dynamic atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-40"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.65, 0.95, 0.65] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-[28%] -translate-x-1/2 -translate-y-1/2 h-[460px] w-[460px] rounded-full bg-[#00D4FF]/14 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[6%] h-[360px] w-[360px] rounded-full bg-[#31337C]/30 blur-[110px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
        {/* Compact Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 lg:mb-7">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="font-display text-[13px] font-semibold tracking-[0.02em] text-[#00D4FF]">
                Connected Ecosystem
              </span>
            </div>

            <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.03em] text-white">
              One infrastructure. Endless possibilities.
            </h2>
          </div>

          <p className="text-[14.5px] sm:text-[15px] leading-[1.55] text-slate-300 max-w-md md:text-right">
            Open-source flexibility and enterprise platforms unified across
            every layer of your IT environment.
          </p>
        </div>

        {/* Main Interactive Diagram + Clean Inspector Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Desktop Animated Radial Hub-and-Spoke Map */}
          <div className="lg:col-span-7 hidden md:block">
            <div className="relative w-full aspect-[1.2/1] max-w-[540px] lg:max-w-[560px] mx-auto">
              {/* Counter-rotating orbital rings */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-[10%] rounded-full border border-dashed border-[#00D4FF]/18"
              />
              <motion.div
                aria-hidden="true"
                animate={{ rotate: -360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-[24%] rounded-full border border-white/10"
              />

              {/* SVG Rings, Spokes & Multi-Spoke Live Data Pulses */}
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
                    <stop offset="0%" stopColor="#0284C7" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#00D4FF" stopOpacity="1" />
                  </linearGradient>
                </defs>

                <ellipse
                  cx="50"
                  cy="50"
                  rx={RADIUS_X}
                  ry={RADIUS_Y}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="0.26"
                  strokeDasharray="1.1 1.4"
                />

                {/* Highlighted neighbor links around active node */}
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
                    <g opacity="0.55">
                      <line
                        x1={prevPos.x}
                        y1={prevPos.y}
                        x2={currPos.x}
                        y2={currPos.y}
                        stroke="#00D4FF"
                        strokeWidth="0.26"
                        strokeDasharray="0.9 1.2"
                      />
                      <line
                        x1={currPos.x}
                        y1={currPos.y}
                        x2={nextPos.x}
                        y2={nextPos.y}
                        stroke="#00D4FF"
                        strokeWidth="0.26"
                        strokeDasharray="0.9 1.2"
                      />
                    </g>
                  );
                })()}

                {/* 11 Spokes with live ambient + active traveling signals */}
                {SERVICES.map((service, idx) => {
                  const pos = getNodePos(idx, SERVICES.length);
                  const isActive = service.id === selected.id;
                  const showAmbientPulse = !isActive && idx % 3 === 0;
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
                            : "rgba(255,255,255,0.12)"
                        }
                        strokeWidth={isActive ? "0.7" : "0.24"}
                        strokeLinecap="round"
                        style={{ transition: "all 280ms ease" }}
                      />
                      {isActive && (
                        <>
                          <circle r="1.05" fill="#00D4FF">
                            <animateMotion
                              dur="1.7s"
                              repeatCount="indefinite"
                              path={`M 50 50 L ${pos.x} ${pos.y}`}
                            />
                          </circle>
                          <circle r="0.65" fill="#FFFFFF">
                            <animateMotion
                              dur="1.7s"
                              begin="0.85s"
                              repeatCount="indefinite"
                              path={`M ${pos.x} ${pos.y} L 50 50`}
                            />
                          </circle>
                        </>
                      )}
                      {showAmbientPulse && (
                        <circle r="0.48" fill="#0284C7" opacity="0.75">
                          <animateMotion
                            dur={`${3.4 + (idx % 4) * 0.6}s`}
                            repeatCount="indefinite"
                            path={`M 50 50 L ${pos.x} ${pos.y}`}
                          />
                        </circle>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Pulsing Halo Rings behind Central Hub */}
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.42], opacity: [0.42, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[126px] w-[126px] rounded-full border border-[#00D4FF]/60"
              />
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.42], opacity: [0.42, 0] }}
                transition={{
                  duration: 2.8,
                  delay: 1.4,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[126px] w-[126px] rounded-full border border-[#0284C7]/60"
              />

              {/* Central Hub — Clean Official Symbol */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex h-[124px] w-[124px] flex-col items-center justify-center rounded-full border border-[#00D4FF]/55 shadow-[0_0_54px_-8px_rgba(0,212,255,0.5)]"
                style={{
                  background:
                    "radial-gradient(circle at 30% 25%, #00527A 0%, #013163 60%, #0A2540 100%)",
                }}
              >
                <TisLogo variant="light" layout="symbol" size="md" />
              </div>

              {/* 11 Clean Domain Node Pills (no robotic numbers) */}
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
                      "absolute -translate-x-1/2 -translate-y-1/2 z-20 inline-flex items-center rounded-full border px-3 py-1.5 text-[11.5px] font-medium whitespace-nowrap cursor-pointer transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]",
                      isActive
                        ? "bg-gradient-to-r from-[#013163] to-[#0284C7] border-[#00D4FF] text-white shadow-[0_0_24px_-4px_rgba(0,212,255,0.75)] scale-105"
                        : "bg-[#0B223B]/92 border-white/15 text-slate-200/90 hover:border-[#00D4FF]/55 hover:text-white hover:bg-[#0F2D4D]"
                    )}
                  >
                    {service.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet Compact Selector */}
          <div className="md:hidden flex flex-wrap gap-2">
            {SERVICES.map((service) => {
              const isActive = service.id === selected.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedId(service.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    isActive
                      ? "bg-[#0284C7] border-[#00D4FF] text-white"
                      : "bg-white/[0.05] border-white/15 text-slate-200 hover:bg-white/10"
                  )}
                >
                  {service.shortTitle}
                </button>
              );
            })}
          </div>

          {/* Right: Clean, Compact Glassmorphic Inspector Panel */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/12 bg-[#081A2E]/88 backdrop-blur-xl overflow-hidden shadow-[0_24px_60px_-16px_rgba(0,0,0,0.45)]">
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
              />

              <div className="p-6 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="font-display text-[23px] sm:text-[26px] font-bold leading-[1.16] tracking-[-0.02em] text-white">
                      {selected.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.58] text-slate-300">
                      {selected.ecosystemRole}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-white/10 space-y-2.5">
                      {selected.associatedServices.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-[13.5px] text-slate-100/95"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      <Link
                        href="/ecosystem"
                        className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2.5 text-[13.5px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.5)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
                      >
                        <span>Explore Our Ecosystem</span>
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
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-300 hover:border-[#00D4FF]/55 hover:text-white transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStep(1)}
                          aria-label="Next domain"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-300 hover:border-[#00D4FF]/55 hover:text-white transition-colors cursor-pointer"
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
