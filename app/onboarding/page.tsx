"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Mascot, { type MascotCostume } from "@/components/Mascot";

const SUBJECTS = [
  { slug: "mathematics", name: "Mathematics", first: "mth-number-bases-modular", costume: "tweed" as MascotCostume, icon: "∑" },
  { slug: "english", name: "English", first: "eng-01-comprehension-passages", costume: "scarf" as MascotCostume, icon: "Aa" },
  { slug: "physics", name: "Physics", first: "phy-01-measurements-units", costume: "lab" as MascotCostume, icon: "⚛" },
  { slug: "chemistry", name: "Chemistry", first: "chem-separation", costume: "lab" as MascotCostume, icon: "⚗" },
  { slug: "biology", name: "Biology", first: "bio-characteristics-cells", costume: "lab" as MascotCostume, icon: "❀" },
  { slug: "economics", name: "Economics", first: "econ-01", costume: "tweed" as MascotCostume, icon: "₦" },
  { slug: "civic", name: "Civic Education", first: "civic-values-citizenship", costume: "cap" as MascotCostume, icon: "★" },
];

const EXAMS = ["WAEC", "NECO", "JAMB"];
const YEARS = ["2026", "2027", "2028"];

const CALIB = [
  { q: "Simplify: 2³ × 2⁴ = ?", opts: ["2⁷", "2¹²", "4⁷", "2⁵"], ok: 0 },
  { q: "Which is a synonym of “candid”?", opts: ["sly", "frank", "rude", "vague"], ok: 1 },
  { q: "SI unit of force?", opts: ["Joule", "Watt", "Newton", "Pascal"], ok: 2 },
  { q: "pH of a neutral solution at 25°C?", opts: ["0", "1", "7", "14"], ok: 2 },
];

