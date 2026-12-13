"use client";

import { useState } from "react";
import Link from "next/link";
import Particles from "@/components/Particles";
import Mascot from "@/components/Mascot";
import { IconSwap, type IconStatus } from "@/components/ux/IconSwap";
import { ClearableInput } from "@/components/ux/ClearableInput";
import { ConfettiBurst } from "@/components/ux/Confetti";
import { toast } from "@/components/ux/Toast";

const SUBJECTS = [
  { slug: "mathematics", name: "Mathematics", topics: 18, first: "mth-number-bases-modular", icon: "∑", bg: "bg-sky-200" },
  { slug: "english", name: "English", topics: 17, first: "eng-01-comprehension-passages", icon: "Aa", bg: "bg-lemon-200" },
  { slug: "physics", name: "Physics", topics: 17, first: "phy-01-measurements-units", icon: "⚛", bg: "bg-sky-200" },
  { slug: "chemistry", name: "Chemistry", topics: 17, first: "chem-separation", icon: "⚗", bg: "bg-lemon-200" },
  { slug: "biology", name: "Biology", topics: 17, first: "bio-characteristics-cells", icon: "❀", bg: "bg-sky-200" },
  { slug: "economics", name: "Economics", topics: 17, first: "econ-01", icon: "₦", bg: "bg-lemon-200" },
  { slug: "civic", name: "Civic Education", topics: 17, first: "civic-values-citizenship", icon: "★", bg: "bg-sky-200" },
];

const HOOKS = [
  "Psst — JAMB loves number bases. One trick and 2 marks are yours. Ask me anything!",
  "WAEC circle theorems in 3 bites? Say the word — I brought chalk and claws.",
  "Log vs surd — which one bites you? Tell me, I grade fast and roast faster.",
];

function CornerBookStack() {
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20 sm:h-28 sm:w-28" aria-hidden="true">
      <g stroke="#1F2937" strokeWidth="4" strokeLinejoin="round">
        <rect x="18" y="82" width="84" height="20" rx="7" fill="#38BDF8" />
        <rect x="24" y="60" width="72" height="20" rx="7" fill="#FDE047" />
        <rect x="18" y="38" width="84" height="20" rx="7" fill="#F9A8D4" />
        <rect x="30" y="16" width="60" height="20" rx="7" fill="#86EFAC" />
      </g>
      <line x1="40" y1="92" x2="80" y2="92" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
function CornerOpenBook() {
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20 sm:h-28 sm:w-28" aria-hidden="true">
      <path d="M14 40 Q37 30 60 42 L60 92 Q37 80 14 90 Z" fill="#fff" stroke="#1F2937" strokeWidth="4" strokeLinejoin="round" />
      <path d="M106 40 Q83 30 60 42 L60 92 Q83 80 106 90 Z" fill="#FEF9C3" stroke="#1F2937" strokeWidth="4" strokeLinejoin="round" />
      <line x1="60" y1="42" x2="60" y2="92" stroke="#1F2937" strokeWidth="4" />
      <g stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round">
        <line x1="24" y1="56" x2="50" y2="62" />
        <line x1="24" y1="68" x2="50" y2="74" />
        <line x1="70" y1="62" x2="96" y2="56" />
        <line x1="70" y1="74" x2="96" y2="68" />
      </g>
    </svg>
  );
}
function CornerQuill() {
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20 sm:h-28 sm:w-28" aria-hidden="true">
      <path d="M84 14 Q50 30 34 74 L30 92 L48 88 Q92 70 84 14 Z" fill="#BAE6FD" stroke="#1F2937" strokeWidth="4" strokeLinejoin="round" />
      <line x1="40" y1="80" x2="72" y2="30" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 92 L24 106 L38 100 Z" fill="#1F2937" />
    </svg>
  );
}
function CornerAtom() {
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20 sm:h-28 sm:w-28" aria-hidden="true">
      <circle cx="60" cy="60" r="10" fill="#FDE047" stroke="#1F2937" strokeWidth="4" />
      <g fill="none" stroke="#1F2937" strokeWidth="4">
        <ellipse cx="60" cy="60" rx="44" ry="17" />
        <ellipse cx="60" cy="60" rx="44" ry="17" transform="rotate(60 60 60)" />
        <ellipse cx="60" cy="60" rx="44" ry="17" transform="rotate(120 60 60)" />
      </g>
      <circle cx="98" cy="46" r="6" fill="#38BDF8" stroke="#1F2937" strokeWidth="3" />
      <circle cx="30" cy="86" r="6" fill="#F9A8D4" stroke="#1F2937" strokeWidth="3" />
    </svg>
  );
}

