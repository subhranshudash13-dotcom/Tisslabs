"use client";

import { useEffect, useRef } from "react";

const STAGE_PALETTES = [
  // 01 Understand — Ocean Teal & Electric Cyan
  ["#00527A", "#0284C7", "#00D4FF", "#013163"],
  // 02 Architect — Deep Navy & Slate Violet
  ["#013163", "#1B1C5E", "#31337C", "#0284C7"],
  // 03 Build — Action Blue & Midnight Indigo
  ["#0284C7", "#00D4FF", "#1B1C5E", "#013163"],
  // 04 Manage — Ocean Teal & Deep Navy
  ["#013163", "#00527A", "#0284C7", "#00D4FF"],
  // 05 Optimize — Electric Cyan, Action Blue & Slate Violet
  ["#00D4FF", "#0284C7", "#31337C", "#013163"],
] as const;

interface DeliveryFlowCanvasProps {
  activeIndex: number;
}

/**
 * High-energy kinetic topographic wave-field canvas behind the Delivery Model section.
 * Renders flowing 3D-like contour ribbons, traveling cyan pulse crests, and soft aurora
 * glow that dynamically shift color & phase rhythm with the active delivery stage (01–05).
 */
export function DeliveryFlowCanvas({ activeIndex }: DeliveryFlowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef(activeIndex);

  useEffect(() => {
    stageRef.current = activeIndex;
  }, [activeIndex]);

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
    let smoothStage = stageRef.current;
    let targetMX = 0;
    let targetMY = 0;
    let smoothMX = 0;
    let smoothMY = 0;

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
      targetMX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      targetMY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    };

    const onPointerLeave = () => {
      targetMX = 0;
      targetMY = 0;
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const pal = STAGE_PALETTES[stageRef.current % STAGE_PALETTES.length];
      const stageShift = smoothStage * 0.65;

      // 1. Soft atmospheric aurora glows sweeping diagonally across the canvas
      const gx1 = width * (0.2 + 0.14 * Math.sin(time * 0.4 + stageShift));
      const gy1 = height * (0.28 + 0.1 * Math.cos(time * 0.35));
      const glow1 = ctx.createRadialGradient(gx1, gy1, 10, gx1, gy1, width * 0.42);
      glow1.addColorStop(0.0, "rgba(0, 212, 255, 0.14)");
      glow1.addColorStop(0.5, "rgba(2, 132, 199, 0.06)");
      glow1.addColorStop(1.0, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, width, height);

      const gx2 = width * (0.82 - 0.12 * Math.cos(time * 0.38 + stageShift));
      const gy2 = height * (0.76 - 0.1 * Math.sin(time * 0.42));
      const glow2 = ctx.createRadialGradient(gx2, gy2, 10, gx2, gy2, width * 0.44);
      glow2.addColorStop(0.0, "rgba(49, 51, 124, 0.13)");
      glow2.addColorStop(0.55, "rgba(1, 49, 99, 0.06)");
      glow2.addColorStop(1.0, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, width, height);

      // 2. Flowing 3D-like kinetic contour mesh ribbons spanning full width
      const lineCount = 24;
      const segments = Math.max(60, Math.min(110, Math.floor(width / 14)));
      const bandGrad = ctx.createLinearGradient(0, 0, width, height * 0.6);
      bandGrad.addColorStop(0.0, pal[0]);
      bandGrad.addColorStop(0.35, pal[1]);
      bandGrad.addColorStop(0.7, pal[2]);
      bandGrad.addColorStop(1.0, pal[3]);

      for (let l = 0; l < lineCount; l++) {
        const v = l / (lineCount - 1); // 0 → 1 top to bottom
        const baseY = height * (0.06 + v * 0.88);
        const depthFade = 0.25 + 0.75 * Math.sin(v * Math.PI);

        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const u = i / segments;
          const x = u * width;
          // Compound kinetic waves creating dramatic sculptural contour hills
          const w1 =
            Math.sin(u * Math.PI * 2.6 + time * 0.9 + v * 3.8 + stageShift) *
            (28 + smoothMY * 18);
          const w2 =
            Math.cos(u * Math.PI * 4.4 - time * 0.72 + v * 2.2 - smoothMX * 1.4) *
            14;
          const w3 =
            Math.sin(u * Math.PI * 1.4 + time * 0.45 - v * 5.0) * 18;
          const y = baseY + (w1 + w2 + w3) * (0.62 + 0.52 * depthFade);

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = bandGrad;
        ctx.lineWidth = l % 4 === 0 ? 1.55 : 0.95;
        ctx.globalAlpha = depthFade * (l % 4 === 0 ? 0.34 : 0.18);
        ctx.stroke();

        // Crisp traveling Electric Cyan energy crest gliding along every 3rd contour line
        if (l % 3 === 0) {
          const pulseU = (time * 0.14 + l * 0.17) % 1;
          const px = pulseU * width;
          const w1 =
            Math.sin(pulseU * Math.PI * 2.6 + time * 0.9 + v * 3.8 + stageShift) *
            (28 + smoothMY * 18);
          const w2 =
            Math.cos(pulseU * Math.PI * 4.4 - time * 0.72 + v * 2.2 - smoothMX * 1.4) *
            14;
          const w3 =
            Math.sin(pulseU * Math.PI * 1.4 + time * 0.45 - v * 5.0) * 18;
          const py = baseY + (w1 + w2 + w3) * (0.62 + 0.52 * depthFade);

          ctx.beginPath();
          ctx.arc(px, py, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = "#00D4FF";
          ctx.globalAlpha = 0.2 * depthFade;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 2.1, 0, Math.PI * 2);
          ctx.fillStyle = pal[l % pal.length];
          ctx.globalAlpha = 0.78 * depthFade;
          ctx.fill();
        }
      }

      // 3. Diagonal sweeping specular highlight ribbon across right background
      ctx.globalAlpha = 1;
      const shimmerGrad = ctx.createLinearGradient(0, height, width, 0);
      shimmerGrad.addColorStop(0.0, "rgba(255,255,255,0)");
      shimmerGrad.addColorStop(0.45, "rgba(0,212,255,0.08)");
      shimmerGrad.addColorStop(0.55, "rgba(255,255,255,0.18)");
      shimmerGrad.addColorStop(1.0, "rgba(255,255,255,0)");
      ctx.fillStyle = shimmerGrad;
      ctx.fillRect(0, 0, width, height);
    };

    resize();
    render(0);

    const parent = canvas.parentElement;
    window.addEventListener("resize", resize);
    parent?.addEventListener("pointermove", onPointerMove);
    parent?.addEventListener("pointerleave", onPointerLeave);

    if (!prefersReducedMotion) {
      const tick = () => {
        t += 0.015;
        smoothStage += (stageRef.current - smoothStage) * 0.06;
        smoothMX += (targetMX - smoothMX) * 0.05;
        smoothMY += (targetMY - smoothMY) * 0.05;
        render(t);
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
