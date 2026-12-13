/**
 * fsm.ts — pure lesson-loop state machine for Professor Whiskers.
 *
 * Contract (FSM teaching loop):
 *   HOOK -> EXPLAIN -> CHECK -> EVALUATE -> ADAPT -> CHECK ... -> WRAP_UP
 * - Deterministic grading happens BEFORE any praise/roast.
 * - Roast never touches intelligence/identity; pedagogy/humor ~70/30.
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
      "Ouch — that option was doing push-ups in the wrong compound. Let's trace the step again.",
      "Close! That answer took the wrong bus at the junction. Come back, we dey together.",
    ],
    right: ["Clean! Sharp like fresh chalk."],
  },
  2: {
    wrong: [
      "Eh?! That answer fumbled like a goalkeeper with soap on his gloves. Pick the ball and let's redo the step.",
      "My whiskers twitched — that option is doing shakara where e no belong. Back to the working!",
    ],
    right: ["Correct! Even the chalk is applauding."],
  },
  3: {
    wrong: [
      "Haba! That answer entered the wrong classroom and sat down with confidence. Stand up, let's walk the steps again.",
      "Your brain said 'trust me' and then took you to the wrong motor park. No wahala — recheck the step.",
    ],
    right: ["Na so! Correct with chest. WAEC is shaking."],
  },
  4: {
    wrong: [
      "Kai! That option is collecting salary for a job it did not do. Sack it and hire the correct step.",
      "That answer behaved like NEPA — disappeared when needed most. Let's restore power to the working.",
    ],
    right: ["Correct! JAMB marking scheme just smiled."],
  },
  5: {
    wrong: [
      "HA! That answer came with full confidence and zero direction — like a danfo driver who missed the last bus stop but kept shouting 'enter with change!' Reverse and recheck!",
      "That option failed so spectacularly the whiteboard asked for hazard allowance. Luckily, failure is just data — step back and attack!",
    ],
    right: ["PERFECT! The ancestors of mathematics just nodded."],
  },
};

function clampLevel(level: number): number {
  if (!Number.isFinite(level)) return 2;
  return Math.max(0, Math.min(5, Math.floor(level)));
}

/**
 * Calibrated roast. Returns null when no roast should be applied:
 * distressed, level 0, or a correct answer on low levels only roasts lightly.
 * Roasts target the ANSWER's behaviour, never the learner's intelligence/identity.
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
