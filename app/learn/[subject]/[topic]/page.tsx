"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Mascot, { type MascotMood } from "@/components/Mascot";
import { DropdownMorph } from "@/components/ux/DropdownMorph";
import { ClearableInput } from "@/components/ux/ClearableInput";
import { IconSwap, type IconStatus } from "@/components/ux/IconSwap";
import { Skeleton } from "@/components/ux/Skeleton";
import { SuccessCheck } from "@/components/ux/SuccessCheck";
import { ConfettiBurst } from "@/components/ux/Confetti";

type Props = { params: { subject: string; topic: string } };

type Turn = { role: "tutor" | "you"; text: string };
type Chip = "locked" | "learning" | "shaky" | "solid";

const PRETTY: Record<string, string> = {
  mathematics: "Mathematics",
  math: "Mathematics",
  english: "English",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  economics: "Economics",
  civic: "Civic Education",
};

const API_MOOD: Record<string, MascotMood> = {
  concerned: "empathetic",
  celebratory: "happy",
  playful: "happy",
  encouraging: "happy",
  stern: "smug",
};

function formatLite(md: string): string {
  return md
    .replace(/^---[\s\S]*?---\s*/, "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/^### (.*)$/gm, "<h4>$1</h4>")
    .replace(/^## (.*)$/gm, "<h3>$1</h3>")
    .replace(/^# (?!#)(.*)$/gm, "<h3>$1</h3>")
    .replace(/\$\$([\s\S]+?)\$\$/g, "<code>$1</code>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br/>");
}

/** Cream board: markdown-lite + KaTeX $$..$$ upgrade + Rough.js underlines. */
function BoardBody({ markdown }: { markdown: string }) {
  const [html, setHtml] = useState(() => formatLite(markdown));
  const hostRef = useRef<HTMLDivElement | null>(null);

  // KaTeX upgrade (async so first paint never blocks)
  useEffect(() => {
    let live = true;
    setHtml(formatLite(markdown));
    (async () => {
      try {
        const katex = (await import("katex")).default;
        if (!live) return;
        const parts = markdown.split(/\$\$([\s\S]+?)\$\$/g);
        setHtml(
          parts
            .map((p, i) => {
              if (i % 2 === 1) {
                try {
                  return katex.renderToString(p, { throwOnError: false });
                } catch {
                  return `<code>${p.replace(/</g, "&lt;")}</code>`;
                }
              }
              return formatLite(p);
            })
            .join("")
        );
      } catch { /* lite format already visible */ }
    })();
    return () => { live = false; };
  }, [markdown]);

  // Rough.js hand-drawn underlines beneath headings (decorative only)
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let dead = false;
    host.querySelectorAll(".board-underline").forEach((n) => n.remove());
    (async () => {
      const heads = Array.from(host.querySelectorAll("h3, h4"));
      if (heads.length === 0) return;
      try {
        const rough = (await import("roughjs")).default;
        if (dead) return;
        heads.forEach((h) => {
          const w = Math.max(80, Math.min(220, (h as HTMLElement).offsetWidth || 160));
          const color = h.tagName === "H3" ? "#F59E0B" : "#38BDF8";
          const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          svg.setAttribute("width", String(w));
          svg.setAttribute("height", "10");
          svg.setAttribute("aria-hidden", "true");
          svg.setAttribute("class", "board-underline");
          svg.appendChild(rough.svg(svg).line(4, 6, w - 4, 5, { roughness: 2.4, stroke: color, strokeWidth: 3 }));
          h.after(svg);
        });
      } catch { /* board stays readable without underlines */ }
    })();
    return () => { dead = true; };
  }, [html]);

  return (
    <div
      ref={hostRef}
      className="prose-board max-w-full text-[15px] font-semibold leading-relaxed [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h4]:font-display [&_h4]:text-lg [&_h4]:font-bold [&_strong]:font-extrabold"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

const FALLBACK_MD =
  "## Number bases, minus the headache\n**Hook:** this exact idea shows up almost every year — let's own it in 3 bites.\n**Bite 1:** definition first, in your own words.\n**Bite 2:** one worked example, every step shown.\n**Bite 3:** your turn — reply below and I grade it instantly.\nTry: $$x^2 - 5x + 6 = 0$$ — what are the roots?";

export default function LearnPage({ params }: Props) {
  const { subject, topic } = params;
  const [lessonMd, setLessonMd] = useState<string>("## Warming up the chalk…\nFetching this topic — one moment.");
  const [notesMd, setNotesMd] = useState<string>("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [mode, setMode] = useState<"JAMB" | "WAEC">("JAMB");
  const [nice, setNice] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [mood, setMood] = useState<MascotMood>("happy");
  const [chip, setChip] = useState<Chip>("learning");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [burst, setBurst] = useState(0);
  const [askStatus, setAskStatus] = useState<IconStatus>("idle");
  const [verdict, setVerdict] = useState<{ correct: boolean } | null>(null);
  const attemptRef = useRef(0);
  const scoreRef = useRef(0.2);
  const roastRef = useRef(2);
  const ageRef = useRef<number | null>(null);
  const logRef = useRef<HTMLDivElement | null>(null);
  // Mobile (<640px): shrink the mascot to 72px so board content stays full-width.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const upd = () => setNarrow(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);

  const subjectName = PRETTY[subject] ?? subject;

  useEffect(() => {
    let live = true;
    try {
      const raw = localStorage.getItem("pw-profile");
      if (raw) {
        const p = JSON.parse(raw);
        if (typeof p.roast === "number") roastRef.current = p.roast;
        if (p.age === "16-17") ageRef.current = 16;
        if (p.beNice === true) setNice(true);
      }
    } catch { /* guest defaults */ }
    (async () => {
      try {
        const r = await fetch(`/api/lesson/${subject}/${topic}`);
        if (!r.ok) throw new Error("no lesson");
        const j = await r.json();
        if (live && typeof j.markdown === "string" && j.markdown.length > 0) setLessonMd(j.markdown);
        else if (live) setLessonMd(FALLBACK_MD);
      } catch {
        if (live) setLessonMd(FALLBACK_MD);
      } finally {
        if (live) setLoading(false);
      }
    })();
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject, topic]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [turns]);

  const send = useCallback(async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = draft.trim();
    if (!text || sending) return;
    setDraft("");
    setSending(true);
    setAskStatus("loading");
    setSpeaking(true);
    setTurns((t) => [...t, { role: "you", text }]);
    try {
      const r = await fetch("/api/lesson/turn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          topic_id: topic,
          user_input: text,
          roast_level: roastRef.current,
          attempt: attemptRef.current,
          be_nice: nice,
          exam_mode: mode === "JAMB",
          age: ageRef.current,
        }),
      });
      if (!r.ok) throw new Error("turn failed");
      const j = await r.json();
      attemptRef.current += 1;
      const speech: string = j.speech ?? "Good rep! Explain that step back to me in one line.";
      setTurns((t) => [...t, { role: "tutor", text: speech }]);
      if (Array.isArray(j.board_actions) && j.board_actions.length > 0) {
        const notes = j.board_actions
          .map((b: { action?: string; content?: string }) => `**${b.action ?? "note"}:** ${b.content ?? ""}`)
          .join("\n");
        setNotesMd(`\n## Coach's notes\n${notes}`);
      }
      setMood(API_MOOD[j.mood as string] ?? "happy");
      setAskStatus("success");
      if (typeof j.mastery_delta === "number") {
        scoreRef.current = Math.max(0, Math.min(1, scoreRef.current + j.mastery_delta));
        const s = scoreRef.current;
        setChip(s >= 0.8 ? "solid" : s >= 0.5 ? "shaky" : s > 0 ? "learning" : "locked");
        if (j.mastery_delta > 0) {
          setVerdict({ correct: true });
          setBurst((b) => b + 1);
        } else if (j.mastery_delta < 0) {
          setVerdict({ correct: false });
        } else {
          setVerdict(null);
        }
        try {
          const raw = localStorage.getItem("pw-mastery");
          const all = raw ? JSON.parse(raw) : {};
          all[subject] = s >= 0.8 ? "solid" : s >= 0.5 ? "shaky" : s > 0 ? "learning" : "locked";
          localStorage.setItem("pw-mastery", JSON.stringify(all));
        } catch { /* private mode */ }
      }
    } catch {
      setTurns((t) => [
        ...t,
        { role: "tutor", text: `Locked in! Rule of thumb: define → substitute → solve → unit. Now — what part of "${text.slice(0, 40)}" feels shakiest?` },
      ]);
      setMood("empathetic");
      setAskStatus("idle");
      setVerdict(null);
    } finally {
      setSending(false);
      window.setTimeout(() => {
        setSpeaking(false);
        setAskStatus("idle");
      }, 1200);
    }
  }, [draft, sending, subject, topic, mode, nice]);

  const feedback = useCallback(async (kind: "funny" | "harsh") => {
    const last = [...turns].reverse().find((t) => t.role === "tutor");
    const roast = last?.text ?? "";
    try {
      await fetch("/api/roast-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roast, rating: kind === "funny" ? 5 : 1 }),
      });
    } catch { /* fire-and-forget */ }
    setTurns((t) => [...t, { role: "tutor", text: kind === "funny" ? "Ha! Noted — more pepper, same accuracy." : "Heard. Softening the pepper, keeping the standard high." }]);
    if (kind === "harsh") { setNice(true); setMood("empathetic"); }
  }, [turns]);

  const chipCls: Record<Chip, string> = {
    locked: "bg-white text-ink/60",
    learning: "bg-sky-200",
    shaky: "bg-lemon-300",
    solid: "bg-green-300",
  };

  return (
    <div className="bg-sky-100 px-3 pb-14 pt-24 sm:px-4">
      <ConfettiBurst fire={burst} />
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/" className="rounded-full border-2 border-ink bg-white px-3 py-1.5 text-xs font-extrabold">← Subjects</Link>
          <p className="font-display text-xl font-extrabold sm:text-2xl">{subjectName} · <span className="text-ink/60">{topic.replace(/-/g, " ")}</span></p>
          <span className={`ml-auto rounded-full border-2 border-ink px-3 py-1 text-xs font-extrabold ${chipCls[chip]}`} aria-live="polite">
            {chip}
          </span>
        </div>

        <div className="mt-3 flex min-w-0 flex-wrap items-center gap-2">
          <DropdownMorph
            label="Exam mode"
            value={mode}
            options={[{ value: "JAMB", label: "JAMB" }, { value: "WAEC", label: "WAEC" }]}
            onChange={(v) => setMode(v as "JAMB" | "WAEC")}
          />
          <button type="button" onClick={() => setNice((n) => !n)} aria-pressed={nice}
            className={`btn-pill min-h-[48px] text-sm ${nice ? "bg-green-200" : "bg-white"}`}>
            {nice ? "Be Nice: on" : "Be Nice: off"}
            <span className="btn-dot bg-lemon-300" aria-hidden="true">♥</span>
          </button>
          <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs font-extrabold" role="group" aria-label="Roast feedback">
            <span className="text-ink/60">Roast was…</span>
            <button type="button" onClick={() => feedback("funny")} className="min-h-[44px] rounded-full border-2 border-ink bg-white px-3 py-1.5">Funny</button>
            <button type="button" onClick={() => feedback("harsh")} className="min-h-[44px] rounded-full border-2 border-ink bg-white px-3 py-1.5">Too harsh</button>
          </div>
        </div>

        <div className="mt-4 grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-[220px_1fr]">
          <div className="bezel h-fit min-w-0 lg:sticky lg:top-24">
            <div className="bezel-inner flex min-w-0 flex-row items-center gap-3 p-4 lg:flex-col">
              <Mascot mood={mood} speaking={speaking} subject={subject} size={narrow ? 72 : 120} />
              <div className="bubble-in min-w-0 flex-1 rounded-2xl border-2 border-ink bg-white p-3 text-sm font-bold lg:flex-none" role="status" aria-live="polite">
                {turns.length === 0
                  ? `${mode} mode, ${nice ? "extra kind" : "standard pepper"}. Read the board, then hit me with your answer.`
                  : turns[turns.length - 1].role === "tutor"
                    ? turns[turns.length - 1].text
                    : "Grading… chalk dust incoming."}
              </div>
            </div>
          </div>

          <div className="bezel min-w-0">
            <div className="bezel-inner min-w-0 p-5 sm:p-7" aria-label="Lesson board" aria-busy={loading}>
              {loading ? (
                <>
                  <Skeleton lines={5} />
                  <span className="sr-only" role="status">Warming up the chalk… Fetching this topic — one moment.</span>
                </>
              ) : (
                <BoardBody markdown={lessonMd + notesMd} />
              )}
              <div ref={logRef} className="mt-5 max-h-64 space-y-2 overflow-y-auto pr-1" aria-label="Conversation" aria-live="polite">
                {turns.map((t, i) => (
                  <div key={i} className={`max-w-[90%] rounded-2xl border-2 px-3 py-2 text-sm font-semibold ${t.role === "you" ? "ml-auto border-ink bg-sky-100" : "border-ink/20 bg-white"}`}>
                    <span className="font-extrabold">{t.role === "you" ? "You: " : "Whiskers: "}</span>{t.text}
                  </div>
                ))}
              </div>
              {verdict && !sending ? (
                verdict.correct ? (
                  <div className="ux-verdict ux-verdict-good" role="status">
                    <SuccessCheck size="sm" label="Correct answer" />
                    <p>Correct — chalk one up! Now explain that step back in one line.</p>
                  </div>
                ) : (
                  <div className="ux-verdict ux-verdict-bad" role="status">
                    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                      <path d="M10 2.5 18 16.5H2Z" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.8" strokeLinejoin="round" />
                      <line x1="10" y1="7.5" x2="10" y2="11.5" stroke="#991B1B" strokeWidth="2.2" strokeLinecap="round" />
                      <circle cx="10" cy="14" r="1.2" fill="#991B1B" />
                    </svg>
                    <p>Not quite yet — re-read the worked bite on the board, then retry the twin question.</p>
                  </div>
                )
              ) : null}
              <form onSubmit={send} className="sticky bottom-0 -mx-5 mt-4 flex flex-wrap gap-2 border-t-2 border-ink/10 bg-white/95 px-5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:-mx-7 sm:px-7">
                <label htmlFor="learn-input" className="sr-only">Your answer</label>
                <ClearableInput
                  id="learn-input" value={draft} onChange={(e) => setDraft(e.target.value)}
                  placeholder={mode === "JAMB" ? "Pick + justify — e.g. option C because…" : "Show steps — define, substitute, solve…"}
                  wrapperClassName="min-w-0 flex-1"
                  className="min-h-[48px] w-full rounded-full border-2 border-ink bg-white px-4 py-2.5 pr-10 font-semibold placeholder:text-ink/50"
                />
                <button type="submit" className="btn-pill min-h-[48px] bg-ink text-sm text-white" disabled={!draft.trim() || sending}>
                  Send
                  <span className="btn-dot bg-lemon-300 text-ink" aria-hidden="true"><IconSwap status={askStatus} idle={<span aria-hidden="true">✎</span>} /></span>
                </button>
              </form>
              <div className="mt-4 flex min-w-0 flex-wrap gap-1.5" aria-label="Mastery">
                {(["locked", "learning", "shaky", "solid"] as Chip[]).map((c) => (
                  <span key={c} className={`rounded-full border-2 px-3 py-1 text-xs font-extrabold ${c === chip ? `border-ink ${chipCls[c]}` : "border-ink/20 bg-white/60 text-ink/50"}`}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
