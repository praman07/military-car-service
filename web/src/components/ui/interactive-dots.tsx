"use client";

import { useEffect, useRef } from "react";

interface Dot {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

/**
 * Interactive canvas dot grid: physically manipulates the existing dots
 * (gentle magnetic push, scale-up, and color brighten) near the pointer,
 * springing smoothly back to rest. Zero fake spotlight overlay.
 */
export function InteractiveDots({
  spacing = 22,
  className = "",
}: {
  spacing?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let W = 0;
    let H = 0;
    let raf = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const build = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = parent.clientWidth;
      H = parent.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(W / spacing) + 1;
      const rows = Math.ceil(H / spacing) + 1;
      const offX = (W - (cols - 1) * spacing) / 2;
      const offY = (H - (rows - 1) * spacing) / 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offX + c * spacing;
          const oy = offY + r * spacing;
          dots.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0 });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const radius = 150;
      const spring = 0.09;
      const damp = 0.78;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let prox = 0;

        if (!reduced && mouse.active) {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.01) {
            prox = 1 - dist / radius;
            const force = prox * prox * 3.8;
            d.vx += (dx / dist) * force;
            d.vy += (dy / dist) * force;
          }
        }

        // Spring back to origin
        d.vx += (d.ox - d.x) * spring;
        d.vy += (d.oy - d.y) * spring;
        d.vx *= damp;
        d.vy *= damp;
        d.x += d.vx;
        d.y += d.vy;

        // Subtle fade at very top so it blends cleanly from the hero
        const topFade = Math.min(1, Math.max(0, (d.oy - 20) / 140));
        const r = 1.15 + prox * 1.45;
        const alpha = (0.22 + prox * 0.68) * topFade;

        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(18, 122, 224, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    const host = canvas.parentElement!;
    build();
    raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(build);
    ro.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [spacing]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
}
