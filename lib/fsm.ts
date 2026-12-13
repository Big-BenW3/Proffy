/**
 * fsm.ts — pure lesson-loop state machine for Proffy.
 *
 * Contract (FSM teaching loop):
 *   HOOK -> EXPLAIN -> CHECK -> EVALUATE -> ADAPT -> CHECK ... -> WRAP_UP
 * - Deterministic grading happens BEFORE any praise/roast.
 * - Roasts target YOU (the learner) AND your mistakes — playful heat, Nigerian flavour.
 *   Hard lines that never move: tribe, ethnicity, faith, gender, family, background,
 *   socioeconomic status — plus genuine distress. Pedagogy/humor ~70/30.
 * - Distress breaker: any distress signal forces roast off + empathetic mood.
 * - Be Nice toggle and exam_mode force roast off.
 */

export type LessonState = "HOOK" | "EXPLAIN" | "CHECK" | "EVALUATE" | "ADAPT" | "WRAP_UP";

export type Mood = "encouraging" | "playful" | "stern" | "empathetic" | "concerned" | "celebratory";

export interface GradeInput {
  correct_index?: number | null;
  chosen_index?: number | null;
  is_correct?: boolean | null;
}

export interface GradeResult {
  correct: boolean;
  /** true when no indices were supplied (open response) — caller decides correctness via LLM/heuristic */
  open: boolean;
}

