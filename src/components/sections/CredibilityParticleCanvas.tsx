"use client";

import { useEffect, useRef } from "react";

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
  colorIdx: number;
}

interface FloatingSpark {
  angle: number;
  radiusMul: number;
  yOff: number;
  speed: number;
  size: number;
  phase: number;
  colorIdx: number;
}

const STAT_PALETTES = [
  // 0: 16+ years — Bold Deep Navy, Action Blue, Electric Cyan, Midnight Indigo
  ["#013163", "#0284C7", "#00D4FF", "#1B1C5E"],
  // 1: 1,300 HPC nodes — Rich Ocean Teal, Electric Cyan, Action Blue, Deep Navy
  ["#00527A", "#00D4FF", "#0284C7", "#013163"],
  // 2: 11 PF compute — Deep Midnight Indigo, Slate Violet, Action Blue, Electric Cyan
  ["#1B1C5E", "#31337C", "#0284C7", "#00D4FF"],
  // 3: 7+ office locations — Balanced Deep Navy, Ocean Teal, Slate Violet, Electric Cyan
  ["#013163", "#00527A", "#31337C", "#00D4FF"],
] as const;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildSpherePoints(count: number): SpherePoint[] {
  const rand = mulberry32(90210);
  const pts: SpherePoint[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const shell = 0.84 + rand() * 0.28;
    pts.push({
      x: Math.cos(theta) * r * shell,
      y: y * shell,
      z: Math.sin(theta) * r * shell,
      size: 1.4 + rand() * 2.5,
      phase: rand() * Math.PI * 2,
      colorIdx: Math.floor(rand() * 4),
    });
  }
  return pts;
}

function buildSparks(count: number): FloatingSpark[] {
  const rand = mulberry32(1337);
  const sparks: FloatingSpark[] = [];
  for (let i = 0; i < count; i++) {
    sparks.push({
      angle: rand() * Math.PI * 2,
      radiusMul: 1.05 + rand() * 0.72,
      yOff: (rand() - 0.5) * 1.9,
      speed: 0.24 + rand() * 0.5,
      size: 1.4 + rand() * 2.8,
      phase: rand() * Math.PI * 2,
      colorIdx: Math.floor(rand() * 4),
    });
  }
  return sparks;
}

const SPHERE_POINTS = buildSpherePoints(340);
const FLOATING_SPARKS = buildSparks(82);

interface CredibilityParticleCanvasProps {
  activeIndex: number;
}

/**
 * Full-bleed floating bioluminescent particle wave + 3D connected neural sphere.
 * Spans freely across the Credibility section with bold TIS Labs brand contrast,
 * rich glowing nodes, traveling data pulses, and gentle levitation.
 */