function Sandbox() {
  const [turns, setTurns] = useState<{ q: string; a: string }[]>([]);
  const [draft, setDraft] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [status, setStatus] = useState<IconStatus>("idle");
  const [burst, setBurst] = useState(0);
  const left = 6 - turns.length;
  const done = left <= 0;

  const reply = (q: string) => {
    const s = q.toLowerCase();
    if (s.includes("jamb") || s.includes("waec"))
      return "Sharp! Exam-mode answer: JAMB wants speed (pick the formula, plug, move), WAEC wants steps (define → substitute → solve → unit). Try: convert 1011₂ to base 10. Show me!";
    if (s.includes("log") || s.includes("surd") || s.includes("math"))
      return "Bite 1 of 3: laws first — log(ab) = log a + log b. Bite 2: undo with powers. Give me one log equation and I will walk it with you.";
    if (s.includes("circle") || s.includes("theorem"))
      return "Angle in a semicircle is 90° — no dull angles here. Draw it: diameter → any point on the circle → right angle. Your turn: why must it be 90°?";
    return `Noted: "${q.slice(0, 60)}". Here is the method — definition first, one worked step, then you try the twin question. What exam are you writing, WAEC or JAMB?`;
  };

  const send = (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = draft.trim();
    if (!q || done || status === "loading") return;
    setStatus("loading");
    setSpeaking(true);
    window.setTimeout(() => {
      try {
        const a = reply(q);
        const n = turns.length + 1;
        setTurns((t) => [...t, { q, a }]);
        setDraft("");
        setStatus("success");
        if (n >= 6) {
          setBurst((b) => b + 1);
          toast.success("6 turns complete — sharp!", "Create your free pass to keep learning with Whiskers.");
        }
        window.setTimeout(() => {
          setStatus("idle");
          setSpeaking(false);
        }, 1400);
      } catch {
        setStatus("idle");
        setSpeaking(false);
        toast.error("Reply failed to load", "Check your connection, then tap Ask again.");
      }
    }, 550);
  };

  return (
    <div id="sandbox" className="bezel rise rise-2 mx-auto w-full max-w-3xl scroll-mt-28">
      <div className="bezel-inner p-5 sm:p-7">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          {/* mascot at desk */}
          <div className="flex flex-col items-center" aria-hidden="false">
            <Mascot mood={done ? "smug" : "happy"} speaking={speaking} size={150} />
            <div className="-mt-3 w-44 rounded-2xl border-2 border-ink bg-amber-200 px-3 py-2 text-center">
              <span className="font-display text-sm font-bold">Whiskers&apos; desk</span>
            </div>
          </div>
          <div className="w-full flex-1">
            <div className="bubble-in relative rounded-3xl border-2 border-ink bg-white p-4" role="status" aria-live="polite">
              <span aria-hidden="true" className="absolute -left-2.5 top-8 h-4 w-4 rotate-45 border-b-2 border-l-2 border-ink bg-white" />
              <p className="font-bold">
                {turns.length === 0
                  ? HOOKS[0]
                  : done
                    ? "That was turn 6 — my chalk is finished (for guests). Create your free pass to keep going!"
                    : turns[turns.length - 1].a}
              </p>
            </div>
            <div className="tnum mt-3 flex items-center justify-between gap-2 text-xs font-extrabold">
              <span className="rounded-full border-2 border-ink bg-sky-100 px-3 py-1">
                Guest turns left: {left}
              </span>
              <span className="hidden text-ink/70 sm:block">6 free turns · no signup needed</span>
            </div>
            {done ? (
              <Link
                href="/onboarding"
                className="btn-pill mt-4 min-h-[48px] w-full justify-between bg-lemon-300 text-ink sm:w-auto"
              >
                Keep learning — set up in 45 seconds
                <span className="btn-dot bg-white" aria-hidden="true">→</span>
              </Link>
            ) : (
              <form onSubmit={send} className="mt-3 flex flex-wrap gap-2">
                <label htmlFor="sandbox-input" className="sr-only">Ask Professor Whiskers anything</label>
                <ClearableInput
                  id="sandbox-input"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Ask anything — e.g. indices vs surds?"
                  wrapperClassName="min-w-0 flex-1"
                  className="min-h-[48px] w-full rounded-full border-2 border-ink bg-white px-4 py-2.5 pr-10 font-semibold placeholder:text-ink/50"
                />
                <button type="submit" className="btn-pill min-h-[48px] justify-center bg-ink text-white" disabled={!draft.trim() || status === "loading"}>
                  Ask
                  <span className="btn-dot bg-lemon-300 text-ink" aria-hidden="true"><IconSwap status={status} idle={<span aria-hidden="true">✎</span>} /></span>
                </button>
              </form>
            )}
            {turns.length > 0 && (
              <ol className="mt-4 max-h-64 space-y-2 overflow-y-auto overscroll-contain pr-1" aria-label="Sandbox history">
                {turns.map((t, i) => (
                  <li key={i} className="rounded-2xl border-2 border-ink/15 bg-white/70 p-3 text-sm">
                    <p className="font-bold">You: {t.q}</p>
                    <p className="mt-1 text-ink/85"><span className="font-bold">Whiskers:</span> {t.a}</p>
                  </li>
                ))}
              </ol>
            )}
            <ConfettiBurst fire={burst} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO — one viewport */}
      <section aria-label="Welcome" className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-sky-100 px-4 pb-16 pt-24">
        <Particles />
        {/* 4 corner props — hidden below 480px so 360px viewports stay clean */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden min-[480px]:block">
          <div className="floaty absolute left-4 top-24 sm:left-10" style={{ ["--tilt" as string]: "-8deg" }}><CornerBookStack /></div>
          <div className="floaty floaty-slow absolute right-4 top-28 sm:right-10" style={{ ["--tilt" as string]: "7deg" }}><CornerOpenBook /></div>
          <div className="floaty-slow floaty absolute bottom-10 left-4 sm:left-12" style={{ ["--tilt" as string]: "6deg" }}><CornerQuill /></div>
          <div className="floaty absolute bottom-10 right-4 sm:right-12" style={{ ["--tilt" as string]: "-6deg" }}><CornerAtom /></div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
          <p className="rise rise-1 mx-auto inline-block rounded-full border-2 border-ink bg-white px-4 py-1 text-xs font-extrabold tracking-wide sm:text-sm">
            WAEC · NECO · JAMB — 7 SUBJECTS
          </p>
          <h1 className="rise rise-2 font-display mt-4 break-words text-[2rem] font-extrabold leading-[1.2] min-[400px]:text-4xl sm:text-6xl sm:leading-[1.15]">
            Pass WAEC &amp; JAMB with a cat who roasts{" "}
            <span className="inline-block max-w-full rounded-2xl border-2 border-ink bg-lemon-300 px-3">your mistakes,</span>{" "}
            <span className="inline-block max-w-full rounded-2xl border-2 border-ink bg-lemon-300 px-3">not you.</span>
          </h1>
          <p className="rise rise-3 mx-auto mt-4 max-w-xl text-base font-semibold text-ink/85 sm:text-lg">
            Bite-size lessons, exam-style drills, and calibrated roasts — built for the Nigerian syllabus.
          </p>
          <div className="rise rise-4 mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/onboarding" className="btn-pill w-full justify-center bg-lemon-300 text-base text-ink min-h-[48px] sm:w-auto">
              Start Learning
              <span className="btn-dot bg-white" aria-hidden="true">→</span>
            </Link>
            <Link href="/dashboard" className="btn-pill w-full justify-center bg-white text-base text-ink min-h-[48px] sm:w-auto">
              Log In
              <span className="btn-dot bg-sky-200" aria-hidden="true">◉</span>
            </Link>
          </div>
          <p className="rise rise-5 mt-4 text-xs font-bold text-ink/60">Free sandbox below · 16+ only · Works on low data</p>
        </div>
      </section>

      {/* SANDBOX */}
      <section aria-label="Try the sandbox" className="bg-white px-4 py-14">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Try 6 turns, free.</h2>
          <p className="mt-2 font-semibold text-ink/75">No signup. The cat meets you first.</p>
        </div>
        <div className="mt-6"><Sandbox /></div>
      </section>

      {/* SUBJECTS */}
      <section aria-label="Subjects" className="bg-sky-100 px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-display text-3xl font-extrabold sm:text-4xl">Seven subjects. One cat.</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {SUBJECTS.map((s, i) => (
              <Link
                key={s.slug}
                href={`/learn/${s.slug}/${s.first}`}
                className={`bezel rise rise-${Math.min(5, (i % 5) + 1)} block`}
              >
                <span className="bezel-inner block p-5">
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink ${s.bg} font-display text-xl font-extrabold`} aria-hidden="true">
                    {s.icon}
                  </span>
                  <span className="mt-3 block font-display text-2xl font-extrabold">{s.name}</span>
                  <span className="mt-1 block text-sm font-bold text-ink/70">{s.topics} topics · JAMB + WAEC</span>
                  <span className="btn-pill mt-4 bg-white text-sm">
                    Open first topic
                    <span className="btn-dot bg-lemon-300" aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
