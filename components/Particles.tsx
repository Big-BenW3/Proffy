"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** number of sparkles; default ~60 */
  count?: number;
  className?: string;
};

/**
 * Lightweight canvas particles: floating sparkles in sky/lemon hues.
 * DPR-aware, pauses when tab hidden, fully disabled under
 * prefers-reduced-motion. Renders behind content (pointer-events-none).
 */
export default function Particles({ count = 60, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = {
      x: number; y: number; r: number;
      vx: number; vy: number; a: number;
      hue: number; tw: number; ph: number;
    };
    let parts: P[] = [];

    const HUES = [48, 52, 199, 205, 45, 190]; // lemon + sky tints

    const seed = () => {
      // Small screens (<640px): cap at 30 particles for low-data mobile.
      const small = window.innerWidth < 640;
      const n = small ? Math.min(count, 30) : count;
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.08 - Math.random() * 0.28,
        a: 0.25 + Math.random() * 0.45,
        hue: HUES[Math.floor(Math.random() * HUES.length)],
        tw: 1.4 + Math.random() * 2.4,
        ph: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    let t = 0;
    const tick = () => {
      t += 1 / 60;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
        if (p.x < -8) p.x = w + 8;
        if (p.x > w + 8) p.x = -8;
        const twinkle = 0.55 + 0.45 * Math.sin(t * p.tw + p.ph);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 95%, 68%, ${(p.a * twinkle).toFixed(3)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(tick);
    };

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [count]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
