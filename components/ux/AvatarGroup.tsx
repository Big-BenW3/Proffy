import type { CSSProperties } from "react";

const PALETTE = ["bg-lemon-300", "bg-sky-200", "bg-green-200", "bg-pink-200", "bg-amber-200"];

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function AvatarGroup({ names, moreLabel }: { names: string[]; moreLabel: string }) {
  return (
    <div className="ux-avatars" role="group" aria-label={`Learners studying now: ${moreLabel}`}>
      {names.map((n, i) => (
        <span
          key={n}
          title={n}
          tabIndex={0}
          aria-label={n}
          style={{ "--i": i } as CSSProperties}
          className={`ux-avatar ${PALETTE[i % PALETTE.length]}`}
        >
          {initialsOf(n)}
        </span>
      ))}
      <span className="ux-avatar-more">{moreLabel}</span>
    </div>
  );
}
