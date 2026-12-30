"use client";

import { useEffect, useRef } from "react";

interface RibbonConfig {
  /** Base vertical center as a fraction of canvas height (0–1) */
  baseY: number;
  /** Wave amplitude as a fraction of canvas height */
  amp: number;
  /** Primary wave frequency across width */
  freq: number;
  /** Secondary harmonic amplitude */
  amp2: number;
  /** Secondary harmonic frequency */
  freq2: number;
  /** Speed multiplier */
  speed: number;
  /** Starting phase offset */
  phase: number;
  /** Number of fine parallel silk strands inside this ribbon */
  strands: number;
  /** Base half-thickness in pixels (scales gently with height) */
  thickness: number;
  /** Horizontal twist frequency creating pinch & fan regions like Stripe's ribbon */
  twistFreq: number;
  /** Gradient color stops (strictly TIS Labs Brand Guidelines §3) */
  colors: Array<{ stop: number; color: string }>;
  /** Overall opacity of this ribbon band */
  alpha: number;
  /** Vertical slope from left to right (fraction of height; negative sweeps upward) */
  slope: number;
}

const RIBBONS: RibbonConfig[] = [
  // Primary wide back ribbon — soft Electric Cyan → Action Blue → Slate Violet
  {
    baseY: 0.72,
    amp: 0.11,
    freq: 1.35,
    amp2: 0.045,
    freq2: 2.6,
    speed: 0.38,
    phase: 0.4,
    strands: 46,
    thickness: 128,
    twistFreq: 1.15,
    colors: [
      { stop: 0.0, color: "#00D4FF" },
      { stop: 0.28, color: "#0284C7" },
      { stop: 0.56, color: "#00527A" },
      { stop: 0.78, color: "#31337C" },
      { stop: 1.0, color: "#1B1C5E" },
    ],
    alpha: 0.44,
    slope: -0.18,
  },
  // Secondary sculptural ribbon — Deep Navy → Ocean Teal → Electric Cyan sheen
  {
    baseY: 0.79,
    amp: 0.125,
    freq: 1.65,
    amp2: 0.038,
    freq2: 3.1,
    speed: 0.46,
    phase: 2.1,
    strands: 42,
    thickness: 102,
    twistFreq: 1.45,
    colors: [
      { stop: 0.0, color: "#013163" },
      { stop: 0.32, color: "#00527A" },
      { stop: 0.62, color: "#0284C7" },
      { stop: 0.84, color: "#00D4FF" },
      { stop: 1.0, color: "#31337C" },
    ],
    alpha: 0.48,
    slope: -0.24,
  },
  // Foreground luminous highlight ribbon — crisp Midnight Indigo → Cyan → Action Blue
  {
    baseY: 0.85,
    amp: 0.085,
    freq: 1.15,
    amp2: 0.032,
    freq2: 2.3,
    speed: 0.52,
    phase: 4.0,
    strands: 34,
    thickness: 76,
    twistFreq: 1.7,
    colors: [
      { stop: 0.0, color: "#1B1C5E" },
      { stop: 0.35, color: "#31337C" },
      { stop: 0.64, color: "#0284C7" },
      { stop: 0.88, color: "#00D4FF" },
      { stop: 1.0, color: "#013163" },
    ],
    alpha: 0.5,
    slope: -0.14,
  },
];

/**
 * Stripe-inspired horizontal flowing silk ribbon animation rendered on HTML5 Canvas.
 * Uses strictly TIS Labs brand palette colors (#013163, #00527A, #1B1C5E, #31337C, #0284C7, #00D4FF).
 * Respects prefers-reduced-motion by rendering a crisp static composition.
 */
