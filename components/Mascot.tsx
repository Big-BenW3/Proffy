"use client";

import { useEffect, useRef } from "react";

export type MascotMood = "happy" | "smug" | "bored" | "empathetic";
export type MascotCostume =
  | "none"
  | "tweed" // maths tweed jacket bow
  | "lab" // science goggles
  | "scarf" // english writer scarf
  | "cap"; // jamb sporty cap

type Props = {
  mood?: MascotMood;
  speaking?: boolean;
  costume?: MascotCostume;
  /** costume prop by subject: pass e.g. "physics" */
  subject?: string;
  size?: number;
  spinning?: boolean;
  label?: string;
  className?: string;
};

const SUBJECT_COSTUME: Record<string, MascotCostume> = {
  mathematics: "tweed",
  physics: "lab",
  chemistry: "lab",
  biology: "lab",
  english: "scarf",
  economics: "tweed",
  civic: "cap",
};

/**
 * Professor Whiskers — chibi chunky SVG cat.
 * Uniform idle motion (transform/opacity keyframes only):
 * breathing ±4px 3s, blink every 4s, ear twitch every 7s, tail wag 2.4s.
 * Pupils track the cursor (±6px). Mouth lip-syncs while `speaking`.
 */
export default function Mascot({
  mood = "happy",
  speaking = false,
  costume = "none",
  subject,
  size = 180,
  spinning = false,
  label = "Professor Whiskers, chibi cat tutor",
  className,
}: Props) {
  const resolved: MascotCostume =
    costume !== "none" ? costume : subject ? SUBJECT_COSTUME[subject] ?? "none" : "none";
  const pupils = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const g = pupils.current;
      if (!g) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / cx));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / cy));
      g.style.transform = `translate(${(dx * 6).toFixed(1)}px, ${(dy * 6).toFixed(1)}px)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const eye = (cx: number, side: "l" | "r") => {
    if (mood === "bored") {
      return (
        <g>
          <line x1={cx - 13} y1={106} x2={cx + 13} y2={106} stroke="#1F2937" strokeWidth={5} strokeLinecap="round" />
          <line x1={cx - 8} y1={98} x2={cx + 8} y2={98} stroke="#1F2937" strokeWidth={3} strokeLinecap="round" opacity={0.45} />
        </g>
      );
    }
    if (mood === "smug") {
      return (
        <g className="mw-blink" style={{ animationDelay: side === "r" ? "0.06s" : "0s" }}>
          <path
            d={side === "l" ? `M ${cx - 13} 100 Q ${cx} 92 ${cx + 13} 100` : `M ${cx - 13} 102 L ${cx + 13} 98`}
            fill="none" stroke="#1F2937" strokeWidth={5} strokeLinecap="round"
          />
          <circle cx={cx + (side === "l" ? 3 : 0)} cy={106} r={5.5} fill="#1F2937" />
          <circle cx={cx + 5} cy={104} r={1.8} fill="#fff" />
        </g>
      );
    }
    if (mood === "empathetic") {
      return (
        <g className="mw-blink" style={{ animationDelay: side === "r" ? "0.06s" : "0s" }}>
          <ellipse cx={cx} cy={105} rx={11} ry={13} fill="#fff" stroke="#1F2937" strokeWidth={4} />
          <circle cx={cx} cy={107} r={5} fill="#1F2937" />
          <circle cx={cx + 2} cy={105} r={1.7} fill="#fff" />
          <path d={`M ${cx - 13} 88 Q ${cx} 82 ${cx + 13} 88`} fill="none" stroke="#1F2937" strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );
    }
    return (
      <g className="mw-blink" style={{ animationDelay: side === "r" ? "0.06s" : "0s" }}>
        <ellipse cx={cx} cy={104} rx={12} ry={14} fill="#fff" stroke="#1F2937" strokeWidth={4} />
        <circle cx={cx} cy={106} r={5.5} fill="#1F2937" />
        <circle cx={cx + 2.5} cy={103.5} r={2} fill="#fff" />
      </g>
    );
  };

  const mouth = () => {
    const cls = speaking ? "mw-mouth-talking" : undefined;
    if (mood === "smug")
      return <path d="M 128 138 Q 146 148 162 134" fill="none" stroke="#1F2937" strokeWidth={4.5} strokeLinecap="round" className={cls} />;
    if (mood === "bored")
      return <line x1={130} y1={140} x2={156} y2={140} stroke="#1F2937" strokeWidth={4.5} strokeLinecap="round" className={cls} />;
    if (mood === "empathetic")
      return <path d="M 130 138 Q 143 148 156 138" fill="none" stroke="#1F2937" strokeWidth={4.5} strokeLinecap="round" className={cls} />;
    return (
      <g className={cls}>
        <path d="M 130 134 Q 143 146 156 134 Q 150 152 143 152 Q 136 152 130 134 Z" fill="#7C2D12" stroke="#1F2937" strokeWidth={3.5} strokeLinejoin="round" />
        <ellipse cx={143} cy={147} rx={4.5} ry={2.6} fill="#F9A8D4" />
      </g>
    );
  };

  return (
    <div
      role="img"
      aria-label={label}
      className={spinning ? `mw-wardrobe-spin ${className ?? ""}` : className}
      style={{ width: size, height: size }}
    >
      <div className="mw-breathe" style={{ width: size, height: size }}>
        <svg viewBox="0 0 286 250" width={size} height={size}>
          {/* tail */}
          <g className="mw-tail">
            <path d="M 238 190 Q 272 180 266 142 Q 262 118 244 122 Q 230 126 236 148 Q 240 166 222 172 Z"
              fill="#FBBF24" stroke="#1F2937" strokeWidth={5} strokeLinejoin="round" />
            <path d="M 250 132 Q 258 134 256 146" stroke="#B45309" strokeWidth={5} strokeLinecap="round" fill="none" />
          </g>
          {/* body */}
          <ellipse cx={143} cy={212} rx={62} ry={30} fill="#FCD34D" stroke="#1F2937" strokeWidth={5} />
          {/* costume: tweed jacket */}
          {resolved === "tweed" && (
            <g>
              <path d="M 95 200 Q 143 186 191 200 L 186 232 Q 143 242 100 232 Z" fill="#92400E" stroke="#1F2937" strokeWidth={4} />
              <line x1={143} y1={196} x2={143} y2={236} stroke="#1F2937" strokeWidth={3.5} />
              <circle cx={143} cy={196} r={9} fill="#FDE047" stroke="#1F2937" strokeWidth={3.5} />
              <path d="M 136 196 L 150 196 L 143 206 Z" fill="#DC2626" stroke="#1F2937" strokeWidth={3} strokeLinejoin="round" />
            </g>
          )}
          {/* costume: lab goggles on forehead */}
          {resolved === "lab" && (
            <g>
              <rect x={86} y={196} width={114} height={22} rx={11} fill="#BAE6FD" stroke="#1F2937" strokeWidth={4} />
              <line x1={143} y1={196} x2={143} y2={218} stroke="#1F2937" strokeWidth={4} />
              <circle cx={114} cy={207} r={4} fill="#fff" opacity={0.9} />
            </g>
          )}
          {/* ears */}
          <g className="mw-ear">
            <path d="M 62 78 L 52 22 L 108 52 Z" fill="#FBBF24" stroke="#1F2937" strokeWidth={5} strokeLinejoin="round" />
            <path d="M 68 62 L 63 36 L 92 52 Z" fill="#F9A8D4" />
          </g>
          <g>
            <path d="M 224 78 L 234 22 L 178 52 Z" fill="#FBBF24" stroke="#1F2937" strokeWidth={5} strokeLinejoin="round" />
            <path d="M 218 62 L 223 36 L 194 52 Z" fill="#F9A8D4" />
          </g>
          {/* big head */}
          <ellipse cx={143} cy={112} rx={92} ry={80} fill="#FCD34D" stroke="#1F2937" strokeWidth={5.5} />
          {/* cheek stripes */}
          <g stroke="#B45309" strokeWidth={4} strokeLinecap="round" opacity={0.8}>
            <line x1={66} y1={120} x2={84} y2={124} />
            <line x1={66} y1={134} x2={84} y2={132} />
            <line x1={220} y1={120} x2={202} y2={124} />
            <line x1={220} y1={134} x2={202} y2={132} />
          </g>
          {/* blush */}
          <ellipse cx={88} cy={132} rx={12} ry={7} fill="#F9A8D4" opacity={0.85} />
          <ellipse cx={198} cy={132} rx={12} ry={7} fill="#F9A8D4" opacity={0.85} />
          {/* eyes */}
          <g ref={pupils} style={{ transition: "transform 120ms cubic-bezier(0.23,1,0.32,1)" }}>
            {eye(112, "l")}
            {eye(174, "r")}
          </g>
          {/* nose + mouth */}
          <path d="M 137 128 L 149 128 L 143 134 Z" fill="#F472B6" stroke="#1F2937" strokeWidth={3} strokeLinejoin="round" />
          {mouth()}
          {/* whiskers */}
          <g stroke="#1F2937" strokeWidth={2.5} strokeLinecap="round" opacity={0.75}>
            <line x1={52} y1={128} x2={88} y2={130} />
            <line x1={54} y1={142} x2={88} y2={138} />
            <line x1={234} y1={128} x2={198} y2={130} />
            <line x1={232} y1={142} x2={198} y2={138} />
          </g>
          {/* costume: scarf */}
          {resolved === "scarf" && (
            <g>
              <path d="M 88 176 Q 143 196 198 176 L 194 194 Q 143 212 92 194 Z" fill="#38BDF8" stroke="#1F2937" strokeWidth={4} />
              <rect x={156} y={192} width={26} height={34} rx={9} fill="#0EA5E9" stroke="#1F2937" strokeWidth={4} />
              <line x1={162} y1={200} x2={176} y2={200} stroke="#E0F2FE" strokeWidth={3} strokeLinecap="round" />
              <line x1={162} y1={208} x2={176} y2={208} stroke="#E0F2FE" strokeWidth={3} strokeLinecap="round" />
            </g>
          )}
          {/* costume: cap */}
          {resolved === "cap" && (
            <g>
              <path d="M 70 62 Q 143 6 216 62 L 212 72 Q 143 30 74 72 Z" fill="#22C55E" stroke="#1F2937" strokeWidth={4} />
              <circle cx={143} cy={28} r={8} fill="#FDE047" stroke="#1F2937" strokeWidth={3.5} />
              <ellipse cx={216} cy={70} rx={22} ry={8} fill="#16A34A" stroke="#1F2937" strokeWidth={3.5} />
            </g>
          )}
          {/* paws */}
          <ellipse cx={100} cy={226} rx={16} ry={10} fill="#FDE68A" stroke="#1F2937" strokeWidth={4} />
          <ellipse cx={186} cy={226} rx={16} ry={10} fill="#FDE68A" stroke="#1F2937" strokeWidth={4} />
        </svg>
      </div>
    </div>
  );
}
