"use client";

import { useEffect, useRef } from "react";

interface Signal {
  /** Axis: true = horizontal, false = vertical */
  horizontal: boolean;
  /** Grid line index */
  index: number;
  /** Normalized progress along line (0–1) */
  pos: number;
  /** Travel speed */
  speed: number;
  /** Direction (+1 or -1) */
  dir: number;
  /** Trail length in pixels */
  length: number;
  /** Brand color */
  color: string;
}

const COLORS = ["#0284C7", "#00D4FF", "#013163", "#31337C"];

/**
 * Architectural animated signal-grid canvas for the Services header band.
 * Renders a crisp fading grid with subtle traveling data packets symbolizing
 * connected enterprise infrastructure layers in strict TIS Labs brand colors.
 */
export function ServicesHeaderCanvas() {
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
    const cell = 44;

    const signals: Signal[] = [];

    const seedSignals = () => {
      signals.length = 0;
      const cols = Math.max(4, Math.ceil(width / cell));
      const rows = Math.max(3, Math.ceil(height / cell));
      for (let i = 0; i < 16; i++) {
        const horizontal = i % 2 === 0;
        signals.push({
          horizontal,
          index: horizontal
            ? Math.floor(((i * 3 + 1) % rows))
            : Math.floor(((i * 5 + Math.floor(cols * 0.35)) % cols)),
          pos: ((i * 0.27) % 1),
          speed: 0.0018 + (i % 4) * 0.00075,
          dir: i % 3 === 0 ? -1 : 1,
          length: 54 + (i % 3) * 28,
          color: COLORS[i % COLORS.length],
        });
      }
    };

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
      seedSignals();
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Horizontal mask: delicate on left behind headline, crisp & alive across center-right
      const maskAlpha = (x: number, y: number) => {
        const u = x / Math.max(1, width);
        const v = y / Math.max(1, height);
        const fadeLeft = Math.max(0, Math.min(1, (u - 0.14) / 0.42));
        const fadeTop = Math.max(0, Math.min(1, v / 0.22));
        const fadeBottom = Math.max(0, Math.min(1, (1 - v) / 0.24));
        return fadeLeft * fadeTop * fadeBottom;
      };

      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);

      // 1. Subtle architectural grid lines fading toward left & edges
      const hGrad = ctx.createLinearGradient(0, 0, width, 0);
      hGrad.addColorStop(0.0, "rgba(1, 49, 99, 0)");
      hGrad.addColorStop(0.32, "rgba(1, 49, 99, 0.045)");
      hGrad.addColorStop(0.75, "rgba(2, 132, 199, 0.13)");
      hGrad.addColorStop(1.0, "rgba(1, 49, 99, 0.04)");

      ctx.strokeStyle = hGrad;
      ctx.lineWidth = 1;
      for (let r = 0; r <= rows; r++) {
        const y = r * cell + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const vGrad = ctx.createLinearGradient(0, 0, 0, height);
      vGrad.addColorStop(0.0, "rgba(1, 49, 99, 0)");
      vGrad.addColorStop(0.28, "rgba(2, 132, 199, 0.11)");
      vGrad.addColorStop(0.78, "rgba(1, 49, 99, 0.1)");
      vGrad.addColorStop(1.0, "rgba(1, 49, 99, 0)");

      for (let c = 0; c <= cols; c++) {
        const x = c * cell + 0.5;
        const leftFade = Math.max(0, Math.min(1, (x / Math.max(1, width) - 0.12) / 0.36));
        if (leftFade <= 0.02) continue;
        ctx.save();
        ctx.globalAlpha = leftFade;
        ctx.strokeStyle = vGrad;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
        ctx.restore();
      }

      // 2. Soft breathing intersection nodes on the right half
      for (let r = 1; r < rows; r++) {
        for (let c = 1; c < cols; c++) {
          if ((r + c * 3) % 5 !== 0) continue;
          const x = c * cell;
          const y = r * cell;
          const a = maskAlpha(x, y);
          if (a < 0.08) continue;
          const pulse = 0.5 + 0.5 * Math.sin(time * 1.8 + r * 0.9 + c * 1.3);
          ctx.beginPath();
          ctx.arc(x, y, 1.5 + pulse * 1.1, 0, Math.PI * 2);
          ctx.fillStyle = pulse > 0.72 ? "#00D4FF" : "#0284C7";
          ctx.globalAlpha = a * (0.22 + pulse * 0.42);
          ctx.fill();
        }
      }

      // 3. Traveling luminous signal streaks along grid paths
      for (const s of signals) {
        if (s.horizontal) {
          const y = s.index * cell + 0.5;
          const headX = s.pos * (width + s.length * 2) - s.length;
          const tailX = headX - s.dir * s.length;
          const a = maskAlpha(headX, y);
          if (a > 0.05) {
            const g = ctx.createLinearGradient(tailX, y, headX, y);
            g.addColorStop(0, "rgba(0, 212, 255, 0)");
            g.addColorStop(1, s.color);
            ctx.beginPath();
            ctx.moveTo(tailX, y);
            ctx.lineTo(headX, y);
            ctx.strokeStyle = g;
            ctx.lineWidth = 1.8;
            ctx.globalAlpha = a * 0.78;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(headX, y, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = "#00D4FF";
            ctx.globalAlpha = a * 0.9;
            ctx.fill();
          }
        } else {
          const x = s.index * cell + 0.5;
          const headY = s.pos * (height + s.length * 2) - s.length;
          const tailY = headY - s.dir * s.length;
          const a = maskAlpha(x, headY);
          if (a > 0.05) {
            const g = ctx.createLinearGradient(x, tailY, x, headY);
            g.addColorStop(0, "rgba(0, 212, 255, 0)");
            g.addColorStop(1, s.color);
            ctx.beginPath();
            ctx.moveTo(x, tailY);
            ctx.lineTo(x, headY);
            ctx.strokeStyle = g;
            ctx.lineWidth = 1.8;
            ctx.globalAlpha = a * 0.72;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(x, headY, 2.1, 0, Math.PI * 2);
            ctx.fillStyle = s.color;
            ctx.globalAlpha = a * 0.88;
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    resize();
    render(0);

    window.addEventListener("resize", resize);

    if (!prefersReducedMotion) {
      const tick = () => {
        t += 0.016;
        for (const s of signals) {
          s.pos += s.speed * s.dir;
          if (s.pos > 1) s.pos = 0;
          if (s.pos < 0) s.pos = 1;
        }
        render(t);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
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
