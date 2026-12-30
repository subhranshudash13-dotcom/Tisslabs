"use client";

import { useEffect, useRef } from "react";

interface EcoNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hub: boolean;
  phase: number;
  color: string;
}

interface DataPacket {
  from: number;
  to: number;
  progress: number;
  speed: number;
  color: string;
}

const BRAND_COLORS = ["#013163", "#00527A", "#0284C7", "#00D4FF", "#31337C"];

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

/**
 * Mandatory full-screen living Ecosystem constellation animation fixed behind
 * the entire /ecosystem page. Features drifting interconnected nodes, pulsing
 * orbital hubs, soft atmospheric energy gradients, and traveling data packets
 * strictly in TIS Labs Brand Guidelines §3 colors.
 */
export function EcosystemMeshCanvas() {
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
    let mouseX = -9999;
    let mouseY = -9999;

    let nodes: EcoNode[] = [];
    let packets: DataPacket[] = [];

    const init = () => {
      const rand = mulberry32(2026);
      const count = Math.max(42, Math.min(82, Math.floor((width * height) / 17000)));
      nodes = Array.from({ length: count }, (_, i) => {
        const hub = i < 7;
        return {
          x: rand() * width,
          y: rand() * height,
          vx: (rand() - 0.5) * (hub ? 0.18 : 0.34),
          vy: (rand() - 0.5) * (hub ? 0.18 : 0.34),
          r: hub ? 5.2 + rand() * 2.4 : 2.1 + rand() * 2.2,
          hub,
          phase: rand() * Math.PI * 2,
          color: BRAND_COLORS[i % BRAND_COLORS.length],
        };
      });

      packets = Array.from({ length: 22 }, (_, i) => ({
        from: Math.floor(rand() * nodes.length),
        to: Math.floor(rand() * nodes.length),
        progress: rand(),
        speed: 0.005 + rand() * 0.008,
        color: i % 2 === 0 ? "#00D4FF" : "#0284C7",
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onPointerLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle drifting brand ambient halos across full screen
      const gx1 = width * (0.22 + 0.1 * Math.sin(time * 0.18));
      const gy1 = height * (0.28 + 0.08 * Math.cos(time * 0.14));
      const halo1 = ctx.createRadialGradient(gx1, gy1, 20, gx1, gy1, width * 0.42);
      halo1.addColorStop(0, "rgba(0, 212, 255, 0.11)");
      halo1.addColorStop(0.55, "rgba(2, 132, 199, 0.05)");
      halo1.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = halo1;
      ctx.fillRect(0, 0, width, height);

      const gx2 = width * (0.8 + 0.08 * Math.cos(time * 0.16));
      const gy2 = height * (0.72 + 0.1 * Math.sin(time * 0.15));
      const halo2 = ctx.createRadialGradient(gx2, gy2, 20, gx2, gy2, width * 0.45);
      halo2.addColorStop(0, "rgba(49, 51, 124, 0.11)");
      halo2.addColorStop(0.55, "rgba(1, 49, 99, 0.045)");
      halo2.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = halo2;
      ctx.fillRect(0, 0, width, height);

      // 2. Interconnected mesh edges
      const linkDist = Math.min(220, Math.max(150, width * 0.14));
      const linkSq = linkDist * linkDist;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkSq) {
            const strength = 1 - Math.sqrt(dSq) / linkDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = a.hub || b.hub ? "#0284C7" : "#013163";
            ctx.globalAlpha = strength * (a.hub || b.hub ? 0.34 : 0.16);
            ctx.lineWidth = a.hub || b.hub ? 1.25 : 0.85;
            ctx.stroke();
          }
        }
      }

      // 3. Soft interactive cursor links
      if (mouseX > 0 && mouseY > 0) {
        const cursorDist = 200;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dx = mouseX - n.x;
          const dy = mouseY - n.y;
          const d = Math.hypot(dx, dy);
          if (d < cursorDist) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = "#00D4FF";
            ctx.globalAlpha = (1 - d / cursorDist) * 0.32;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // 4. Traveling luminous data packets across active links
      for (const p of packets) {
        const a = nodes[p.from];
        const b = nodes[p.to];
        if (!a || !b || a === b) continue;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > linkDist * 1.45) {
          p.to = (p.to + 7) % nodes.length;
          p.progress = 0;
          continue;
        }
        const px = a.x + (b.x - a.x) * p.progress;
        const py = a.y + (b.y - a.y) * p.progress;

        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.2;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        ctx.fill();
      }

      // 5. Nodes & pulsing orbital ecosystem hubs
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = 0.5 + 0.5 * Math.sin(time * 1.8 + n.phase);

        if (n.hub) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 7 + pulse * 9, 0, Math.PI * 2);
          ctx.strokeStyle = "#0284C7";
          ctx.globalAlpha = 0.14 + pulse * 0.18;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 2.5, 0, Math.PI * 2);
          ctx.fillStyle = "#00D4FF";
          ctx.globalAlpha = 0.18;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.globalAlpha = n.hub ? 0.86 : 0.42 + pulse * 0.22;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const step = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;
      }
      for (const p of packets) {
        p.progress += p.speed;
        if (p.progress >= 1) {
          p.progress = 0;
          p.from = p.to;
          // Pick a nearby node for natural hop routing
          let bestIdx = (p.to + 1) % nodes.length;
          let bestD = Infinity;
          for (let k = 0; k < nodes.length; k++) {
            if (k === p.from) continue;
            const d = Math.hypot(nodes[k].x - nodes[p.from].x, nodes[k].y - nodes[p.from].y);
            if (d > 40 && d < bestD && d < 240) {
              bestD = d;
              bestIdx = k;
            }
          }
          p.to = bestIdx;
        }
      }
    };

    resize();
    render(0);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerleave", onPointerLeave);

    if (!prefersReducedMotion) {
      const tick = () => {
        t += 0.016;
        step();
        render(t);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none select-none fixed inset-0 z-0 h-screen w-screen"
    />
  );
}
