"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { ClientGroup } from "@/data/ecosystem";
import { TisLogo } from "@/components/brand/TisLogo";
import { cn } from "@/lib/utils";

interface TreeNodePos {
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  row: number;
}

/**
 * Computes balanced, non-overlapping canopy tree coordinates for any client count.
 * Bottom row acts as root branches fanning upward into tiered floating logo canopies.
 */
function buildTreeLayout(count: number): TreeNodePos[] {
  let rowCounts: number[];
  if (count <= 8) {
    rowCounts = [4, count - 4];
  } else if (count <= 12) {
    rowCounts = [4, 4, count - 8];
  } else if (count <= 22) {
    const r0 = 8;
    const r1 = 8;
    rowCounts = [r0, r1, count - r0 - r1];
  } else {
    const r0 = 8;
    const r1 = 8;
    rowCounts = [r0, r1, count - r0 - r1];
  }

  const rows = rowCounts.filter((c) => c > 0);
  const totalRows = rows.length;
  const positions: TreeNodePos[] = [];

  // Root sits at x=50, y=13; client canopy rows fan cleanly across y=37..86
  const minY = totalRows === 2 ? 43 : 37;
  const maxY = totalRows === 2 ? 78 : 86;

  rows.forEach((n, rIdx) => {
    const y =
      totalRows === 1
        ? 58
        : minY + ((maxY - minY) * rIdx) / (totalRows - 1);

    // Subtle organic arch so each row reads like a branching tree canopy
    const sidePad = n >= 7 ? 7 : n >= 5 ? 11 : 17;
    const span = 100 - sidePad * 2;
    const rowShift = rIdx % 2 === 1 && n < 7 ? 0 : 0;

    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0.5 : i / (n - 1);
      const x = Number((sidePad + t * span + rowShift).toFixed(2));
      // Gentle parabolic arch (outer leaves dip slightly lower like real branches)
      const arch = Math.abs(t - 0.5) * 2; // 0 center .. 1 edges
      const yArched = Number((y + arch * arch * 4.5).toFixed(2));
      positions.push({ x, y: Math.min(yArched, 90), row: rIdx });
    }
  });

  return positions;
}

/**
 * Interactive animated branching Client Tree Showcase.
 * Renders the TIS Labs symbol as the root hub with live bezier energy branches
 * feeding softly floating official logo medallions for every client in the sector.
 */