const DISTRESS_PATTERNS: RegExp[] = [
  /\bi (feel )?(sad|depressed|hopeless|worthless|stupid|dumb|useless)\b/i,
  /\bi (want to )?(give up|quit|cry|die)\b/i,
  /\bhate myself\b/i,
  /\bi('m| am) (so )?(stressed|anxious|overwhelmed|scared|afraid|nervous)\b/i,
  /\bkill myself\b/i,
  /\bself[\s-]?harm\b/i,
  /\bthis is (too hard|impossible|pointless)\b/i,
  /\bi can'?t do (this|it|anything)\b/i,
  /\beveryone is better than me\b/i,
  /\bi'?m (a failure|failure|dumb|stupid)\b/i,
];

export function detectDistress(text: string): boolean {
  if (!text) return false;
  return DISTRESS_PATTERNS.some((re) => re.test(text));
}

export function gradeTurn(input: GradeInput): GradeResult {
  if (typeof input.is_correct === "boolean") {
    return { correct: input.is_correct, open: input.correct_index == null || input.chosen_index == null };
  }
  if (input.correct_index == null || input.chosen_index == null) {
    return { correct: false, open: true };
  }
  return { correct: Number(input.correct_index) === Number(input.chosen_index), open: false };
}

const ROAST_BANK: Record<number, { wrong: string[]; right: string[] }> = {
  0: { wrong: [], right: [] },
  1: {
    wrong: [
      "Ah ah, YOU did that one with full chest? Cute. Let's trace the step before chest beats logic again.",
      "You really looked at four options and chose violence. Come, Proffy will hold your hand through it.",
    ],
    right: ["Clean! See? YOU can actually do this. Proffy is watching — proudly."],
  },
  2: {
    wrong: [
      "You fumbled that like a goalkeeper with soap on his gloves — and YOU knew the step. Pick the ball up.",
      "My whiskers twitched: you guessed instead of thinking, and Proffy sees you. Back to the working!",
    ],
    right: ["Correct! YOU did that. Even the chalk is applauding you."],
  },
  3: {
    wrong: [
      "Haba YOU! That answer entered the wrong classroom and sat down with confidence — exactly like you just did. Stand up, let's walk the steps again.",
      "Your brain said 'trust me bro' and drove YOU to the wrong motor park. You followed. No wahala — recheck the step.",
    ],
    right: ["Na so! Correct with chest. WAEC is shaking because of YOU."],
  },
  4: {
    wrong: [
      "You are collecting full-marks salary for zero working shown. Sack the laziness, hire the method.",
      "You behaved like NEPA during that question — present at the start, gone when needed most. Restore YOUR power: redo the step.",
    ],
    right: ["Correct! The JAMB marking scheme just smiled at YOU."],
  },
  5: {
    wrong: [
      "CONFIDENCE: 100. DIRECTION: missing. You missed like a danfo driver shouting 'enter with change' straight past the bus stop. Reverse, champ!",
      "You failed so loudly the whiteboard filed a noise complaint. Lucky for you, Proffy charges per comeback — step back and attack!",
    ],
    right: ["PERFECT! The ancestors of mathematics just nodded at YOU."],
  },
};

function clampLevel(level: number): number {
  if (!Number.isFinite(level)) return 2;
  return Math.max(0, Math.min(5, Math.floor(level)));
}

/**
 * Calibrated roast. Returns null when no roast should be applied:
 * distressed, level 0, or Be Nice mode. Roasts target the LEARNER and the
 * mistake (your confidence, your guessing, your skipped steps) — never tribe,
 * faith, family, background, or genuine struggle.
 */
export function roastFor(
  level: number,
  wrong: boolean,
  attempt: number,
  distressed: boolean,
): string | null {
  if (distressed) return null;
  const lv = clampLevel(level);
  if (lv === 0) return null;
  const bank = ROAST_BANK[lv];
  if (!bank) return null;
  const pool = wrong ? bank.wrong : bank.right;
  if (pool.length === 0) return null;
  // Correct answers get praise, not roasts, except levels >=3 add a playful tail.
  if (!wrong && lv < 3) return pool[attempt % pool.length];
  if (!wrong) return pool[attempt % pool.length];
  return pool[attempt % pool.length];
}

export interface SpeechInput {
  state: LessonState;
  correct: boolean;
  roast: string | null;
  distressed: boolean;
  examMode?: boolean;
  topicTitle?: string;
}

/** Short tutor utterance, always ≤60 words. Roast is appended only as flavour after the teaching point. */
export function buildSpeech(input: SpeechInput): string {
  const { state, correct, roast, distressed, examMode, topicTitle } = input;
  const topic = topicTitle ? ` on ${topicTitle}` : "";
  let core: string;
  if (distressed) {
    core = correct
      ? `I hear you, and you still got it right${topic}. Breathe — one step at a time. You are making progress.`
      : `I hear you — this part${topic} is tough, and struggling here is normal. Let's slow down and take just one small step together.`;
  } else if (correct) {
    core =
      state === "WRAP_UP"
        ? `Locked in${topic}! You nailed the exact step examiners award. That is mastery — let's bank it.`
        : `Yes${topic}! Exact step, exact mark. Hold that method — next one builds on it.`;
  } else {
    core =
      state === "WRAP_UP"
        ? `Not yet${topic} — but look: the error was in one step, not the whole method. Note it, and it becomes free marks next time.`
        : examMode
          ? `Not quite${topic}. In exam mode: cover the options, redo the key step, then commit. Try again.`
          : `Not quite${topic}. The working slipped at one step — find it, fix it, and the answer follows. Try again.`;
  }
  const words = core.split(/\s+/);
  const trimmed = words.length > 60 ? words.slice(0, 60).join(" ") : core;
  if (roast && !distressed) {
    const tail = roast.split(/\s+/).slice(0, 25).join(" ");
    return `${trimmed} ${tail}`.split(/\s+/).slice(0, 60).join(" ");
  }
  return trimmed;
}

export interface NextStateInput {
  correct: boolean;
  attempt: number;
  distressed: boolean;
  open?: boolean;
}

export function nextState(current: LessonState, input: NextStateInput): LessonState {
  const { correct, attempt, distressed } = input;
  switch (current) {
    case "HOOK":
      return "EXPLAIN";
    case "EXPLAIN":
      return "CHECK";
    case "CHECK":
      return "EVALUATE";
    case "EVALUATE":
      if (correct) return "WRAP_UP";
      return "ADAPT";
    case "ADAPT":
      if (distressed) return "ADAPT";
      if (correct) return "WRAP_UP";
      return attempt >= 2 ? "WRAP_UP" : "CHECK";
    case "WRAP_UP":
      return "WRAP_UP";
    default:
      return "CHECK";
  }
}

/** Mood selector shared by the turn route. */
export function moodFor(opts: { correct: boolean; attempt: number; distressed: boolean }): Mood {
  if (opts.distressed) return "empathetic";
  if (opts.correct) return opts.attempt === 0 ? "celebratory" : "encouraging";
  if (opts.attempt >= 2) return "stern";
  return "playful";
}

/** Mastery delta: correct answers build, wrong answers cost a little. */
export function masteryDelta(correct: boolean, open: boolean): number {
  if (open) return 0;
  return correct ? 0.15 : -0.05;
}

export function clampRoastLevel(level: number, age?: number | null): number {
  const lv = clampLevel(level);
  if (typeof age === "number" && age >= 16 && age <= 17) return Math.min(lv, 3);
  return lv;
}
