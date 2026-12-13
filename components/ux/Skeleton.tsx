"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function Skeleton({ className = "", lines }: { className?: string; lines?: number }) {
  if (lines !== undefined) {
    return (
      <div className={`ux-skel-group ${className}`} aria-hidden="true">
        {Array.from({ length: lines }).map((_, i) => (
          <span
            key={i}
            className="ux-skel"
            style={{ width: i === lines - 1 ? "62%" : "100%" }}
          />
        ))}
      </div>
    );
  }
  return <span className={`ux-skel ${className}`} aria-hidden="true" />;
}

const clampStagger = (n: number) => Math.max(30, Math.min(80, n));

export function Reveal({
  children,
  stagger = 60,
  className = "",
}: {
  children: ReactNode;
  stagger?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`ux-reveal${on ? " ux-reveal-on" : ""} ${className}`}
      style={{ transitionDelay: `${clampStagger(stagger)}ms` }}
    >
      {children}
    </div>
  );
}
