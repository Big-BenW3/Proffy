"use client";

import { useEffect, useId, useRef, useState } from "react";

export interface MorphOption {
  value: string;
  label: string;
}

export function DropdownMorph({
  value,
  options,
  onChange,
  label,
}: {
  value: string;
  options: MorphOption[] | readonly MorphOption[];
  onChange: (v: string) => void;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const listId = useId();
  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open ]);

  return (
    <div ref={rootRef} className="ux-dd">
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
        className={`ux-dd-btn${open ? " ux-dd-btn-open" : ""}`}
      >
        <span className="ux-dd-value">{current?.label}</span>
        <svg
          viewBox="0 0 12 12"
          width="12"
          height="12"
          aria-hidden="true"
          className={`ux-dd-arrow${open ? " ux-dd-arrow-open" : ""}`}
        >
          <path
            d="M2 4 6 8 10 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div
        role="listbox"
        aria-label={label}
        id={listId}
        aria-hidden={!open}
        className={`ux-dd-panel${open ? " ux-dd-open" : ""}`}
      >
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="option"
            aria-selected={o.value === value}
            tabIndex={open ? 0 : -1}
            className={`ux-dd-opt${o.value === value ? " ux-dd-opt-sel" : ""}`}
            onClick={() => {
              onChange(o.value);
              setOpen(false);
              btnRef.current?.focus();
            }}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
