"use client";

import { useEffect, useRef } from "react";

interface Cell {
  x: number;
  y: number;
  seed: number;
  sparkleSpeed: number;
  tint: 0 | 1 | 2 | 3;
  bandOffset: number;
}

const PALETTE: readonly string[] = [
  "37, 99, 235",   // cobalt #2563eb
  "14, 165, 233",  // sky #0ea5e9
  "59, 107, 246",  // electric royal #3b6bf6
  "56, 189, 248",  // light sky #38bdf8
];

const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
};

/**
 * Pixelated extraction shimmer overlay for the frosted glass footer card.
 * A subtle square-pixel lattice continuously breathes, sweeps with a diagonal
 * extraction beam (cells ignite, subtly detach/lift, and dissolve into micro-glints),
 * and reacts softly to pointer movement. Automatically pauses when offscreen.
 */
export function PixelExtractionShimmer({
  cellSize = 6,
  gap = 3,
  className = "",
}: {
  cellSize?: number;
  gap?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const host = canvas.parentElement;
    if (!host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pitch = cellSize + gap;
    let W = 0;
    let H = 0;
    let cells: Cell[] = [];
    let raf = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false, energy: 0 };

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = host.clientWidth;
      H = host.clientHeight;
      if (!W || !H) return;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cells = [];
      const cols = Math.ceil(W / pitch) + 1;
      const rows = Math.ceil(H / pitch) + 1;
      const offX = (W - cols * pitch + gap) / 2;
      const offY = (H - rows * pitch + gap) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const seed = hash(c + 1, r + 1);
          const tintRoll = hash(c * 3 + 7, r * 5 + 11);
          const tint: 0 | 1 | 2 | 3 =
            tintRoll < 0.34 ? 0 : tintRoll < 0.64 ? 1 : tintRoll < 0.86 ? 2 : 3;
          cells.push({
            x: offX + c * pitch,
            y: offY + r * pitch,
            seed,
            sparkleSpeed: 0.7 + hash(c + 19, r + 31) * 1.4,
            tint,
            // Slight jagged per-row/cell offset so the extraction edge reads truly pixelated
            bandOffset: (seed - 0.5) * 64,
          });
        }
      }
    };

    const renderFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, W, H);
      if (!W || !H) return;

      const t = timeMs * 0.001;
      // Smooth continuous extraction sweep left-to-right across the card every 5.6s
      const cycle = 5.6;
      const progress = reduced ? 0.62 : (t % cycle) / cycle;
      // Sweeps well past both edges so there is a clean calm breath between waves
      const sweepWidth = W + H * 0.45 + 360;
      const frontX = -180 + progress * sweepWidth;

      // Smooth pointer energy ramp
      const targetEnergy = pointer.active && !reduced ? 1 : 0;
      pointer.energy += (targetEnergy - pointer.energy) * 0.08;

      const half = cellSize / 2;
      const cxMid = W * 0.5;
      const cyMid = H * 0.5;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const px = cell.x + half;
        const py = cell.y + half;

        // Edge bias: keeps center text ultra-crisp while letting perimeter pixels shine
        const nx = (px - cxMid) / Math.max(cxMid, 1);
        const ny = (py - cyMid) / Math.max(cyMid, 1);
        const edgeBoost = 0.58 + Math.min(1, nx * nx * 0.55 + ny * ny * 0.65) * 0.62;

        // Diagonal pixelated coordinate for the extraction front
        const diag = px + py * 0.34 + cell.bandOffset;
        const delta = frontX - diag; // > 0 means behind the front (extracting zone), < 0 means ahead

        // Ambient faint architectural lattice + gentle random pixel breath
        let alpha = 0.036 * edgeBoost;
        if (!reduced) {
          const twinkle = Math.sin(t * cell.sparkleSpeed * 1.9 + cell.seed * 42);
          if (twinkle > 0.84) {
            alpha += ((twinkle - 0.84) / 0.16) * 0.16 * edgeBoost;
          }
        }

        let liftY = 0;
        let scale = 1;
        let sparkBright = false;

        // Extraction beam leading edge (bright pixelated ignition)
        if (delta >= -36 && delta <= 30) {
          const dist = Math.abs(delta + 3) / 33;
          const beam = (1 - dist) * (1 - dist);
          // Stepped pixel mask so individual cells pop at staggered moments
          const gate = cell.seed > 0.2 ? 1 : 0.42;
          const flicker = reduced
            ? 1
            : 0.7 + 0.3 * Math.sin(t * 14 + cell.seed * 90);
          alpha = Math.max(alpha, beam * 0.36 * gate * flicker * edgeBoost);
          if (beam > 0.7 && cell.seed > 0.74) {
            sparkBright = true;
          }
          liftY = -beam * 1.8;
        } else if (delta > 30 && delta <= 190) {
          // Dissolving extraction tail: pixels detach upward and shrink out
          const tail = 1 - (delta - 30) / 160;
          const threshold = 1 - tail * 0.84;
          if (cell.seed > threshold * 0.9) {
            const flicker = reduced
              ? 0.78
              : 0.48 + 0.52 * Math.sin(t * (7 + cell.sparkleSpeed * 4) + cell.seed * 120);
            const strength = tail * tail * flicker;
            alpha = Math.max(alpha, strength * 0.3 * edgeBoost);
            liftY = -(1 - tail) * 7.5 * cell.seed;
            scale = 0.5 + tail * 0.5;
          }
        }

        // Subtle interactive hover extraction ripple
        if (pointer.energy > 0.01) {
          const dx = px - pointer.x;
          const dy = py - pointer.y;
          const d = Math.hypot(dx, dy);
          const radius = 128;
          if (d < radius) {
            const prox = (1 - d / radius) * pointer.energy;
            const pStrength = prox * prox;
            const pulse = 0.72 + 0.28 * Math.sin(t * 9 + cell.seed * 55);
            alpha = Math.max(alpha, pStrength * 0.36 * pulse);
            liftY -= pStrength * 3.5 * (0.4 + cell.seed * 0.6);
            scale = Math.max(0.5, scale - pStrength * 0.14 * (cell.seed > 0.5 ? 1 : -0.8));
          }
        }

        if (alpha < 0.008) continue;

        const drawSize = cellSize * scale;
        const inset = (cellSize - drawSize) / 2;
        const rgb = sparkBright ? "14, 165, 233" : PALETTE[cell.tint];
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.48, alpha).toFixed(3)})`;
        ctx.fillRect(cell.x + inset, cell.y + inset + liftY, drawSize, drawSize);
      }
    };

    const tick = (now: number) => {
      if (!visible || reduced) return;
      renderFrame(now);
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    build();
    renderFrame(performance.now());

    const io = new IntersectionObserver(
      (entries) => {
        const isIn = entries.some((entry) => entry.isIntersecting);
        visible = isIn;
        if (isIn && !reduced) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.01 },
    );
    io.observe(host);

    const ro = new ResizeObserver(() => {
      build();
      if (reduced || !visible) renderFrame(performance.now());
    });
    ro.observe(host);

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [cellSize, gap]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 ${className}`}
    />
  );
}
