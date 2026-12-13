import { NextResponse } from "next/server";
import { listTopics, normalizeSubject } from "@/lib/lessons";

export const runtime = "nodejs";

export async function GET(_req: Request, ctx: { params: { subject: string } }) {
  const canonical = normalizeSubject(ctx.params.subject);
  if (!canonical) {
    return NextResponse.json({ error: "unknown_subject" }, { status: 404 });
  }
  const topics = listTopics(canonical);
  return NextResponse.json({ subject: canonical, topics });
}