export function ClientTreeShowcase({ group }: { group: ClientGroup }) {
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const layout = useMemo(
    () => buildTreeLayout(group.clients.length),
    [group.clients.length]
  );

  // Trunk junction sits directly beneath the root hub
  const rootX = 50;
  const rootY = 12;
  const hubY = 23;

  return (
    <div className="relative">
      {/* Desktop: Living Branching Logo Tree */}
      <div className="hidden lg:block relative w-full h-[395px] xl:h-[420px] rounded-2xl border border-[#E2E8F0] bg-gradient-to-b from-white/95 via-[#F6F9FC]/90 to-[#EEF4FA]/92 backdrop-blur-md shadow-[0_22px_54px_-24px_rgba(1,49,99,0.16)] overflow-hidden">
        {/* Top brand gradient hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF] z-30"
        />

        {/* Subtle ambient radial glow behind root hub */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.72, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-[10%] left-1/2 -translate-x-1/2 -translate-y-1/2 h-[220px] w-[420px] rounded-full bg-[#00D4FF]/14 blur-[70px]"
        />

        {/* Animated SVG Trunk & Organic Bezier Canopy Branches */}
        <AnimatePresence mode="wait">
          <motion.svg
            key={group.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full z-0"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="clientBranchGrad"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#0284C7" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#013163" stopOpacity="0.16" />
              </linearGradient>
              <linearGradient
                id="clientBranchActive"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#00D4FF" stopOpacity="1" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.9" />
              </linearGradient>
            </defs>

            {/* Primary Trunk from Root to Sector Crown */}
            <path
              d={`M ${rootX} ${rootY} L ${rootX} ${hubY}`}
              fill="none"
              stroke="url(#clientBranchActive)"
              strokeWidth="0.45"
              strokeLinecap="round"
            />

            {/* Branch curves fanning from Sector Crown to every floating client logo */}
            {group.clients.map((client, idx) => {
              const pos = layout[idx];
              const isHot = hoveredName === client.name;
              const ctrlY1 = hubY + (pos.y - hubY) * 0.42;
              const ctrlX2 = pos.x + (rootX - pos.x) * 0.14;
              const ctrlY2 = pos.y - (pos.y - hubY) * 0.28;
              const d = `M ${rootX} ${hubY} C ${rootX} ${ctrlY1}, ${ctrlX2} ${ctrlY2}, ${pos.x} ${pos.y}`;
              const showPulse = isHot || idx % 4 === (pos.row % 2);
              const pulseDur = `${2.6 + (idx % 5) * 0.45}s`;

              return (
                <g key={`${group.id}-${client.name}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke={
                      isHot
                        ? "url(#clientBranchActive)"
                        : "url(#clientBranchGrad)"
                    }
                    strokeWidth={isHot ? "0.48" : "0.18"}
                    style={{ transition: "stroke 200ms ease, stroke-width 200ms ease" }}
                  />
                  {showPulse && (
                    <circle
                      r={isHot ? "0.6" : "0.34"}
                      fill={isHot ? "#00D4FF" : "#0284C7"}
                      opacity={isHot ? 1 : 0.7}
                    >
                      <animateMotion
                        dur={isHot ? "1.35s" : pulseDur}
                        repeatCount="indefinite"
                        path={d}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </motion.svg>
        </AnimatePresence>

        {/* Root Node: Official TIS Labs Symbol Hub */}
        <div
          style={{ left: `${rootX}%`, top: `${rootY}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
        >
          <motion.div
            animate={{ scale: [1, 1.35], opacity: [0.4, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-[#0284C7]/60"
          />
          <div
            className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#00D4FF]/55 shadow-[0_8px_28px_-6px_rgba(1,49,99,0.55)]"
            style={{
              background:
                "radial-gradient(circle at 30% 25%, #00527A 0%, #013163 70%, #0A2540 100%)",
            }}
          >
            <TisLogo variant="light" layout="symbol" size="sm" />
          </div>
        </div>

        {/* Active Sector Branch Label Node */}
        <div
          style={{ left: `${rootX}%`, top: `${hubY}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
        >
          <span className="inline-flex items-center whitespace-nowrap rounded-full border border-[#0284C7]/35 bg-white/95 px-4 py-1 text-[12px] font-semibold font-display tracking-[-0.01em] text-[#013163] shadow-[0_6px_18px_-8px_rgba(1,49,99,0.28)]">
            {group.title}
          </span>
        </div>

        {/* Floating Client Logo Medallions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={group.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-10"
          >
            {group.clients.map((client, idx) => {
              const pos = layout[idx];
              const isHot = hoveredName === client.name;
              const isDense = group.clients.length >= 16;
              const floatAmp = idx % 2 === 0 ? -4.5 : 4.5;
              const floatDur = 4.2 + (idx % 5) * 0.55;
              const showTooltipBelow = pos.y < 60;

              return (
                <motion.div
                  key={`${group.id}-${client.name}`}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  initial={{ opacity: 0, scale: 0.72 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: Math.min(idx * 0.025, 0.35),
                    duration: 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2",
                    isHot ? "z-40" : "z-10"
                  )}
                >
                  <motion.div
                    animate={{ y: [0, floatAmp, 0] }}
                    transition={{
                      duration: floatDur,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: (idx % 4) * 0.3,
                    }}
                    onMouseEnter={() => setHoveredName(client.name)}
                    onMouseLeave={() => setHoveredName(null)}
                    onFocus={() => setHoveredName(client.name)}
                    onBlur={() => setHoveredName(null)}
                    tabIndex={0}
                    title={client.name}
                    aria-label={client.name}
                    className={cn(
                      "group relative flex items-center justify-center rounded-xl border bg-white/96 transition-all duration-200 cursor-default outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]",
                      isDense
                        ? "h-[52px] w-[96px] xl:h-[58px] xl:w-[112px] p-2"
                        : "h-[64px] w-[124px] xl:h-[70px] xl:w-[138px] p-2.5",
                      isHot
                        ? "border-[#0284C7] scale-110 shadow-[0_14px_32px_-10px_rgba(2,132,199,0.42)] ring-2 ring-[#00D4FF]/35"
                        : "border-[#E2E8F0] shadow-[0_8px_22px_-12px_rgba(1,49,99,0.2)] hover:border-[#0284C7]"
                    )}
                  >
                    <Image
                      src={client.logo}
                      alt={client.name}
                      width={120}
                      height={52}
                      unoptimized={client.logo.endsWith(".svg")}
                      className={cn(
                        "h-full w-full object-contain transition-transform duration-200",
                        client.logo.endsWith(".svg") ? "" : "mix-blend-multiply"
                      )}
                    />

                    {/* Crisp hover tooltip showing full organization name */}
                    <span
                      className={cn(
                        "pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0A2540] px-2.5 py-1 text-[11px] font-medium text-white shadow-lg transition-all duration-150",
                        showTooltipBelow ? "top-full mt-1.5" : "bottom-full mb-1.5",
                        isHot
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-1"
                      )}
                    >
                      {client.name}
                    </span>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile / Tablet: Floating Logo Canopy Grid */}
      <div className="lg:hidden rounded-2xl border border-[#E2E8F0] bg-white/90 backdrop-blur-md p-4">
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
          {group.clients.map((client, idx) => (
            <motion.div
              key={`${group.id}-m-${client.name}`}
              animate={{ y: [0, idx % 2 === 0 ? -3 : 3, 0] }}
              transition={{
                duration: 4 + (idx % 4) * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              title={client.name}
              aria-label={client.name}
              className="flex h-16 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-sm"
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={96}
                height={42}
                unoptimized={client.logo.endsWith(".svg")}
                className={cn(
                  "h-full w-full object-contain",
                  client.logo.endsWith(".svg") ? "" : "mix-blend-multiply"
                )}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
