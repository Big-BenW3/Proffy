import fs from "node:fs";
import path from "node:path";

export const SUBJECTS = [
  "math",
  "english",
  "physics",
  "chemistry",
  "biology",
  "economics",
  "civic",
] as const;

export type SubjectSlug = (typeof SUBJECTS)[number];

/** Map request slug -> lessons/ directory name. Accepts long aliases too. */
const DIR_MAP: Record<string, string> = {
  math: "mathematics",
  mathematics: "mathematics",
  english: "english",
  physics: "physics",
  chemistry: "chemistry",
  biology: "biology",
  economics: "economics",
  civic: "civic",
};

/** Map directory/request slug -> canonical short slug. */
const CANONICAL: Record<string, SubjectSlug> = {
  math: "math",
  mathematics: "math",
  english: "english",
  physics: "physics",
  chemistry: "chemistry",
  biology: "biology",
  economics: "economics",
  civic: "civic",
};

export function listSubjects(): SubjectSlug[] {
  return [...SUBJECTS];
}

export function normalizeSubject(subject: string): SubjectSlug | null {
  const s = subject.trim().toLowerCase();
  return CANONICAL[s] ?? null;
}

function lessonsDir(subject: string): string | null {
  const dir = DIR_MAP[subject.trim().toLowerCase()];
  if (!dir) return null;
  const full = path.join(process.cwd(), "lessons", dir);
  if (!fs.existsSync(full)) return null;
  return full;
}

export interface TopicInfo {
  topic_id: string;
  title: string;
  file: string;
}

function parseFrontmatter(raw: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (!raw.startsWith("---")) return out;
  const end = raw.indexOf("\n---", 3);
  if (end === -1) return out;
  const block = raw.slice(3, end);
  for (const line of block.split("\n")) {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*:\s*(.+?)\s*$/);
    if (m) out[m[1].toLowerCase()] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

function titleFromMarkdown(raw: string, fallback: string): string {
  const fm = parseFrontmatter(raw);
  if (fm.title) return fm.title;
  const h1 = raw.match(/^#\s+(.+)$/m);
  if (h1) return h1[1].trim();
  return fallback
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function listTopics(subject: string): TopicInfo[] {
  const dir = lessonsDir(subject);
  if (!dir) return [];
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort();
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const fm = parseFrontmatter(raw);
    const stem = file.replace(/\.md$/, "");
    return {
      topic_id: fm.topic_id || fm.topic || stem,
      title: titleFromMarkdown(raw, stem),
      file,
    };
  });
}

export interface LessonDoc {
  subject: SubjectSlug;
  topic_id: string;
  title: string;
  markdown: string;
}

export function loadLesson(subject: string, topic: string): LessonDoc | null {
  const canonical = normalizeSubject(subject);
  const dir = lessonsDir(subject);
  if (!dir || !canonical) return null;
  const want = topic.trim().toLowerCase();
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
  let match: string | null = null;
  for (const file of files) {
    const stem = file.replace(/\.md$/, "").toLowerCase();
    if (stem === want) {
      match = file;
      break;
    }
  }
  if (!match) {
    for (const file of files) {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const fm = parseFrontmatter(raw);
      const id = (fm.topic_id || fm.topic || "").toLowerCase();
      if (id === want) {
        match = file;
        break;
      }
    }
  }
  if (!match) return null;
  const raw = fs.readFileSync(path.join(dir, match), "utf8");
  const fm = parseFrontmatter(raw);
  const stem = match.replace(/\.md$/, "");
  return {
    subject: canonical,
    topic_id: fm.topic_id || fm.topic || stem,
    title: titleFromMarkdown(raw, stem),
    markdown: raw.slice(0, 12000),
  };
}
