"use client";

import { useEffect, useRef } from "react";

interface SilkRibbon {
  topX: number;
  botX: number;
  bend: number;
  wTop: number;
  wMid: number;
  wBot: number;
  phase: number;
  speed: number;
  amp: number;
  freq: number;
  twist: number;
  alpha: number;
  striations: number;
  stops: Array<[number, string]>;
  hasSheen?: boolean;
}

/**
 * High-energy, Stripe-inspired liquid folded silk plume rendered on HTML5 Canvas.
 * Combines 5 layered painterly bezier ribbons, ambient bloom halos, traveling
 * specular light filaments, satin micro-striations, and smooth cursor bending —
 * strictly in the TIS Labs brand palette.
 */
const RIBBONS: SilkRibbon[] = [
  // 1. Wide atmospheric ice-blue entry veil
  {
    topX: 0.56,
    botX: 0.91,
    bend: 0.1,
    wTop: 0.24,
    wMid: 0.22,
    wBot: 0.18,
    phase: 0.0,
    speed: 0.42,
    amp: 0.028,
    freq: 1.5,
    twist: 1.2,
    alpha: 0.68,
    striations: 46,
    stops: [
      [0.0, "rgba(186, 230, 253, 0.78)"],
      [0.24, "rgba(125, 211, 252, 0.82)"],
      [0.52, "rgba(56, 189, 248, 0.84)"],
      [0.78, "rgba(49, 51, 124, 0.88)"],
      [1.0, "rgba(27, 28, 94, 0.92)"],
    ],
  },
  // 2. Vivid core silk sheet — Electric Cyan → Action Blue → Ocean Teal → Deep Navy
  {
    topX: 0.67,
    botX: 0.96,
    bend: 0.125,
    wTop: 0.2,
    wMid: 0.185,
    wBot: 0.14,
    phase: 1.35,
    speed: 0.52,
    amp: 0.032,
    freq: 1.85,
    twist: 1.65,
    alpha: 0.92,
    striations: 62,
    hasSheen: true,
    stops: [
      [0.0, "rgba(0, 212, 255, 0.95)"],
      [0.22, "rgba(2, 132, 199, 0.98)"],
      [0.52, "rgba(0, 82, 122, 0.96)"],
      [0.78, "rgba(1, 49, 99, 0.96)"],
      [1.0, "rgba(27, 28, 94, 0.98)"],
    ],
  },
  // 3. Sculpted inner Indigo/Violet shadow fold
  {
    topX: 0.78,
    botX: 0.99,
    bend: 0.075,
    wTop: 0.155,
    wMid: 0.14,
    wBot: 0.11,
    phase: 2.9,
    speed: 0.62,
    amp: 0.025,
    freq: 2.2,
    twist: 1.9,
    alpha: 0.86,
    striations: 48,
    hasSheen: true,
    stops: [
      [0.0, "rgba(49, 51, 124, 0.92)"],
      [0.3, "rgba(2, 132, 199, 0.95)"],
      [0.58, "rgba(0, 212, 255, 0.94)"],
      [0.84, "rgba(0, 82, 122, 0.96)"],
      [1.0, "rgba(1, 49, 99, 0.98)"],
    ],
  },
  // 4. Crisp luminous cyan energy crest weaving across the center fold
  {
    topX: 0.73,
    botX: 0.97,
    bend: 0.14,
    wTop: 0.068,
    wMid: 0.082,
    wBot: 0.055,
    phase: 4.1,
    speed: 0.74,
    amp: 0.036,
    freq: 2.0,
    twist: 2.2,
    alpha: 0.82,
    striations: 32,
    hasSheen: true,
    stops: [
      [0.0, "rgba(255, 255, 255, 0.75)"],
      [0.26, "rgba(0, 212, 255, 0.96)"],
      [0.58, "rgba(2, 132, 199, 0.92)"],
      [0.86, "rgba(125, 211, 252, 0.88)"],
      [1.0, "rgba(49, 51, 124, 0.88)"],
    ],
  },
  // 5. Outer sweeping Midnight Indigo / Violet ribbon framing the right edge
  {
    topX: 0.88,
    botX: 1.04,
    bend: 0.05,
    wTop: 0.125,
    wMid: 0.11,
    wBot: 0.09,
    phase: 5.2,
    speed: 0.56,
    amp: 0.02,
    freq: 1.6,
    twist: 1.4,
    alpha: 0.88,
    striations: 38,
    stops: [
      [0.0, "rgba(27, 28, 94, 0.94)"],
      [0.34, "rgba(49, 51, 124, 0.96)"],
      [0.64, "rgba(2, 132, 199, 0.92)"],
      [0.88, "rgba(0, 212, 255, 0.86)"],
      [1.0, "rgba(1, 49, 99, 0.94)"],
    ],
  },
];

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
    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;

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

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      tmx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      tmy = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    };
    const onLeave = () => {
      tmx = 0;
      tmy = 0;
    };

    const drawBloom = (time: number) => {
      // Drifting ambient cyan + indigo glow aura behind the silk folds
      const cx1 = width * (0.76 + Math.sin(time * 0.45) * 0.045 + mx * 0.03);
      const cy1 = height * (0.34 + Math.cos(time * 0.38) * 0.06 + my * 0.03);
      const g1 = ctx.createRadialGradient(cx1, cy1, 10, cx1, cy1, width * 0.28);
      g1.addColorStop(0.0, "rgba(0, 212, 255, 0.28)");
      g1.addColorStop(0.45, "rgba(2, 132, 199, 0.14)");
      g1.addColorStop(1.0, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const cx2 = width * (0.9 + Math.cos(time * 0.35) * 0.03);
      const cy2 = height * (0.72 + Math.sin(time * 0.4) * 0.05);
      const g2 = ctx.createRadialGradient(cx2, cy2, 10, cx2, cy2, width * 0.24);
      g2.addColorStop(0.0, "rgba(49, 51, 124, 0.24)");
      g2.addColorStop(0.55, "rgba(1, 49, 99, 0.1)");
      g2.addColorStop(1.0, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);
    };

    const drawRibbon = (r: SilkRibbon, time: number) => {
      const steps = 76;
      const startY = -height * 0.16;
      const endY = height * 1.16;
      const spanY = endY - startY;

      const xs = new Float32Array(steps + 1);
      const hws = new Float32Array(steps + 1);

      // Cursor magnet influence (strongest near cursor Y)
      const cursorPx = mx * 36;
      const cursorPy = my * 0.5;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const linear = r.topX + (r.botX - r.topX) * u;
        const bendEnv = Math.sin(u * Math.PI);
        const curve = bendEnv * r.bend * (0.86 + 0.18 * Math.sin(time * r.speed * 0.8 + r.phase));
        const wave =
          Math.sin(u * Math.PI * r.freq * 2 - time * r.speed * 1.35 + r.phase) * r.amp * (0.45 + 0.55 * bendEnv) +
          Math.cos(u * Math.PI * 3.1 + time * r.speed * 0.72 - r.phase) * r.amp * 0.28;

        // Smooth interactive cursor warp
        const distY = Math.abs(u - (0.5 + cursorPy));
        const magnet = Math.exp(-distY * distY * 6) * cursorPx * 0.7;

        xs[i] = (linear + curve + wave) * width + magnet;

        const wBase =
          (1 - u) * (1 - u) * r.wTop +
          2 * (1 - u) * u * r.wMid +
          u * u * r.wBot;
        const breath =
          0.84 +
          0.2 * Math.sin(u * Math.PI * r.twist - time * r.speed * 1.05 + r.phase);
        hws[i] = wBase * width * 0.5 * breath;
      }

      const grad = ctx.createLinearGradient(
        r.topX * width,
        startY,
        r.botX * width,
        endY
      );
      for (const [stop, color] of r.stops) grad.addColorStop(stop, color);

      // 1. Sculpted filled silk body
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const y = startY + (i / steps) * spanY;
        const x = xs[i] - hws[i];
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let i = steps; i >= 0; i--) {
        const y = startY + (i / steps) * spanY;
        ctx.lineTo(xs[i] + hws[i], y);
      }
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.globalAlpha = r.alpha;
      ctx.fill();
      ctx.restore();

      // 2. Dense satin micro-striations flowing dynamically across folds
      ctx.save();
      for (let s = 0; s < r.striations; s++) {
        const v = (s / (r.striations - 1)) * 2 - 1;
        const core = Math.pow(Math.max(0, Math.cos(v * Math.PI * 0.5)), 1.2);
        const waveShimmer =
          0.5 + 0.5 * Math.sin(s * 0.55 - time * 1.8 + r.phase);
        const bright = s % 2 === 0;

        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const foldShift = Math.sin(u * Math.PI * 1.6 - time * r.speed + r.phase) * 0.1;
          const x = xs[i] + (v + foldShift * (1 - Math.abs(v))) * hws[i] * 0.96;
          const y = startY + u * spanY;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = bright
          ? "rgba(255, 255, 255, 0.72)"
          : "rgba(1, 49, 99, 0.3)";
        ctx.lineWidth = bright ? 0.95 + core * 1.25 : 1.15;
        ctx.globalAlpha = (bright ? 0.17 : 0.14) * core * waveShimmer * r.alpha;
        ctx.stroke();
      }
      ctx.restore();

      // 3. Traveling liquid specular highlight surfing down the ribbon
      if (r.hasSheen) {
        const pulseU = ((time * (0.16 + r.speed * 0.1) + r.phase * 0.21) % 1.4) - 0.2;
        if (pulseU > -0.14 && pulseU < 1.14) {
          const pm = Math.max(0, Math.min(1, pulseU));
          const p0 = Math.max(0, Math.min(pm, pulseU - 0.16));
          const p1 = Math.max(pm, Math.min(1, pulseU + 0.16));
          const spec = ctx.createLinearGradient(0, startY, 0, endY);
          spec.addColorStop(0.0, "rgba(255, 255, 255, 0)");
          spec.addColorStop(p0, "rgba(255, 255, 255, 0)");
          spec.addColorStop(pm, "rgba(255, 255, 255, 0.72)");
          spec.addColorStop(p1, "rgba(0, 212, 255, 0)");
          spec.addColorStop(1.0, "rgba(0, 212, 255, 0)");

          ctx.save();
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const x = xs[i] - hws[i] * 0.22;
            const y = startY + u * spanY;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = spec;
          ctx.lineWidth = Math.max(6, r.wMid * width * 0.12);
          ctx.lineCap = "round";
          ctx.globalAlpha = 0.42;
          ctx.stroke();
          ctx.restore();
        }

        // Razor-thin glowing electric cyan edge thread
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = xs[i] - hws[i] * 0.94;
          const y = startY + u * spanY;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(0, 212, 255, 0.65)";
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = 0.55;
        ctx.stroke();
        ctx.restore();
      }
    };

    const drawEnergyParticles = (time: number) => {
      // Subtle luminous motes drifting effortlessly along the plume path
      ctx.save();
      for (let k = 0; k < 18; k++) {
        const u = ((time * (0.045 + (k % 5) * 0.012) + k * 0.19) % 1.0);
        const baseX = 0.6 + u * 0.34 + Math.sin(u * Math.PI) * 0.09;
        const offset = Math.sin(k * 2.7 + time * 0.9) * 0.09;
        const px = (baseX + offset) * width;
        const py = u * height;
        const rad = 1.4 + (k % 3) * 0.9;
        const a = Math.sin(u * Math.PI) * (0.35 + 0.3 * Math.sin(time * 2.4 + k));

        ctx.beginPath();
        ctx.arc(px, py, rad * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${(a * 0.2).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fillStyle = k % 2 === 0 ? "#FFFFFF" : "#00D4FF";
        ctx.globalAlpha = Math.max(0, a);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      drawBloom(time);
      for (const r of RIBBONS) {
        drawRibbon(r, time);
      }
      drawEnergyParticles(time);
    };

    resize();
    render(0);

    const parent = canvas.parentElement;
    window.addEventListener("resize", resize);
    parent?.addEventListener("pointermove", onMove);
    parent?.addEventListener("pointerleave", onLeave);

    if (!prefersReducedMotion) {
      const tick = () => {
        t += 0.015;
        mx += (tmx - mx) * 0.06;
        my += (tmy - my) * 0.06;
        render(t);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", onMove);
      parent?.removeEventListener("pointerleave", onLeave);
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
