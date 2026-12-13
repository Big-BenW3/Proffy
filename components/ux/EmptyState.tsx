import type { ReactNode } from "react";

function DotPattern() {
  const dots: { x: number; y: number; fill: string }[] = [];
  const fills = ["#FDE047", "#BAE6FD", "#F9A8D4", "#86EFAC"];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      dots.push({ x: 10 + c * 16, y: 8 + r * 14, fill: fills[(r + c) % fills.length] });
    }
  }
  return (
    <svg viewBox="0 0 122 60" width="122" height="60" aria-hidden="true" className="ux-empty-dots">
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="4" fill={d.fill} stroke="#1F2937" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body?: string;
  action?: ReactNode;
}) {
  return (
    <div className="ux-empty" role="status">
      <DotPattern />
      <p className="font-display ux-empty-title">{title}</p>
      {body ? <p className="ux-empty-body">{body}</p> : null}
      {action ? <div className="ux-empty-action">{action}</div> : null}
    </div>
  );
}
