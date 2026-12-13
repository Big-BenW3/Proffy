"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/#sandbox", label: "Sandbox" },
  { href: "/learn/mathematics/mth-number-bases-modular", label: "Learn" },
  { href: "/dashboard", label: "Dashboard" },
];

function ChibiMark() {
  return (
    <span aria-hidden="true" className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full border-2 border-ink bg-lemon-300 sm:h-9 sm:w-9">
      <svg viewBox="0 0 40 40" width="22" height="22" className="sm:h-6 sm:w-6">
        <path d="M8 16 L6 5 L16 11 Z" fill="#FBBF24" stroke="#1F2937" strokeWidth="2" strokeLinejoin="round" />
        <path d="M32 16 L34 5 L24 11 Z" fill="#FBBF24" stroke="#1F2937" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="20" cy="23" r="13" fill="#FCD34D" stroke="#1F2937" strokeWidth="2.5" />
        <circle cx="15" cy="22" r="2.6" fill="#1F2937" />
        <circle cx="25" cy="22" r="2.6" fill="#1F2937" />
        <path d="M16 28 Q20 31 24 28" fill="none" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/**
 * Floating island pill nav. Under 640px the Sandbox/Learn/Dashboard links
 * collapse into a hamburger that morphs to X and opens a full-screen
 * overlay menu with staggered link entrance. The island itself stays
 * floating (w-max, capped to viewport width).
 */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the overlay on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock background scroll + close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open ]);

  return (
    <>
      <nav
        aria-label="Primary"
        className="mx-auto flex w-max max-w-[calc(100vw-2rem)] items-center gap-1 rounded-full border-2 border-ink bg-white/95 py-1.5 pl-2 pr-1.5 shadow-[0_8px_20px_-10px_rgba(31,41,55,0.5)] backdrop-blur sm:w-full sm:max-w-2xl sm:gap-2"
      >
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 rounded-full py-1 pl-1 pr-2 sm:pr-3"
          aria-label="Professor Whiskers home"
          onClick={() => setOpen(false)}
        >
          <ChibiMark />
          <span className="truncate whitespace-nowrap font-display text-base font-extrabold leading-none min-[400px]:text-lg">
            Professor Whiskers
          </span>
        </Link>
        <span className="mx-1 hidden h-6 w-0.5 flex-none rounded bg-sky-200 sm:block" aria-hidden="true" />
        {LINKS.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            className="hover-sky hidden flex-none rounded-full px-3 py-2 text-sm font-bold sm:block"
          >
            {l.label}
          </Link>
        ))}
        <span className="ml-auto flex-none sm:hidden" aria-hidden="true" />
        {/* Hamburger — mobile only, morphs to X */}
        <button
          type="button"
          className="flex h-11 w-11 flex-none items-center justify-center rounded-full border-2 border-ink bg-white sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" className="relative block h-4 w-5">
            <span
              className="burger-line absolute left-0 top-0 block h-0.5 w-5 rounded bg-ink"
              style={open ? { transform: "translateY(7px) rotate(45deg)" } : undefined}
            />
            <span
              className="burger-line absolute left-0 top-[7px] block h-0.5 w-5 rounded bg-ink"
              style={open ? { opacity: 0 } : undefined}
            />
            <span
              className="burger-line absolute left-0 top-[14px] block h-0.5 w-5 rounded bg-ink"
              style={open ? { transform: "translateY(-7px) rotate(-45deg)" } : undefined}
            />
          </span>
        </button>
        <Link
          href="/onboarding"
          className="btn-pill ml-auto min-h-[44px] flex-none bg-lemon-300 py-1.5 pl-4 text-sm text-ink sm:ml-auto"
          onClick={() => setOpen(false)}
        >
          Start
          <span className="btn-dot bg-white" aria-hidden="true">→</span>
        </Link>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="nav-overlay fixed inset-0 z-40 flex flex-col items-center justify-center gap-3 bg-sky-100/95 px-6 pb-[env(safe-area-inset-bottom)] pt-24 backdrop-blur sm:hidden"
        >
          {LINKS.map((l, i) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="menu-item btn-pill w-full max-w-xs justify-center bg-white text-lg"
              style={{ animationDelay: `${30 + i * 25}ms` }}
            >
              {l.label}
              <span className="btn-dot bg-lemon-300" aria-hidden="true">→</span>
            </Link>
          ))}
          <Link
            href="/onboarding"
            onClick={() => setOpen(false)}
            className="menu-item btn-pill w-full max-w-xs justify-center bg-lemon-300 text-lg text-ink"
            style={{ animationDelay: "105ms" }}
          >
            Start Learning
            <span className="btn-dot bg-white" aria-hidden="true">✦</span>
          </Link>
        </div>
      )}
    </>
  );
}
