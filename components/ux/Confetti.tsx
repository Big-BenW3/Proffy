"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#FDE047", "#BAE6FD", "#1F2937", "#FFFFFF", "#38BDF8", "#F9A8D4"];

interface Particle {
  x: number; y: number; vx: number; vy: number;
  s: number; r: number; vr: number; c: string; round: boolean;
}

const subs = new Set<(n: number) => void>();

export function fireConfetti(n = 80) {
  subs.forEach((f) => f(n));
}

export function ConfettiBurst({ fire, count = 90 }: { fire: number; count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const raf = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = (n: number) => {
      if (reduced) return;
      const cv = canvasRef.current;
      if (!cv) return;
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
      const ox = cv.width / 2;
      const oy = cv.height * 0.35;
      const ps: Particle[] = Array.from({ length: n }, () => ({
        x: ox + (Math.random() - 0.5) * 120,
        y: oy + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 8 - 2.5,
        s: 5 + Math.random() * 5,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        round: Math.random() > 0.6,
      }));
      const t0 = performance.now();
      const DUR = 1900;
      const tick = (t: number) => {
        const el = t - t0;
        ctx.clearRect(0, 0, cv.width, cv.height);
        ctx.globalAlpha = Math.max(0, 1 - el / DUR);
        ps.forEach((p) => {
          p.vy += 0.24; p.vx *= 0.99; p.vy *= 0.995;
          p.x += p.vx; p.y += p.vy; p.r += p.vr;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
          if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.s / 2, 0, 7); ctx.fill(); }
          else ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.66);
          ctx.restore();
        });
        ctx.globalAlpha = 1;
        if (el < DUR) raf.current = requestAnimationFrame(tick);
        else ctx.clearRect(0, 0, cv.width, cv.height);
      };
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(tick);
    };
    subs.add(run);
    return () => {
      subs.delete(run);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const prev = useRef(0);
  useEffect(() => {
    if (fire > prev.current) fireConfetti(count);
    prev.current = fire;
  }, [fire, count]);

  return <canvas ref={canvasRef} className="ux-confetti" aria-hidden="true" />;
}
