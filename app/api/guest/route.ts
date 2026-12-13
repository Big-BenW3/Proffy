import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

function guestId(): string {
  return `guest_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export async function GET() {
  return NextResponse.json({ guest: true, hint: "POST to create a guest user" });
}

export async function POST(req: Request) {
  let body: { age?: number; roast_level?: number } = {};
  try {
    body = (await req.json()) as typeof body;
  } catch {
    body = {};
  }
  const user_id = guestId();
  const now = new Date().toISOString();
  const roast_level = typeof body.roast_level === "number" ? Math.max(0, Math.min(5, body.roast_level)) : 2;
  try {
    const db = getDb();
    await db.run("INSERT INTO users (id, created_at, age, roast_level) VALUES (?, ?, ?, ?)", [
      user_id,
      now,
      body.age ?? null,
      roast_level,
    ]);
  } catch (err) {
    return NextResponse.json(
      { error: "db_write_failed", detail: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
  return NextResponse.json({ user_id, guest: true, roast_level, created_at: now });
}
