"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

interface AnimatedNavbarLogoProps {
  className?: string;
}

/**
 * Animated official TIS Labs horizontal navbar logo (HPE-inspired draw reveal).
 *
 * Uses an SVG <mask> with pure CSS keyframe animations directly over the
 * official `tislabs-logo-horizontal.png` artwork (940×264). Always renders
 * the exact same DOM structure on server and client to avoid hydration
 * mismatches:
 *   1. The infinity ribbon traces smoothly around its loop path.
 *   2. The 3 rising circuit/node pins & vertical bars rise into place.
 *   3. The "TIS Labs" wordmark wipes cleanly into view from the left.
 */
export function AnimatedNavbarLogo({ className }: AnimatedNavbarLogoProps) {
  const uid = useId().replace(/:/g, "");
  const maskId = `tis-logo-mask-${uid}`;
  const [replayKey, setReplayKey] = useState(0);

  return (
    <span
      onMouseEnter={() => setReplayKey((k) => k + 1)}
      className={cn(
        "inline-flex items-center shrink-0 select-none h-10 aspect-[940/264]",
        className
      )}
    >
      <style>{`
        @keyframes tis-draw-loop-${uid} {
          from { stroke-dashoffset: 1000; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes tis-rise-pins-${uid} {
          from { transform: scaleY(0); opacity: 0; }
          to { transform: scaleY(1); opacity: 1; }
        }
        @keyframes tis-wipe-word-${uid} {
          from { width: 0px; }
          to { width: 510px; }
        }
        @keyframes tis-settle-${uid} {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>

      <svg
        key={replayKey}
        viewBox="0 0 940 264"
        className="h-full w-auto overflow-visible"
        role="img"
        aria-label="TIS Labs"
      >
        <defs>
          <mask id={maskId}>
            <rect x="0" y="0" width="940" height="264" fill="black" />

            {/* Phase 1: Trace the infinity-loop ribbon path */}
            <path
              d="M 48 82
                 C 16 122, 22 204, 88 224
                 C 140 238, 178 188, 222 140
                 C 264 94, 306 72, 344 96
                 C 392 126, 384 206, 326 226
                 C 278 242, 240 218, 206 184"
              fill="none"
              stroke="white"
              strokeWidth="74"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1000}
              strokeDasharray="1000"
              strokeDashoffset="1000"
              style={{
                animation: `tis-draw-loop-${uid} 0.95s cubic-bezier(0.32, 0.04, 0.24, 1) forwards`,
              }}
            />

            {/* Phase 2: Three rising node pins & vertical bars */}
            <rect
              x="44"
              y="12"
              width="124"
              height="148"
              rx="10"
              fill="white"
              style={{
                transformOrigin: "106px 158px",
                transform: "scaleY(0)",
                opacity: 0,
                animation: `tis-rise-pins-${uid} 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.56s forwards`,
              }}
            />

            {/* Phase 3: "TIS Labs" wordmark clean wipe reveal */}
            <rect
              x="436"
              y="56"
              width="0"
              height="184"
              fill="white"
              style={{
                animation: `tis-wipe-word-${uid} 0.52s cubic-bezier(0.22, 1, 0.36, 1) 0.8s forwards`,
              }}
            />

            {/* Final settle: guarantee 100% of official logo pixels are visible */}
            <rect
              x="0"
              y="0"
              width="940"
              height="264"
              fill="white"
              style={{
                opacity: 0,
                animation: `tis-settle-${uid} 0.3s ease 1.08s forwards`,
              }}
            />
          </mask>
        </defs>

        {/* Exact official horizontal logo revealed through the animated SVG mask */}
        <image
          href="/images/tislabs-logo-horizontal.png"
          x="0"
          y="0"
          width="940"
          height="264"
          preserveAspectRatio="xMidYMid meet"
          mask={`url(#${maskId})`}
        />
      </svg>
    </span>
  );
}
