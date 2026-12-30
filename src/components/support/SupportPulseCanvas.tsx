"use client";

import { useEffect, useRef } from "react";

interface SupportPulseCanvasProps {
  variant?: "light" | "dark";
}

/**
 * Elegant kinetic telemetry wave canvas for the Customer Support hero.
 * Adapts smoothly to light or dark theme and respects prefers-reduced-motion.
 */
export function SupportPulseCanvas({ variant = "light" }: SupportPulseCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const waves =
      variant === "light"
        ? [
            { amp: 26, freq: 0.0055, speed: 0.7, yRatio: 0.28, color: "rgba(2, 132, 199, 0.14)", lw: 1.5 },
            { amp: 20, freq: 0.0075, speed: 1.0, yRatio: 0.34, color: "rgba(1, 49, 99, 0.1)", lw: 1.2 },
            { amp: 30, freq: 0.0045, speed: 0.55, yRatio: 0.22, color: "rgba(0, 212, 255, 0.18)", lw: 1.4 },
          ]
        : [
            { amp: 24, freq: 0.0085, speed: 0.9, yRatio: 0.62, color: "rgba(0, 212, 255, 0.22)", lw: 1.4 },
            { amp: 18, freq: 0.011, speed: 1.3, yRatio: 0.68, color: "rgba(2, 132, 199, 0.26)", lw: 1.2 },
          ];

    let t = 0;
    const render = () => {
      t += 0.015;
      ctx.clearRect(0, 0, w, h);

      // Gentle flowing kinetic ribbons
      waves.forEach((wave) => {
        ctx.beginPath();
        const baseY = h * wave.yRatio;
        for (let x = 0; x <= w; x += 6) {
          const envelope = 0.35 + 0.65 * Math.sin((x / w) * Math.PI);
          const y =
            baseY +
            Math.sin(x * wave.freq + t * wave.speed) * wave.amp * envelope +
            Math.cos(x * wave.freq * 1.9 - t * wave.speed * 0.6) *
              (wave.amp * 0.35) *
              envelope;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = wave.lw;
        ctx.stroke();
      });

      if (!reduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
