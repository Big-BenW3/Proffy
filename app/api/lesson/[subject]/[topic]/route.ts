import { NextResponse } from "next/server";
import { loadLesson, normalizeSubject } from "@/lib/lessons";

export const runtime = "nodejs";

export async function GET(_req: Request, ctx: { params: { subject: string; topic: string } }) {
  const canonical = normalizeSubject(ctx.params.subject);
  if (!canonical) {
    return NextResponse.json({ error: "unknown_subject" }, { status: 404 });
  }
  const doc = loadLesson(canonical, ctx.params.topic);
  if (!doc) {
    return NextResponse.json({ error: "unknown_topic" }, { status: 404 });
  }
  return NextResponse.json({ subject: doc.subject, topic_id: doc.topic_id, markdown: doc.markdown });
}
