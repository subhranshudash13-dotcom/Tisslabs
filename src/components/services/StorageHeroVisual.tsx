"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Database, HardDrive, RefreshCw, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Stripe Issuing-inspired popping layered card stack for the
 * Enterprise Storage & Business Continuity hero.
 * Features interconnected storage arrays, distributed data nodes,
 * and subtle animated data replication pulses — zero fake metrics.
 */
export function StorageHeroVisual() {
  const [focused, setFocused] = useState<number>(1);
  const reduced = Boolean(useReducedMotion());

  const cards = [
    {
      id: 0,
      label: "Primary Array",
      title: "Enterprise Storage",
      sub: "SAN · NAS · Block & File",
      icon: HardDrive,
      gradient:
        "linear-gradient(135deg, #0284C7 0%, #0EA5E9 52%, #00D4FF 100%)",
      textTone: "text-[#041223]",
      subTone: "text-[#042138]/80",
      iconBg: "bg-[#041223]/12 text-[#041223]",
      restRotate: -6,
      restX: -18,
      restY: 8,
    },
    {
      id: 1,
      label: "High-Throughput",
      title: "Distributed Data Nodes",
      sub: "Parallel File Systems · SDS",
      icon: Database,
      gradient:
        "linear-gradient(135deg, #041223 0%, #013163 54%, #1B1C5E 100%)",
      textTone: "text-white",
      subTone: "text-slate-300",
      iconBg: "bg-[#00D4FF]/18 text-[#67E8F9]",
      restRotate: 0,
      restX: 0,
      restY: 0,
    },
    {
      id: 2,
      label: "Resilience",
      title: "Replication & Recovery",
      sub: "Backup · DR · Business Continuity",
      icon: ShieldCheck,
      gradient:
        "linear-gradient(135deg, #0F766E 0%, #0891B2 52%, #4F46E5 100%)",
      textTone: "text-white",
      subTone: "text-cyan-100/90",
      iconBg: "bg-white/18 text-white",
      restRotate: 6,
      restX: 18,
      restY: -6,
    },
  ];

  return (
    <div className="relative w-full max-w-[500px] lg:max-w-none mx-auto py-8 sm:py-10 select-none">
      {/* Ambient full-color Stripe Issuing glow */}
      <motion.div
        aria-hidden="true"
        animate={
          reduced
            ? undefined
            : { scale: [1, 1.1, 1], opacity: [0.42, 0.68, 0.42] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[330px] w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.28)_0%,rgba(79,70,229,0.20)_48%,transparent_72%)] blur-2xl"
      />

      {/* Popping 3-Card Deck */}
      <div className="relative flex flex-col gap-3.5 sm:gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          const isFocused = focused === idx;
          return (
            <motion.button
              key={card.id}
              type="button"
              onMouseEnter={() => setFocused(idx)}
              onClick={() => setFocused(idx)}
              initial={
                reduced
                  ? undefined
                  : { opacity: 0, y: 42, scale: 0.9, rotate: card.restRotate }
              }
              animate={
                reduced
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      scale: isFocused ? 1.04 : 0.97,
                      rotate: isFocused ? 0 : card.restRotate * 0.45,
                      x: isFocused ? 0 : card.restX * 0.45,
                      y: isFocused ? -4 : card.restY * 0.35,
                    }
              }
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 22,
                delay: idx * 0.08,
              }}
              style={{ backgroundImage: card.gradient }}
              className={cn(
                "relative w-full sm:w-[88%] text-left overflow-hidden rounded-2xl border p-5 sm:p-6 transition-shadow duration-300 cursor-pointer",
                idx % 2 === 1 ? "sm:mx-auto z-20" : idx === 0 ? "sm:mr-auto z-10" : "sm:ml-auto z-10",
                isFocused
                  ? "z-30 border-white/45 shadow-[0_32px_70px_-20px_rgba(0,212,255,0.42)]"
                  : "border-white/20 shadow-[0_22px_50px_-22px_rgba(4,13,25,0.65)]"
              )}
            >
              {/* Glossy angled light sheen */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/18 blur-2xl"
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl backdrop-blur-sm",
                      card.iconBg
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className={cn("font-sans text-[11.5px] font-semibold", card.subTone)}>
                      {card.label}
                    </p>
                    <h3 className={cn("font-display text-[17.5px] sm:text-[19px] font-bold tracking-[-0.02em] truncate", card.textTone)}>
                      {card.title}
                    </h3>
                    <p className={cn("font-sans text-[12px] mt-0.5 truncate", card.subTone)}>
                      {card.sub}
                    </p>
                  </div>
                </div>

                {/* Animated replication indicator on active card */}
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                    card.id === 0
                      ? "border-[#041223]/15 bg-[#041223]/8 text-[#041223]"
                      : "border-white/20 bg-white/10 text-white"
                  )}
                >
                  <motion.span
                    animate={
                      reduced || !isFocused
                        ? undefined
                        : { rotate: 360 }
                    }
                    transition={{ duration: 4.8, repeat: Infinity, ease: "linear" }}
                  >
                    <RefreshCw className="h-3.5 w-3.5" strokeWidth={2} />
                  </motion.span>
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Subtle animated data replication status bar */}
      <div className="mt-5 flex items-center justify-center gap-3 font-sans text-[12px] font-medium text-slate-300">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#00D4FF] animate-pulse" />
        <span>Continuous Data Replication</span>
        <div className="relative h-[2px] w-20 overflow-hidden rounded-full bg-white/15">
          {!reduced && (
            <motion.span
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="block h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent"
            />
          )}
        </div>
      </div>
    </div>
  );
}
