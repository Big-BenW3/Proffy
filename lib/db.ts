import { neon } from "@neondatabase/serverless";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

// bun:sqlite is only available under the Bun runtime. Next API routes run on
// nodejs, so statically importing it crashes every route under `next dev`.
// Lazy-load it; fall back to an in-memory stub when unavailable (proof/dev).
type BunDatabase = {
  exec(sql: string): void;
  query<T = Record<string, unknown>>(sql: string): {
    all(...params: unknown[]): T[];
    run(...params: unknown[]): { changes: number; lastInsertRowid: number | string };
  };
  close(): void;
};
const requireNode = createRequire(process.cwd() + "/package.json");
function tryLoadBunDatabase(): (new (
  path?: string,
  options?: { create?: boolean },
) => BunDatabase) | null {
  try {
    const mod = requireNode("bun:sqlite") as {
      Database: new (path?: string, options?: { create?: boolean }) => BunDatabase;
    };
    return mod.Database;
  } catch {
    return null;
  }
}

export interface DbRunResult {
  changes: number;
  lastInsertRowid: number | string | null;
}

export interface Db {
  kind: "sqlite" | "neon" | "memory";
  query<T = Record<string, unknown>>(text: string, params?: unknown[]): Promise<T[]>;
  run(text: string, params?: unknown[]): Promise<DbRunResult>;
}

const SQLITE_PATH = path.join(process.cwd(), "data", "whiskers.sqlite");

const SEED_COURSES: Array<{ slug: string; title: string }> = [
  { slug: "math", title: "Mathematics" },
  { slug: "english", title: "English Language" },
  { slug: "physics", title: "Physics" },
  { slug: "chemistry", title: "Chemistry" },
  { slug: "biology", title: "Biology" },
  { slug: "economics", title: "Economics" },
  { slug: "civic", title: "Civic Education" },
];

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  age INTEGER,
  roast_level INTEGER NOT NULL DEFAULT 2
);
CREATE TABLE IF NOT EXISTS courses (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS topic_mastery (
  user_id TEXT NOT NULL,
  course_slug TEXT NOT NULL,
  topic_id TEXT NOT NULL,
  mastery REAL NOT NULL DEFAULT 0,
  state TEXT NOT NULL DEFAULT 'locked',
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, topic_id)
);
CREATE TABLE IF NOT EXISTS lesson_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  subject TEXT NOT NULL,
  topic_id TEXT NOT NULL,
  state TEXT NOT NULL,
  attempt INTEGER NOT NULL DEFAULT 0,
  roast_level INTEGER NOT NULL DEFAULT 2,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  transcript TEXT NOT NULL DEFAULT '[]'
);
CREATE TABLE IF NOT EXISTS roast_feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT,
  roast TEXT NOT NULL,
  rating INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
`;

function isNeon(): boolean {
  const url = process.env.DATABASE_URL ?? "";
  return url.startsWith("postgres");
}

function ensureSqlite(): BunDatabase | null {
  const Ctor = tryLoadBunDatabase();
  if (!Ctor) return null;
  fs.mkdirSync(path.dirname(SQLITE_PATH), { recursive: true });
  const db = new Ctor(SQLITE_PATH, { create: true });
  db.exec(SCHEMA);
  for (const c of SEED_COURSES) {
    db.query("INSERT OR IGNORE INTO courses (id, slug, title) VALUES (?, ?, ?)").run(c.slug, c.slug, c.title);
  }
  return db;
}

let sqliteDb: BunDatabase | null | undefined;
function sqlite(): BunDatabase | null {
  if (sqliteDb === undefined) sqliteDb = ensureSqlite();
  return sqliteDb;
}

/** In-memory fallback when bun:sqlite is unavailable (Node runtime dev/proof). */
function memoryDb(): Db {
  const sessions = new Map<string, { state: string; transcript: string }>();
  return {
    kind: "memory",
    async query<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T[]> {
      if (/SELECT state FROM lesson_sessions/i.test(text)) {
        const s = sessions.get(String(params[0] ?? ""));
        return (s ? [{ state: s.state }] : []) as unknown as T[];
      }
      if (/SELECT transcript FROM lesson_sessions/i.test(text)) {
        const s = sessions.get(String(params[0] ?? ""));
        return (s ? [{ transcript: s.transcript }] : []) as unknown as T[];
      }
      if (/SELECT 1/i.test(text)) return [{ ok: 1 }] as unknown as T[];
      return [] as unknown as T[];
    },
    async run(text: string, params: unknown[] = []): Promise<DbRunResult> {
      if (/INSERT INTO lesson_sessions/i.test(text)) {
        const id = String(params[0] ?? `ses_${Date.now()}`);
        sessions.set(id, { state: String(params[4] ?? "CHECK"), transcript: String(params[9] ?? "[]") });
        return { changes: 1, lastInsertRowid: null };
      }
      if (/UPDATE lesson_sessions/i.test(text)) {
        const id = String(params[5] ?? "");
        const prev = sessions.get(id);
        sessions.set(id, {
          state: String(params[0] ?? prev?.state ?? "CHECK"),
          transcript: String(params[4] ?? prev?.transcript ?? "[]"),
        });
        return { changes: 1, lastInsertRowid: null };
      }
      return { changes: 1, lastInsertRowid: null };
    },
  };
}

/** Build a TemplateStringsArray from `?`-placeholder SQL so neon's sql-template tag can bind params. */
function neonTemplate(sql: unknown, text: string, params: unknown[]): Promise<never[] | Record<string, unknown>[]> {
  const parts = text.split("?");
  const strings = Object.assign(parts, { raw: parts }) as unknown as TemplateStringsArray;
  const fn = sql as (strings: TemplateStringsArray, ...values: unknown[]) => Promise<never[]>;
  return fn(strings, ...params) as Promise<Record<string, unknown>[]>;
}

let cached: Db | null = null;

export function getDb(): Db {
  if (cached) return cached;

  if (isNeon()) {
    const url = process.env.DATABASE_URL as string;
    const sql = neon(url);
    cached = {
      kind: "neon",
      async query<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T[]> {
        const rows = (await neonTemplate(sql, text, params)) as unknown as T[];
        return Array.isArray(rows) ? rows : [];
      },
      async run(text: string, params: unknown[] = []): Promise<DbRunResult> {
        const res = (await neonTemplate(sql, text, params)) as unknown as { rowCount?: number; length?: number };
        const changes =
          typeof (res as { rowCount?: unknown }).rowCount === "number"
            ? (res as { rowCount: number }).rowCount
            : Array.isArray(res)
              ? res.length
              : 0;
        return { changes, lastInsertRowid: null };
      },
    };
    return cached;
  }

  const db = sqlite();
  if (!db) {
    cached = memoryDb();
    return cached;
  }
  cached = {
    kind: "sqlite",
    async query<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T[]> {
      return db.query<T>(text).all(...params);
    },
    async run(text: string, params: unknown[] = []): Promise<DbRunResult> {
      const r = db.query(text).run(...params);
      return { changes: r.changes ?? 0, lastInsertRowid: r.lastInsertRowid ?? null };
    },
  };
  return cached;
}

export const __seedCourses = SEED_COURSES;
