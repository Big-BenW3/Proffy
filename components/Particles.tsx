"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  z: number;
  speed: number;
  tw: number;
  hue: number;
};

const STAR_COLORS = ["253, 224, 71", "186, 230, 253", "31, 41, 55", "249, 168, 212", "167, 243, 208"];

function reducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Proffy hero 3D background — perspective depth field.
 * Layer 1: three drifting gradient orbs (lemon / sky / pink) for atmosphere.
 * Layer 2: a warp starfield projected in perspective (z-depth → scale),
 * drifting toward the viewer with twinkle + mouse parallax by depth.
 * Pure canvas, zero deps. Static single frame under reduced-motion.
 */
export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;
    const still = reducedMotion();
    const small = window.innerWidth < 640;
    const COUNT = small ? 45 : 130;
    const FOCAL = 420;

    const seed = () => {
      stars = Array.from({ length: COUNT }, () => ({
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
        z: Math.random(),
        speed: 0.0016 + Math.random() * 0.004,
        tw: Math.random() * Math.PI * 2,
        hue: Math.floor(Math.random() * STAR_COLORS.length),
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width * dpr));
      h = Math.max(1, Math.floor(rect.height * dpr));
      canvas.width = w;
      canvas.height = h;
    };

    const onMouse = (e: PointerEvent) => {
      tmx = (e.clientX / window.innerWidth - 0.5) * 2;
      tmy = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const drawOrbs = (t: number) => {
      const orbs = [
        { x: 0.18 + Math.sin(t * 0.11) * 0.03, y: 0.3 + Math.cos(t * 0.09) * 0.04, r: 0.42, c: "253, 224, 71", a: 0.5 },
        { x: 0.85 + Math.cos(t * 0.08) * 0.03, y: 0.65 + Math.sin(t * 0.1) * 0.04, r: 0.46, c: "186, 230, 253", a: 0.65 },
        { x: 0.6 + Math.sin(t * 0.07 + 2) * 0.04, y: 0.12 + Math.cos(t * 0.12 + 1) * 0.03, r: 0.34, c: "249, 168, 212", a: 0.4 },
      ];
      for (const o of orbs) {
        const ox = (o.x * w + mx * 26 * o.r) | 0;
        const oy = (o.y * h + my * 26 * o.r) | 0;
        const orad = Math.max(w, h) * o.r;
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, orad);
        g.addColorStop(0, `rgba(${o.c}, ${o.a})`);
        g.addColorStop(1, `rgba(${o.c}, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(ox - orad, oy - orad, orad * 2, orad * 2);
      }
    };

    const drawStars = (t: number) => {
      const cx = w / 2 + mx * 30;
      const cy = h / 2 + my * 30;
      for (const s of stars) {
        if (!still) {
          s.z -= s.speed;
          if (s.z <= 0.02) {
            s.z = 1;
            s.x = (Math.random() - 0.5) * 2;
            s.y = (Math.random() - 0.5) * 2;
          }
          s.tw += 0.05;
        }
        // Perspective projection: nearer (small z) => larger + brighter.
        const scale = FOCAL / (s.z * FOCAL + 40);
        const px = cx + s.x * scale * w * 0.5 + mx * (1 - s.z) * 46;
        const py = cy + s.y * scale * h * 0.5 + my * (1 - s.z) * 46;
        if (px < -20 || px > w + 20 || py < -20 || py > h + 20) continue;
        const r = Math.max(0.6, scale * 2.1);
        const alpha = Math.min(0.9, (1 - s.z) * 0.75 + 0.12) * (0.65 + 0.35 * Math.sin(s.tw));
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${STAR_COLORS[s.hue]}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const frame = (tms: number) => {
      const t = tms / 1000;
      mx += (tmx - mx) * 0.06;
      my += (tmy - my) * 0.06;
      ctx.clearRect(0, 0, w, h);
      drawOrbs(t);
      drawStars(t);
      if (!still && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!still) raf = requestAnimationFrame(frame);
    };

    seed();
    resize();
    frame(0);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMouse, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMouse);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