export function HeroWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let t = 0;

    // Gentle cursor-driven parallax offset (normalized -0.5 to 0.5)
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      targetMouseX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      targetMouseY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    };

    const onPointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    const drawRibbon = (ribbon: RibbonConfig, time: number) => {
      const segments = Math.max(64, Math.min(120, Math.floor(width / 12)));
      const scaleFactor = Math.max(0.62, Math.min(1.18, height / 680));
      const baseHalfThick = ribbon.thickness * scaleFactor;
      const startX = -40;
      const endX = width + 40;
      const spanX = endX - startX;

      // Precompute centerline and twist envelope along horizontal axis
      const centerYs = new Float32Array(segments + 1);
      const halfWidths = new Float32Array(segments + 1);

      const parallaxShiftY = smoothMouseY * 22 * scaleFactor;
      const parallaxPhase = smoothMouseX * 0.45;

      for (let i = 0; i <= segments; i++) {
        const u = i / segments; // 0 → 1 left to right
        const wave1 =
          Math.sin(u * Math.PI * 2 * ribbon.freq + time * ribbon.speed + ribbon.phase + parallaxPhase) *
          ribbon.amp *
          height;
        const wave2 =
          Math.sin(u * Math.PI * 2 * ribbon.freq2 - time * ribbon.speed * 0.72 + ribbon.phase * 1.4) *
          ribbon.amp2 *
          height;
        const slopeOffset = (u - 0.5) * ribbon.slope * height;

        centerYs[i] = ribbon.baseY * height + slopeOffset + wave1 + wave2 + parallaxShiftY;

        // Smooth organic twist envelope so ribbon pinches and fans like silky fabric
        const twist =
          0.52 +
          0.48 *
            Math.sin(
              u * Math.PI * ribbon.twistFreq + time * ribbon.speed * 0.55 + ribbon.phase
            );
        // Gentle expansion toward the right edge for airy left-side legibility
        const fan = 0.72 + 0.55 * u;
        halfWidths[i] = baseHalfThick * twist * fan;
      }

      // Build flowing horizontal gradient
      const grad = ctx.createLinearGradient(0, height * 0.65, width, height * 0.55);
      for (const s of ribbon.colors) {
        grad.addColorStop(s.stop, s.color);
      }

      // 1. Soft translucent sculptural ribbon body
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const x = startX + (i / segments) * spanX;
        const y = centerYs[i] - halfWidths[i] * 0.92;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let i = segments; i >= 0; i--) {
        const x = startX + (i / segments) * spanX;
        const y = centerYs[i] + halfWidths[i] * 0.92;
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.globalAlpha = ribbon.alpha * 0.22;
      ctx.fill();
      ctx.restore();

      // 2. Silky parallel fiber strands creating the tactile Stripe sheen
      const strands = ribbon.strands;
      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let s = 0; s < strands; s++) {
        const v = (s / (strands - 1)) * 2 - 1; // -1 → +1 across ribbon width
        // Cosine bell curve: brighter core, feathery silk edges
        const edgeFade = Math.cos(v * Math.PI * 0.5);
        // Subtle alternating sheen streaks
        const streak = 0.58 + 0.42 * Math.sin(s * 0.9 + time * 0.4);
        const strandAlpha = ribbon.alpha * edgeFade * streak * 0.42;

        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const u = i / segments;
          const x = startX + u * spanX;
          // Slight rotational ribbon cross-fold across u
          const crossFold = Math.cos(u * Math.PI * 0.85 + time * ribbon.speed * 0.25 + ribbon.phase);
          const offset = v * halfWidths[i] * (0.85 + 0.15 * crossFold);
          const y = centerYs[i] + offset;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineWidth = 1.05 + edgeFade * 1.45;
        ctx.globalAlpha = strandAlpha;
        ctx.stroke();
      }
      ctx.restore();

      // 3. Crisp luminous top-edge highlight thread (Electric Cyan / white silk gloss)
      ctx.save();
      const glossGrad = ctx.createLinearGradient(0, 0, width, 0);
      glossGrad.addColorStop(0.0, "rgba(0, 212, 255, 0.0)");
      glossGrad.addColorStop(0.3, "rgba(255, 255, 255, 0.65)");
      glossGrad.addColorStop(0.62, "rgba(0, 212, 255, 0.55)");
      glossGrad.addColorStop(1.0, "rgba(255, 255, 255, 0.15)");

      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const x = startX + (i / segments) * spanX;
        const y = centerYs[i] - halfWidths[i] * 0.28;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = glossGrad;
      ctx.lineWidth = 2.1;
      ctx.globalAlpha = 0.68;
      ctx.stroke();
      ctx.restore();
    };

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const ribbon of RIBBONS) {
        drawRibbon(ribbon, time);
      }
    };

    resize();
    renderFrame(0);

    const parent = canvas.parentElement;
    window.addEventListener("resize", resize);
    parent?.addEventListener("pointermove", onPointerMove);
    parent?.addEventListener("pointerleave", onPointerLeave);

    if (!prefersReducedMotion) {
      const tick = () => {
        t += 0.012;
        smoothMouseX += (targetMouseX - smoothMouseX) * 0.04;
        smoothMouseY += (targetMouseY - smoothMouseY) * 0.04;
        renderFrame(t);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 h-full w-full"
    />
  );
}
