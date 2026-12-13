"use client";

import { useEffect, useState } from "react";

export type ToastKind = "success" | "error" | "info";
export interface ToastItem {
  id: number;
  kind: ToastKind;
  title: string;
  body?: string;
}

let seq = 0;
type ToastEvent = { type: "push"; item: ToastItem } | { type: "dismiss"; id: number };
type Listener = (e: ToastEvent) => void;
const listeners = new Set<Listener>();

function emit(e: ToastEvent) {
  listeners.forEach((l) => l(e));
}

function push(kind: ToastKind, title: string, body?: string): number {
  const item: ToastItem = { id: ++seq, kind, title, body };
  emit({ type: "push", item });
  return item.id;
}

export function dismissToast(id: number) {
  emit({ type: "dismiss", id });
}

export const toast = {
  success: (title: string, body?: string) => push("success", title, body),
  error: (title: string, body?: string) => push("error", title, body),
  info: (title: string, body?: string) => push("info", title, body),
};

const AUTO_MS = 4000;
const EXIT_MS = 200;

function ToastIcon({ kind }: { kind: ToastKind }) {
  if (kind === "success") {
    return (
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="8.5" fill="#DCFCE7" stroke="#1F2937" strokeWidth="1.8" />
        <path d="M6.5 10.2 8.8 12.5 13.5 7.5" fill="none" stroke="#166534" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "error") {
    return (
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <path d="M10 2.5 18 16.5H2Z" fill="#FEE2E2" stroke="#1F2937" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="10" y1="7.5" x2="10" y2="11.5" stroke="#991B1B" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="10" cy="14" r="1.2" fill="#991B1B" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5" fill="#E0F2FE" stroke="#1F2937" strokeWidth="1.8" />
      <line x1="10" y1="9" x2="10" y2="14" stroke="#075985" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="10" cy="6.2" r="1.2" fill="#075985" />
    </svg>
  );
}

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);
  const [leaving, setLeaving] = useState<number[]>([]);

  useEffect(() => {
    const timers = new Map<number, number>();
    const beginLeave = (id: number) => {
      setLeaving((s) => (s.includes(id) ? s : [...s, id]));
      window.setTimeout(() => {
        setItems((v) => v.filter((t) => t.id !== id));
        setLeaving((s) => s.filter((x) => x !== id));
        timers.delete(id);
      }, EXIT_MS);
    };
    const onEvent = (e: ToastEvent) => {
      if (e.type === "push") {
        setItems((v) => [...v.slice(-3), e.item]);
        const t = window.setTimeout(() => beginLeave(e.item.id), AUTO_MS);
        timers.set(e.item.id, t);
      } else {
        const t = timers.get(e.id);
        if (t !== undefined) {
          window.clearTimeout(t);
          timers.delete(e.id);
        }
        beginLeave(e.id);
      }
    };
    listeners.add(onEvent);
    return () => {
      listeners.delete(onEvent);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="ux-toaster" role="region" aria-live="polite" aria-label="Notifications">
      {items.map((t) => (
        <div
          key={t.id}
          role={t.kind === "error" ? "alert" : "status"}
          className={`ux-toast ux-toast-${t.kind}${leaving.includes(t.id) ? " ux-toast-leave" : ""}`}
        >
          <span className="ux-toast-icon" aria-hidden="true">
            <ToastIcon kind={t.kind} />
          </span>
          <div className="ux-toast-text">
            <p className="ux-toast-title">{t.title}</p>
            {t.body ? <p className="ux-toast-body">{t.body}</p> : null}
          </div>
          <button
            type="button"
            className="ux-toast-close"
            aria-label={`Dismiss: ${t.title}`}
            onClick={() => dismissToast(t.id)}
          >
            ×
          </button>
          <span className="ux-toast-progress" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}
