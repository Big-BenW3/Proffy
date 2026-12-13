# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Bun + Hono API + static frontend (Tailwind CDN, Rough.js, KaTeX) for dev speed and Playwright proof; prod migrates to Next.js App Router + Neon Postgres. SQLite via bun:sqlite in dev, Neon serverless Postgres in prod behind DATABASE_URL switch. (Inferred from explicit brief; user delegated decisions, asked for autonomous build.)

## Users

Primary: Senior Secondary students SSS1-SSS3 + private candidates preparing for WAEC/SSCE, NECO, JAMB UTME in Nigeria, on low-end Android + cellular data. Age-gated 16+ at signup; 16-17 capped roast_level 3.

## Product Purpose

Charismatic outfit-swapping AI tutor (Proffy) on interactive whiteboard delivering bite-size exam-mastery lessons, exam-style drills, and calibrated roasts of YOU and your mistakes — without sacrificing accuracy. Success = improved mastery map (locked/learning/shaky/solid) + SM-2 retention.

## Positioning

Entertainment drives retention; curriculum-grounded pedagogy drives mastery. Single 2D active chibi mascot + declarative whiteboard (Rough.js + KaTeX) + strict FSM lesson loop + deterministic grading, vs generic chat tutors.

## Operating Context

Flows: Landing hero + 6-turn guest sandbox (Redis/ephemeral → migrated on signup) → Magic-link/Google auth → 5-step onboarding (<45s) → FSM teaching loop (HOOK→EXPLAIN→CHECK→EVALUATE→ADAPT→WRAP_UP) → dashboard/mastery. Low-data, sub-2s turns, SSE 3-event stream (meta/board/speech).

## Capabilities and Constraints

7 launch subjects (Math, English, Physics, Chemistry, Biology, Economics, Civic) seeded in lessons/ (120 ultra-detailed files, 300+ lines each). JAMB MCQ + WAEC step modes + foundation fallback. Safety: distress breaker, 70/30 pedagogy/humor, Be Nice toggle, <80ms moderation. Voice TTS deferred (v1.5); Groq Whisper STT key-ready for mic input. Undecided: final Rive .riv vendor asset — shipping animated SVG chibi placeholder with same state inputs.

## Brand Commitments

Name: Proffy. Light playful Sky Lemon theme, Baloo 2 + Nunito, 3D depth hero bg, 3D-clay + sticker corners, chibi chunky cat everywhere-buddy, unified cream board. (Confirmed from user answers.)

## Evidence on Hand

content/syllabus/*.json (7), content/notes/* (120 shallow), lessons/* (120 ultra-detailed 300-550 lines). No Rive .riv yet; no real user data.

## Product Principles

1. Accuracy over banter — Proffy roasts you and your mistakes, never background, tribe, faith, family, or genuine distress.
2. Bite-size boards beat walls of text (≤60 words/turn).
3. Deterministic grading before LLM praise.
4. Low-data + fast turns for Nigerian mobile.
5. Every wrong answer teaches the exact step.

## Accessibility & Inclusion

Prefers-reduced-motion respected; touch-safe hover gating; 16+ age gate; high-contrast text on light ground.
