import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { loadLesson, normalizeSubject } from "@/lib/lessons";
import {
  buildSpeech,
  clampRoastLevel,
  detectDistress,
  gradeTurn,
  masteryDelta,
  moodFor,
  nextState,
  roastFor,
  type LessonState,
  type Mood,
} from "@/lib/fsm";

export const runtime = "nodejs";

interface TurnBody {
  session_id?: string;
  user_id?: string;
  subject?: string;
  topic_id?: string;
  user_input?: string;
  roast_level?: number;
  attempt?: number;
  correct_index?: number | null;
  chosen_index?: number | null;
  is_correct?: boolean | null;
  be_nice?: boolean;
  exam_mode?: boolean;
  age?: number | null;
}

export interface BoardAction {
  id: string;
  action: "write" | "formula" | "mcq" | "highlight";
  content: string;
}

export interface TurnResult {
  lesson_state: LessonState;
  mood: Mood;
  roast_applied: string | null;
  speech: string;
  board_actions: BoardAction[];
  expected_input: { type: "mcq" | "text" | "done"; prompt: string };
  mastery_delta: number;
  meta: {
    session_id: string;
    attempt: number;
    distressed: boolean;
    graded_correct: boolean;
    open_response: boolean;
    roast_level_effective: number;
  };
}

function rid(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

async function runTurn(body: TurnBody): Promise<TurnResult> {
  const session_id = body.session_id || rid("ses");
  const user_id = body.user_id || "guest";
  const subjectRaw = body.subject ?? "math";
  const canonical = normalizeSubject(subjectRaw) ?? "math";
  const topic_id = body.topic_id ?? "intro";
  const user_input = body.user_input ?? "";
  const attempt = typeof body.attempt === "number" ? body.attempt : 0;
  const be_nice = body.be_nice === true;
  const exam_mode = body.exam_mode === true;

  const distressed = detectDistress(user_input);
  const graded = gradeTurn({
    correct_index: body.correct_index,
    chosen_index: body.chosen_index,
    is_correct: body.is_correct,
  });

  const requestedLevel = typeof body.roast_level === "number" ? body.roast_level : 2;
  const effectiveLevel =
    be_nice || distressed || exam_mode ? 0 : clampRoastLevel(requestedLevel, body.age ?? null);

  const roast_applied = graded.open
    ? null
    : roastFor(effectiveLevel, !graded.correct, attempt, distressed);

  const db = getDb();
  let current: LessonState = "CHECK";
  try {
    const rows = await db.query<{ state: string }>("SELECT state FROM lesson_sessions WHERE id = ?", [
      session_id,
    ]);
    const s = rows[0]?.state as LessonState | undefined;
    if (s === "HOOK" || s === "EXPLAIN" || s === "CHECK" || s === "EVALUATE" || s === "ADAPT" || s === "WRAP_UP") {
      current = s;
    }
  } catch {
    current = "CHECK";
  }

  const lesson_state = nextState(current, {
    correct: graded.correct,
    attempt,
    distressed,
    open: graded.open,
  });
  const mood = moodFor({ correct: graded.correct, attempt, distressed });
  const doc = loadLesson(canonical, topic_id);
  const speech = buildSpeech({
    state: lesson_state,
    correct: graded.correct,
    roast: roast_applied,
    distressed,
    examMode: exam_mode,
    topicTitle: doc?.title,
  });

  const board_actions: BoardAction[] = graded.correct
    ? [
        { id: "b1", action: "write", content: `Step check passed: ${doc?.title ?? topic_id}` },
        { id: "b2", action: "formula", content: "Bank the method — same pattern, next numbers." },
        { id: "b3", action: "highlight", content: "Key step marked for retention (SM-2)." },
      ]
    : [
        { id: "b1", action: "write", content: `Recheck one step: ${doc?.title ?? topic_id}` },
        { id: "b2", action: "mcq", content: "Eliminate two options by method, then commit." },
        { id: "b3", action: "highlight", content: "Exact error step to fix before retry." },
      ];

  const expected_input =
    lesson_state === "WRAP_UP"
      ? { type: "done" as const, prompt: "Lesson complete — review the board summary." }
      : body.correct_index != null
        ? { type: "mcq" as const, prompt: "Choose the correct option." }
        : { type: "text" as const, prompt: "Type your answer or working for the next step." };

  const mastery_delta = masteryDelta(graded.correct, graded.open);

  const now = new Date().toISOString();
  try {
    const existing = await db.query<{ transcript: string }>(
      "SELECT transcript FROM lesson_sessions WHERE id = ?",
      [session_id],
    );
    let transcript: unknown[] = [];
    if (existing[0]?.transcript) {
      try {
        transcript = JSON.parse(existing[0].transcript as string) as unknown[];
      } catch {
        transcript = [];
      }
    }
    transcript.push({ attempt, user_input: user_input.slice(0, 500), correct: graded.correct, at: now });
    if (existing.length === 0) {
      await db.run(
        "INSERT INTO lesson_sessions (id, user_id, subject, topic_id, state, attempt, roast_level, created_at, updated_at, transcript) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [session_id, user_id, canonical, topic_id, lesson_state, attempt + 1, effectiveLevel, now, now, JSON.stringify(transcript)],
      );
    } else {
      await db.run(
        "UPDATE lesson_sessions SET state = ?, attempt = ?, roast_level = ?, updated_at = ?, transcript = ? WHERE id = ?",
        [lesson_state, attempt + 1, effectiveLevel, now, JSON.stringify(transcript), session_id],
      );
    }
    if (!graded.open && mastery_delta !== 0) {
      const prev = await db.query<{ mastery: number }>(
        "SELECT mastery FROM topic_mastery WHERE user_id = ? AND topic_id = ?",
        [user_id, topic_id],
      );
      const base = prev[0]?.mastery ?? 0;
      const next = Math.max(0, Math.min(1, base + mastery_delta));
      const state = next >= 0.8 ? "solid" : next >= 0.5 ? "shaky" : next > 0 ? "learning" : "locked";
      await db.run(
        "INSERT INTO topic_mastery (user_id, course_slug, topic_id, mastery, state, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(user_id, topic_id) DO UPDATE SET mastery = excluded.mastery, state = excluded.state, updated_at = excluded.updated_at",
        [user_id, canonical, topic_id, next, state, now],
      );
    }
  } catch {
    // persistence is best-effort (esp. neon fallback); turn result still returns
  }

  return {
    lesson_state,
    mood,
    roast_applied,
    speech,
    board_actions,
    expected_input,
    mastery_delta,
    meta: {
      session_id,
      attempt: attempt + 1,
      distressed,
      graded_correct: graded.correct,
      open_response: graded.open,
      roast_level_effective: effectiveLevel,
    },
  };
}

function sseResponse(result: TurnResult): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const send = (event: string, data: unknown) => {
        controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
      };
      send("meta", { session_id: result.meta.session_id, lesson_state: result.lesson_state, mood: result.mood });
      for (const b of result.board_actions) send("board", b);
      send("speech", { speech: result.speech, roast_applied: result.roast_applied });
      send("done", { mastery_delta: result.mastery_delta, expected_input: result.expected_input });
      controller.close();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

export async function POST(req: Request) {
  let body: TurnBody;
  try {
    body = (await req.json()) as TurnBody;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const result = await runTurn(body);
  const url = new URL(req.url);
  if (url.searchParams.get("stream") === "sse") {
    return sseResponse(result);
  }
  return NextResponse.json(result);
}