export function CredibilityParticleCanvas({
  activeIndex,
}: CredibilityParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeIdxRef = useRef(activeIndex);

  useEffect(() => {
    activeIdxRef.current = activeIndex;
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
      const palette = STAT_PALETTES[activeIdxRef.current % STAT_PALETTES.length];
      const isMobile = width < 768;

      // Center sphere on right half on desktop; lower-center on mobile
      const floatY = Math.sin(time * 0.85) * 14;
      const cx = (isMobile ? width * 0.5 : width * 0.74) + smoothMX * 26;
      const cy = (isMobile ? height * 0.72 : height * 0.5) + floatY + smoothMY * 16;
      const radius = isMobile
        ? Math.min(width * 0.34, height * 0.28)
        : Math.min(width * 0.19, height * 0.42);

      // 1. Richer multi-stop ambient glow behind the floating sphere
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.08,
        cx,
        cy,
        radius * 1.78
      );
      halo.addColorStop(0.0, "rgba(0, 212, 255, 0.28)");
      halo.addColorStop(0.35, "rgba(2, 132, 199, 0.16)");
      halo.addColorStop(0.68, "rgba(49, 51, 124, 0.07)");
      halo.addColorStop(1.0, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // 2. Bold full-width flowing dotted particle wave streams sweeping across the canvas
      const streamCount = isMobile ? 18 : 34;
      const dotsPerStream = isMobile ? 38 : 68;
      const startX = isMobile ? -20 : width * 0.2;
      const endX = width + 30;
      const spanX = Math.max(200, endX - startX);

      for (let s = 0; s < streamCount; s++) {
        const sv = (s / (streamCount - 1)) * 2 - 1; // -1 to +1
        const streamColor = palette[s % palette.length];

        // Flowing silky guide line
        ctx.beginPath();
        for (let d = 0; d <= dotsPerStream; d++) {
          const u = d / dotsPerStream;
          const x = startX + u * spanX;
          // Pinch gently near the sphere X position so streams feel magnetically pulled through it
          const distToCore = Math.abs(x - cx) / Math.max(1, radius * 2.2);
          const pinch = 0.62 + 0.52 * Math.min(1, distToCore);
          const spread = radius * 1.28 * pinch;
          const baseY = cy + sv * spread;
          const wave =
            Math.sin(u * 6.4 - time * 1.25 + s * 0.34) * (20 + 12 * (1 - Math.abs(sv) * 0.5)) +
            Math.sin(u * 12.2 + time * 0.8 + s * 0.62) * 7.5;
          const y = baseY + wave;

          if (d === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = streamColor;
        ctx.globalAlpha = 0.17 + 0.11 * (1 - Math.abs(sv));
        ctx.lineWidth = 1.15;
        ctx.stroke();

        // Crisp luminous particle dots along each wave stream
        for (let d = 0; d < dotsPerStream; d++) {
          const u = d / dotsPerStream;
          // Smooth fade in from left (leaving copy crisp) and fade out past right edge
          const leftFade = Math.min(1, u / 0.24);
          const rightFade = Math.min(1, (1 - u) / 0.08);
          const env = leftFade * rightFade;
          if (env < 0.06) continue;

          const x = startX + u * spanX;
          const distToCore = Math.abs(x - cx) / Math.max(1, radius * 2.2);
          const pinch = 0.62 + 0.52 * Math.min(1, distToCore);
          const spread = radius * 1.28 * pinch;
          const baseY = cy + sv * spread;
          const wave =
            Math.sin(u * 6.4 - time * 1.25 + s * 0.34) * (20 + 12 * (1 - Math.abs(sv) * 0.5)) +
            Math.sin(u * 12.2 + time * 0.8 + s * 0.62) * 7.5;
          const y = baseY + wave;

          // Strong traveling Electric Cyan data pulses
          const pulse = Math.pow(
            Math.max(0, Math.sin(u * 7.5 - time * 2.6 + s * 1.05)),
            7
          );
          const dotSize = (1.15 + env * 1.05 + pulse * 2.45) * (isMobile ? 0.8 : 1);

          if (pulse > 0.62) {
            ctx.beginPath();
            ctx.arc(x, y, dotSize * 2.3, 0, Math.PI * 2);
            ctx.fillStyle = "#00D4FF";
            ctx.globalAlpha = 0.24 * pulse * env;
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(x, y, dotSize, 0, Math.PI * 2);
          ctx.fillStyle = pulse > 0.48 ? "#00D4FF" : streamColor;
          ctx.globalAlpha = Math.min(
            0.96,
            (0.32 + env * 0.42 + pulse * 0.55) * (1 - Math.abs(sv) * 0.22)
          );
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // 3. Project 3D rotating neural particle sphere
      const rotY = time * 0.28 + smoothMX * 0.72;
      const rotX = 0.24 + Math.sin(time * 0.36) * 0.12 + smoothMY * 0.45;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected: Array<{
        x: number;
        y: number;
        z: number;
        size: number;
        color: string;
        pulse: number;
      }> = [];

      for (let i = 0; i < SPHERE_POINTS.length; i++) {
        const p = SPHERE_POINTS[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const depth = (z2 + 1.25) / 2.25;
        const persp = 0.84 + depth * 0.34;
        const pulse = 0.5 + 0.5 * Math.sin(time * 2.1 + p.phase);

        projected.push({
          x: cx + x1 * radius * persp,
          y: cy + y2 * radius * persp,
          z: depth,
          size: p.size * (0.68 + depth * 0.88) * (0.9 + pulse * 0.28),
          color: palette[p.colorIdx],
          pulse,
        });
      }

      // 4. Bold neural constellation mesh lines
      const maxLinkDist = radius * 0.4;
      const maxLinkSq = maxLinkDist * maxLinkDist;
      ctx.lineWidth = 1.05;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.z < 0.3) continue;
        for (let j = i + 1; j < projected.length; j += 2) {
          const b = projected[j];
          if (b.z < 0.3) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxLinkSq) {
            const closeness = 1 - Math.sqrt(dSq) / maxLinkDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = a.color;
            ctx.globalAlpha = closeness * Math.min(a.z, b.z) * 0.48;
            ctx.stroke();
          }
        }
      }

      // 5. Render depth-sorted glowing sphere nodes (back → front)
      projected.sort((a, b) => a.z - b.z);
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (p.z > 0.65 && p.pulse > 0.52) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = p.color === "#013163" ? "#0284C7" : "#00D4FF";
          ctx.globalAlpha = 0.22 * p.pulse;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.28 + p.z * 0.72;
        ctx.fill();
      }

      // 6. Expanding orbital sparks floating freely around the sphere
      for (let i = 0; i < FLOATING_SPARKS.length; i++) {
        const sp = FLOATING_SPARKS[i];
        const ang = sp.angle + time * sp.speed * 0.38;
        const sx = cx + Math.cos(ang) * radius * sp.radiusMul;
        const sy =
          cy +
          sp.yOff * radius * 0.78 +
          Math.sin(time * sp.speed + sp.phase) * 18;
        const alpha = 0.35 + 0.6 * (0.5 + 0.5 * Math.sin(time * 1.6 + sp.phase));
        const col = palette[sp.colorIdx];

        if (alpha > 0.65) {
          ctx.beginPath();
          ctx.arc(sx, sy, sp.size * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.globalAlpha = 0.16 * alpha;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(sx, sy, sp.size, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    resize();
    render(0);

    const parent = canvas.parentElement;
    window.addEventListener("resize", resize);
    parent?.addEventListener("pointermove", onPointerMove);
    parent?.addEventListener("pointerleave", onPointerLeave);

    if (!prefersReducedMotion) {
      const tick = () => {
        t += 0.017;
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