const STEPS = ["Name", "Exam", "Subject", "Warm-up", "Roast"];

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [exam, setExam] = useState("JAMB");
  const [year, setYear] = useState("2027");
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [calib, setCalib] = useState<number[]>([-1, -1, -1, -1]);
  const [roast, setRoast] = useState(2);
  const [age, setAge] = useState<"" | "16-17" | "18+">("");
  const [spinning, setSpinning] = useState(false);

  const teen = age === "16-17";
  const roastCap = teen ? 3 : 5;
  const roastShown = Math.min(roast, roastCap);
  const score = useMemo(() => calib.filter((v, i) => v === CALIB[i].ok).length, [calib]);

  const canNext =
    (step === 0 && name.trim().length >= 2 && age !== "") ||
    step === 1 ||
    step === 2 ||
    step === 3 ||
    step === 4;

  const finish = () => {
    try {
      localStorage.setItem(
        "pw-profile",
        JSON.stringify({ name: name.trim(), exam, year, subject: subject.slug, roast: roastShown, age, calibScore: score })
      );
    } catch { /* private mode */ }
    setSpinning(true); // wardrobe spin 1.2s, then route
    window.setTimeout(() => {
      router.push(`/learn/${subject.slug}/${subject.first}`);
    }, 1250);
  };

  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-sky-100 px-4 pb-[calc(4rem+env(safe-area-inset-bottom))] pt-24">
      <div className="bezel max-h-[calc(100dvh-7rem)] w-full max-w-xl overflow-y-auto overscroll-contain">
        <div className="bezel-inner p-6 sm:p-8">
          {/* progress dots */}
          <ol className="flex flex-wrap items-center justify-center gap-2" aria-label="Onboarding progress">
            {STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span
                  aria-current={i === step ? "step" : undefined}
                  title={s}
                  className={`dot-step block h-3.5 rounded-full border-2 border-ink ${
                    i < step ? "w-7 bg-sky-300" : i === step ? "w-9 bg-lemon-300" : "w-3.5 bg-white"
                  }`}
                />
                <span className="sr-only">{s}{i === step ? " (current)" : ""}</span>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-center text-xs font-extrabold text-ink/60">
            Step {step + 1} of 5 — {STEPS[step]}
          </p>

          <div className="mt-4 flex justify-center">
            <Mascot mood={step === 4 ? "smug" : "happy"} speaking={false} costume={step >= 2 ? subject.costume : "none"} size={130} spinning={spinning} />
          </div>

          {step === 0 && (
            <div className="bubble-in">
              <h1 className="text-center font-display text-3xl font-extrabold">What do I call you, star?</h1>
              <label htmlFor="ob-name" className="mt-4 block text-sm font-extrabold">First name</label>
              <input
                id="ob-name" value={name} onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Adaeze" autoFocus
                className="mt-1 min-h-[48px] w-full rounded-2xl border-2 border-ink bg-white px-4 py-3 font-bold placeholder:text-ink/40"
              />
              <fieldset className="mt-4">
                <legend className="text-sm font-extrabold">Age band (roast safety)</legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(["16-17", "18+"] as const).map((a) => (
                    <button
                      key={a} type="button" onClick={() => setAge(a)}
                      aria-pressed={age === a}
                      className={`min-h-[48px] rounded-full border-2 border-ink px-4 py-2.5 font-extrabold ${age === a ? "bg-lemon-300" : "bg-white"}`}
                    >
                      {a}{a === "16-17" ? " · roast ≤ 3" : ""}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {step === 1 && (
            <div className="bubble-in">
              <h1 className="text-center font-display text-3xl font-extrabold">Which exam are we crushing?</h1>
              <div className="mt-4 grid grid-cols-3 gap-2" role="group" aria-label="Exam">
                {EXAMS.map((x) => (
                  <button key={x} type="button" onClick={() => setExam(x)} aria-pressed={exam === x}
                    className={`min-h-[48px] rounded-full border-2 border-ink px-3 py-2.5 font-extrabold ${exam === x ? "bg-lemon-300" : "bg-white"}`}>
                    {x}
                  </button>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="Year">
                {YEARS.map((y) => (
                  <button key={y} type="button" onClick={() => setYear(y)} aria-pressed={year === y}
                    className={`min-h-[48px] rounded-full border-2 border-ink px-3 py-2.5 font-extrabold ${year === y ? "bg-sky-200" : "bg-white"}`}>
                    {y}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bubble-in">
              <h1 className="text-center font-display text-3xl font-extrabold">Pick your battlefield</h1>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2" role="group" aria-label="Subject">
                {SUBJECTS.map((s) => (
                  <button key={s.slug} type="button" onClick={() => setSubject(s)} aria-pressed={subject.slug === s.slug}
                    className={`flex min-h-[48px] items-center gap-3 rounded-2xl border-2 border-ink px-3 py-2.5 text-left font-extrabold ${subject.slug === s.slug ? "bg-lemon-300" : "bg-white"}`}>
                    <span aria-hidden="true" className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-sky-100 font-display">{s.icon}</span>
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bubble-in">
              <h1 className="text-center font-display text-3xl font-extrabold">4 quick warm-ups</h1>
              <p className="mt-1 text-center text-sm font-bold text-ink/70">No pressure — this sets your starting level.</p>
              <ol className="mt-4 space-y-3">
                {CALIB.map((c, qi) => (
                  <li key={qi} className="rounded-2xl border-2 border-ink/15 bg-white p-3">
                    <p className="text-sm font-extrabold">{qi + 1}. {c.q}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={`Question ${qi + 1}`}>
                      {c.opts.map((o, oi) => (
                        <button key={oi} type="button" onClick={() => setCalib((p) => p.map((v, i) => (i === qi ? oi : v)))}
                          aria-pressed={calib[qi] === oi}
                          className={`min-h-[48px] rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${calib[qi] === oi ? "bg-sky-300" : "bg-sky-100/60"}`}>
                          {o}
                        </button>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {step === 4 && (
            <div className="bubble-in">
              <h1 className="text-center font-display text-3xl font-extrabold">How spicy may I roast?</h1>
              <p className="mt-1 text-center text-sm font-bold text-ink/70">
                1 = gentle · 5 = full pepper. {teen ? "Under-18 accounts cap at 3 — house rules." : "Proffy roasts YOU and your mistakes — never tribe, faith, family or background."}
              </p>
              <div className="mt-5 flex items-center gap-4">
                <span aria-hidden="true" className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink bg-lemon-300 font-display text-sm font-extrabold">!</span>
                <label htmlFor="ob-roast" className="sr-only">Roast level 1 to {roastCap}</label>
                <input
                  id="ob-roast" type="range" min={1} max={5} step={1} value={roastShown}
                  onChange={(e) => setRoast(Number(e.target.value))}
                  className="roast-range w-full accent-yellow-500"
                  aria-valuetext={`Roast level ${roastShown} of ${roastCap}`}
                />
                <output key={roastShown} htmlFor="ob-roast" className="ux-pop w-12 rounded-full border-2 border-ink bg-lemon-300 px-2 py-1 text-center font-display font-extrabold" aria-live="polite">
                  {roastShown}
                </output>
              </div>
              <div className="mt-2 flex justify-between text-xs font-extrabold text-ink/60">
                <span>1 gentle</span><span>{teen ? "cap 3 (16–17)" : "5 full pepper"}</span>
              </div>
            </div>
          )}

          {/* nav row */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0 || spinning}
              className="btn-pill min-h-[48px] bg-white text-sm disabled:opacity-40"
            >
              <span className="btn-dot bg-sky-200" aria-hidden="true">←</span>
              Back
            </button>
            {step < 4 ? (
              <button type="button" onClick={() => canNext && setStep((s) => s + 1)} disabled={!canNext}
                className="btn-pill min-h-[48px] bg-ink text-sm text-white disabled:opacity-40">
                Continue
                <span className="btn-dot bg-lemon-300 text-ink" aria-hidden="true">→</span>
              </button>
            ) : (
              <button type="button" onClick={finish} disabled={spinning}
                className="btn-pill min-h-[48px] bg-lemon-300 text-sm text-ink disabled:opacity-60">
                {spinning ? "Dressing Proffy…" : `Dive into ${subject.name}`}
                <span className="btn-dot bg-white" aria-hidden="true">✦</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
