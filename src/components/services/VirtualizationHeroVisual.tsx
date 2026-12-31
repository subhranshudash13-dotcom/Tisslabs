"use client";

import { useEffect, useRef } from "react";

/**
 * Pure sculptural braided silk-rope illustration on a transparent Canvas 2D
 * for the Virtualization & Cloud hero. Zero UI boxes, zero data labels —
 * just glossy woven satin ribbons drifting infinitely in cool TIS Labs hues.
 */
interface RopeSpec {
  baseY: number; // 0..1 vertical anchor
  amp1: number;
  amp2: number;
  freq1: number;
  freq2: number;
  phase: number;
  speed: number;
  halfWidth: number;
  strands: number;
  c0: string;
  c1: string;
  c2: string;
  coreHighlight: string;
  alpha: number;
  tilt: number; // diagonal sweep factor
}

const ROPES: RopeSpec[] = [
  {
    baseY: 0.24,
    amp1: 0.13,
    amp2: 0.045,
    freq1: 1.55,
    freq2: 3.1,
    phase: 0.0,
    speed: 0.42,
    halfWidth: 26,
    strands: 20,
    c0: "#013163",
    c1: "#0284C7",
    c2: "#00D4FF",
    coreHighlight: "rgba(200, 246, 255, 0.9)",
    alpha: 0.88,
    tilt: 0.32,
  },
  {
    baseY: 0.38,
    amp1: 0.15,
    amp2: 0.055,
    freq1: 1.35,
    freq2: 2.8,
    phase: 1.15,
    speed: -0.34,
    halfWidth: 32,
    strands: 24,
    c0: "#1B1C5E",
    c1: "#4F46E5",
    c2: "#38BDF8",
    coreHighlight: "rgba(224, 242, 254, 0.92)",
    alpha: 0.9,
    tilt: -0.22,
  },
  {
    baseY: 0.52,
    amp1: 0.16,
    amp2: 0.06,
    freq1: 1.45,
    freq2: 3.3,
    phase: 2.3,
    speed: 0.48,
    halfWidth: 36,
    strands: 26,
    c0: "#00527A",
    c1: "#00D4FF",
    c2: "#818CF8",
    coreHighlight: "rgba(240, 253, 255, 0.95)",
    alpha: 0.94,
    tilt: 0.18,
  },
  {
    baseY: 0.65,
    amp1: 0.14,
    amp2: 0.05,
    freq1: 1.65,
    freq2: 2.95,
    phase: 3.45,
    speed: -0.38,
    halfWidth: 28,
    strands: 22,
    c0: "#0F766E",
    c1: "#2DD4BF",
    c2: "#0284C7",
    coreHighlight: "rgba(204, 251, 241, 0.88)",
    alpha: 0.86,
    tilt: -0.28,
  },
  {
    baseY: 0.78,
    amp1: 0.12,
    amp2: 0.04,
    freq1: 1.3,
    freq2: 2.6,
    phase: 4.7,
    speed: 0.36,
    halfWidth: 22,
    strands: 18,
    c0: "#31337C",
    c1: "#6366F1",
    c2: "#00D4FF",
    coreHighlight: "rgba(224, 231, 255, 0.88)",
    alpha: 0.82,
    tilt: -0.16,
  },
  {
    baseY: 0.46,
    amp1: 0.19,
    amp2: 0.05,
    freq1: 1.15,
    freq2: 2.4,
    phase: 5.5,
    speed: 0.28,
    halfWidth: 16,
    strands: 14,
    c0: "#0284C7",
    c1: "#67E8F9",
    c2: "#C4B5FD",
    coreHighlight: "rgba(255, 255, 255, 0.92)",
    alpha: 0.76,
    tilt: 0.4,
  },
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

export function VirtualizationHeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let pointerX = 0.55;
    let pointerY = 0.5;
    let smoothX = 0.55;
    let smoothY = 0.5;
    let pointerActive = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = clamp01((e.clientX - rect.left) / Math.max(1, rect.width));
      pointerY = clamp01((e.clientY - rect.top) / Math.max(1, rect.height));
      pointerActive = true;
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    const samplePoint = (rope: RopeSpec, u: number, t: number) => {
      // Smooth envelope tapering subtly at the horizontal ends
      const env = Math.sin(u * Math.PI);
      const x = u * width;
      const tiltOffset = (u - 0.5) * rope.tilt * height;
      const wave =
        Math.sin(u * Math.PI * 2 * rope.freq1 + rope.phase + t * rope.speed) *
          rope.amp1 +
        Math.sin(
          u * Math.PI * 2 * rope.freq2 - rope.phase * 0.7 - t * rope.speed * 1.3
        ) *
          rope.amp2;

      let y = rope.baseY * height + tiltOffset + wave * height * (0.45 + 0.55 * env);

      // Gentle cursor magnetic pull
      const dx = u - smoothX;
      const dy = y / height - smoothY;
      const distSq = dx * dx + dy * dy;
      const influence = Math.exp(-distSq * 9.5) * (pointerActive ? 34 : 0);
      y += (smoothY * height - y) * 0.01 * influence;

      return { x, y };
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Soft ambient volumetric glow behind the braid center
      const halo = ctx.createRadialGradient(
        width * (0.52 + Math.sin(t * 0.25) * 0.05),
        height * (0.5 + Math.cos(t * 0.2) * 0.04),
        10,
        width * 0.52,
        height * 0.5,
        Math.max(width, height) * 0.55
      );
      halo.addColorStop(0, "rgba(0, 212, 255, 0.16)");
      halo.addColorStop(0.45, "rgba(79, 70, 229, 0.11)");
      halo.addColorStop(1, "rgba(4, 13, 25, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      const segs = 96;

      // Render each glossy braided silk rope
      for (let r = 0; r < ROPES.length; r++) {
        const rope = ROPES[r];
        const pts: { x: number; y: number }[] = [];
        for (let i = 0; i <= segs; i++) {
          pts.push(samplePoint(rope, i / segs, t));
        }

        // Compute smooth normal vectors for twisting silk ribbon thickness
        const normals: { nx: number; ny: number }[] = [];
        for (let i = 0; i <= segs; i++) {
          const prev = pts[Math.max(0, i - 1)];
          const next = pts[Math.min(segs, i + 1)];
          const tx = next.x - prev.x;
          const ty = next.y - prev.y;
          const len = Math.hypot(tx, ty) || 1;
          normals.push({ nx: -ty / len, ny: tx / len });
        }

        // Edge-fade horizontal gradient so ropes emerge seamlessly from darkness
        const bodyGrad = ctx.createLinearGradient(0, 0, width, 0);
        bodyGrad.addColorStop(0, "rgba(0, 212, 255, 0)");
        bodyGrad.addColorStop(0.18, rope.c0);
        bodyGrad.addColorStop(0.5, rope.c1);
        bodyGrad.addColorStop(0.82, rope.c2);
        bodyGrad.addColorStop(1, "rgba(79, 70, 229, 0)");

        // Pass 1: Wide soft atmospheric silk bloom
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = rope.alpha * 0.22;
        ctx.strokeStyle = bodyGrad;
        ctx.lineWidth = rope.halfWidth * 2.1;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i <= segs; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();
        ctx.restore();

        // Pass 2: Individual twisted glossy silk fiber strands (braided look)
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (let s = 0; s < rope.strands; s++) {
          const frac = rope.strands === 1 ? 0 : (s / (rope.strands - 1)) * 2 - 1;
          const strandPhase = s * 0.34;
          const isHighlight = Math.abs(frac) < 0.22 || s % 5 === 0;

          ctx.beginPath();
          for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            const twist = Math.sin(
              u * Math.PI * 3.4 + t * rope.speed * 1.4 + rope.phase + strandPhase
            );
            const widthMod = 0.38 + 0.62 * Math.sin(u * Math.PI);
            const offset =
              (frac * rope.halfWidth * 0.85 + twist * rope.halfWidth * 0.34) *
              widthMod;
            const sx = pts[i].x + normals[i].nx * offset;
            const sy = pts[i].y + normals[i].ny * offset;
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }

          if (isHighlight) {
            const hiGrad = ctx.createLinearGradient(0, 0, width, 0);
            hiGrad.addColorStop(0, "rgba(255,255,255,0)");
            hiGrad.addColorStop(0.25, rope.c1);
            hiGrad.addColorStop(0.55, rope.coreHighlight);
            hiGrad.addColorStop(0.85, rope.c2);
            hiGrad.addColorStop(1, "rgba(255,255,255,0)");
            ctx.strokeStyle = hiGrad;
            ctx.lineWidth = s === Math.floor(rope.strands / 2) ? 1.8 : 1.05;
            ctx.globalAlpha = rope.alpha * 0.56;
          } else {
            ctx.strokeStyle = bodyGrad;
            ctx.lineWidth = 0.85;
            ctx.globalAlpha = rope.alpha * 0.24;
          }
          ctx.stroke();
        }
        ctx.restore();

        // Pass 3: Travelling luminous silk specular pulse (safely clamped stops)
        const pulseU = ((t * 0.14 + r * 0.19) % 1.32) - 0.16;
        if (pulseU > -0.14 && pulseU < 1.14) {
          const p0 = clamp01(pulseU - 0.14);
          const pm = clamp01(pulseU);
          const p1 = clamp01(pulseU + 0.14);
          const spec = ctx.createLinearGradient(0, 0, width, 0);
          spec.addColorStop(p0, "rgba(255,255,255,0)");
          spec.addColorStop(pm, "rgba(225,250,255,0.75)");
          spec.addColorStop(p1, "rgba(255,255,255,0)");

          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          ctx.strokeStyle = spec;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i <= segs; i++) ctx.lineTo(pts[i].x, pts[i].y);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Subtle floating light motes orbiting the silk braid
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let m = 0; m < 18; m++) {
        const u = (m * 0.061 + 0.08 + Math.sin(t * 0.18 + m) * 0.03) % 1;
        const x = u * width;
        const y =
          height * (0.2 + 0.6 * ((m * 0.37) % 1)) +
          Math.sin(t * 0.55 + m * 1.9) * 18;
        const r = 1.2 + (m % 3) * 0.7;
        const a = (0.18 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.1 + m * 2.3))) *
          Math.sin(u * Math.PI);
        ctx.fillStyle = m % 2 === 0
          ? `rgba(125, 211, 252, ${a.toFixed(3)})`
          : `rgba(165, 180, 252, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    resize();
    const start = performance.now();

    if (reducedMotion) {
      drawFrame(1.4);
    } else {
      const tick = (now: number) => {
        smoothX += (pointerX - smoothX) * 0.06;
        smoothY += (pointerY - smoothY) * 0.06;
        drawFrame((now - start) / 1000);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-[320px] sm:h-[380px] lg:h-[440px] select-none"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
