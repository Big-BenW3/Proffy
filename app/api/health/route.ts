import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  try {
    const db = getDb();
    await db.query("SELECT 1 AS ok");
    return NextResponse.json({ ok: true, db: db.kind });
  } catch (err) {
    return NextResponse.json(
      { ok: false, db: "error", error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}
