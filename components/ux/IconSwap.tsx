import type { ReactNode } from "react";

export type IconStatus = "idle" | "loading" | "success";

export function IconSwap({ status, idle }: { status: IconStatus; idle: ReactNode }) {
  return (
    <span className="ux-iconswap" aria-hidden="true">
      <span className={`ux-iconswap-layer${status === "idle" ? " ux-on" : ""}`}>{idle}</span>
      <span className={`ux-iconswap-layer${status === "loading" ? " ux-on" : ""}`}>
        <span className="ux-spinner" />
      </span>
      <span className={`ux-iconswap-layer${status === "success" ? " ux-on" : ""}`}>
        <svg viewBox="0 0 16 16" width="14" height="14">
          <path
            d="M3 8.5 6.5 12 13 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </span>
  );
}
