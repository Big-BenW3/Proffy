import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  try {
    const db = getDb();
    const rows = await db.query("SELECT id, user_id, roast, rating, created_at FROM roast_feedback ORDER BY id DESC LIMIT 20");
    return NextResponse.json({ feedback: rows });
  } catch (err) {
    return NextResponse.json(
      { error: "db_read_failed", detail: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  let body: { user_id?: string; roast?: string; rating?: number };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  if (!body.roast || typeof body.rating !== "number") {
    return NextResponse.json({ error: "roast_and_rating_required" }, { status: 400 });
  }
  if (body.rating < 1 || body.rating > 5) {
    return NextResponse.json({ error: "rating_must_be_1_to_5" }, { status: 400 });
  }
  try {
    const db = getDb();
    const now = new Date().toISOString();
    const res = await db.run(
      "INSERT INTO roast_feedback (user_id, roast, rating, created_at) VALUES (?, ?, ?, ?)",
      [body.user_id ?? null, body.roast.slice(0, 2000), Math.floor(body.rating), now],
    );
    return NextResponse.json({ ok: true, id: res.lastInsertRowid });
  } catch (err) {
    return NextResponse.json(
      { error: "db_write_failed", detail: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}
