"use client";

import { useEffect, useRef } from "react";

interface NodeCell {
  x: number;
  y: number;
  col: number;
  row: number;
  phase: number;
  speed: number;
  tier: number; // 0 = base, 1 = mid, 2 = peak
}

/**
 * Architectural HPC Node Matrix Canvas — Vercel / Stripe inspired.
 * Renders a crisp, calm grid of micro-compute nodes representing a
 * 1,300-node petascale fabric with subtle travelling compute waves
 * and responsive pointer illumination.
 */
export function HpcClusterCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cells: NodeCell[] = [];
    let rafId = 0;
    let pointerX = -9999;
    let pointerY = -9999;

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cells = [];
      const spacing = width < 640 ? 22 : 24;
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const hash = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
          const rand = hash - Math.floor(hash);
          cells.push({
            x: c * spacing + spacing * 0.5,
            y: r * spacing + spacing * 0.5,
            col: c,
            row: r,
            phase: rand * Math.PI * 2,
            speed: 0.45 + rand * 0.75,
            tier: rand > 0.9 ? 2 : rand > 0.72 ? 1 : 0,
          });
        }
      }
    };

    const draw = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Travelling diagonal petascale compute wave front
      const sweepPos = ((t * 0.16) % 1.6) - 0.3;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const nx = cell.x / Math.max(1, width);
        const ny = cell.y / Math.max(1, height);

        // Bias visibility stronger toward the right and bottom-right so left text breathes cleanly
        const fieldMask = Math.max(
          0,
          Math.min(1, (nx - 0.12) * 1.15) * (0.45 + 0.55 * (1 - Math.abs(ny - 0.5) * 1.1))
        );
        if (fieldMask < 0.04) continue;

        const diag = nx * 0.75 + ny * 0.25;
        const wave = Math.max(0, 1 - Math.abs(diag - sweepPos) * 5.2);
        const pulse = prefersReduced
          ? 0.3
          : 0.5 + 0.5 * Math.sin(t * cell.speed + cell.phase);

        // Interactive cursor proximity illumination
        const dx = cell.x - pointerX;
        const dy = cell.y - pointerY;
        const distSq = dx * dx + dy * dy;
        const pointerGlow =
          distSq < 180 * 180 ? Math.pow(1 - Math.sqrt(distSq) / 180, 2) : 0;

        const intensity = Math.min(
          1,
          fieldMask *
            (0.14 +
              pulse * (cell.tier === 2 ? 0.34 : cell.tier === 1 ? 0.2 : 0.09) +
              wave * 0.42 +
              pointerGlow * 0.85)
        );

        const isCyan =
          pointerGlow > 0.22 || wave > 0.45 || (cell.tier === 2 && pulse > 0.72);
        const size =
          pointerGlow > 0.15
            ? 3.2
            : wave > 0.4
              ? 2.6
              : cell.tier === 2
                ? 2.4
                : 1.8;

        ctx.fillStyle = isCyan
          ? `rgba(0, 212, 255, ${(intensity * 0.85).toFixed(3)})`
          : cell.tier === 1
            ? `rgba(2, 132, 199, ${(intensity * 0.75).toFixed(3)})`
            : `rgba(148, 163, 184, ${(intensity * 0.42).toFixed(3)})`;

        // Crisp architectural square micro-nodes (zero circles for HPC rack precision)
        ctx.fillRect(
          cell.x - size * 0.5,
          cell.y - size * 0.5,
          size,
          size
        );
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const handleLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const ro = new ResizeObserver(() => {
      buildGrid();
      if (prefersReduced) draw(0);
    });

    buildGrid();
    ro.observe(canvas);
    window.addEventListener("pointermove", handleMove, { passive: true });
    canvas.addEventListener("pointerleave", handleLeave, { passive: true });

    if (prefersReduced) {
      draw(0);
    } else {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", handleMove);
      canvas.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  );
}
