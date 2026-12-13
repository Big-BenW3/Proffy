"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Mascot from "@/components/Mascot";
import { CountUp } from "@/components/ux/CountUp";
import { Reveal } from "@/components/ux/Skeleton";
import { AvatarGroup } from "@/components/ux/AvatarGroup";

type Chip = "locked" | "learning" | "shaky" | "solid";

const SUBJECTS = [
  { slug: "mathematics", name: "Mathematics", first: "mth-number-bases-modular", icon: "∑", bg: "bg-sky-200" },
  { slug: "english", name: "English", first: "eng-01-comprehension-passages", icon: "Aa", bg: "bg-lemon-200" },
  { slug: "physics", name: "Physics", first: "phy-01-measurements-units", icon: "⚛", bg: "bg-sky-200" },
  { slug: "chemistry", name: "Chemistry", first: "chem-separation", icon: "⚗", bg: "bg-lemon-200" },
  { slug: "biology", name: "Biology", first: "bio-characteristics-cells", icon: "❀", bg: "bg-sky-200" },
  { slug: "economics", name: "Economics", first: "econ-01", icon: "₦", bg: "bg-lemon-200" },
  { slug: "civic", name: "Civic Education", first: "civic-values-citizenship", icon: "★", bg: "bg-sky-200" },
];

/** SM-2-lite preview: next review interval from chip. */
function nextReview(chip: Chip): string {
  if (chip === "solid") return "Next review in 6 days";
  if (chip === "shaky") return "Next review tomorrow";
  if (chip === "learning") return "Next review in 10 minutes";
  return "Not started — unlock with the first topic";
}

export default function Dashboard() {
  const [chips, setChips] = useState<Record<string, Chip>>({});
  const [name, setName] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("pw-mastery");
      if (raw) setChips(JSON.parse(raw));
      const prof = localStorage.getItem("pw-profile");
      if (prof) setName(JSON.parse(prof).name ?? "");
    } catch { /* fresh start */ }
  }, []);

  const solid = SUBJECTS.filter((s) => chips[s.slug] === "solid").length;

  return (
    <div className="bg-sky-100 px-3 pb-[calc(4rem+env(safe-area-inset-bottom))] pt-24 sm:px-4">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <Mascot mood={solid >= 3 ? "smug" : "happy"} size={110} />
          <div className="min-w-0">
            <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
              {name ? `How far, ${name}?` : "Your mastery map"}
            </h1>
            <p className="tnum mt-1 font-semibold text-ink/75">
              <CountUp value={solid} /> of <CountUp value={SUBJECTS.length} /> subjects solid · locked → learning → shaky → solid
            </p>
            <div className="mt-3 flex justify-center sm:justify-start">
              <AvatarGroup
                names={["Adaeze", "Tunde", "Chiamaka", "Ibrahim", "Ngozi"]}
                moreLabel="+2.4k studying"
              />
            </div>
          </div>
          <Link href="/onboarding" className="btn-pill min-h-[48px] bg-lemon-300 text-sm sm:ml-auto">
            {name ? "Switch focus" : "Set up profile"}
            <span className="btn-dot bg-white" aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {SUBJECTS.map((s, i) => {
            const chip: Chip = chips[s.slug] ?? (i === 0 ? "learning" : "locked");
            const chipCls =
              chip === "solid" ? "bg-green-300" : chip === "shaky" ? "bg-lemon-300" : chip === "learning" ? "bg-sky-300" : "bg-white text-ink/50";
            return (
              <Reveal key={s.slug} stagger={Math.min(80, 30 + (i % 4) * 15)}>
              <div className="bezel h-full">
                <div className="bezel-inner flex h-full flex-col p-5">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink ${s.bg} font-display text-lg font-extrabold`}>
                      {s.icon}
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-extrabold leading-tight">{s.name}</h2>
                      <span className={`mt-1 inline-block rounded-full border-2 border-ink px-2.5 py-0.5 text-xs font-extrabold ${chipCls}`}>
                        {chip}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-xs font-bold text-ink/65">SM-2 · {nextReview(chip)}</p>
                  {/* progress bar */}
                  <div className="mt-2 h-3 overflow-hidden rounded-full border-2 border-ink bg-white" role="progressbar"
                    aria-valuenow={chip === "solid" ? 100 : chip === "shaky" ? 60 : chip === "learning" ? 30 : 0}
                    aria-valuemin={0} aria-valuemax={100} aria-label={`${s.name} mastery`}>
                    <div
                      className={`h-full rounded-full ${chip === "locked" ? "" : "bg-lemon-400"}`}
                      style={{ width: chip === "solid" ? "100%" : chip === "shaky" ? "60%" : chip === "learning" ? "30%" : "0%" }}
                    />
                  </div>
                  <Link href={`/learn/${s.slug}/${s.first}`} className="btn-pill mt-4 min-h-[48px] justify-center bg-white text-sm" aria-label={`${chip === "locked" ? "Unlock" : "Continue"} ${s.name}`}>
                    {chip === "locked" ? "Unlock" : "Continue"}
                    <span className="btn-dot bg-lemon-300" aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
