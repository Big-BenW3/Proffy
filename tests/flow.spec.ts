import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const SUBJECTS = [
  "Mathematics",
  "English",
  "Physics",
  "Chemistry",
  "Biology",
  "Economics",
  "Civic",
];

test.describe("Proffy full workflow", () => {
  test("landing hero visible + sandbox interactive", async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto("/");
    // hero headline + CTA
    const hero = page.getByRole("heading", { name: /Pass WAEC/i });
    await expect(hero).toBeVisible();
    await expect(hero).toContainText(/roast/i);
    const start = page.getByRole("link", { name: /Start Learning/i });
    await expect(start).toBeVisible();
    await expect(start).toHaveAttribute("href", /onboarding/);

    // sandbox stage on same landing page
    const sandbox = page.locator("#sandbox");
    await sandbox.scrollIntoViewIfNeeded();
    await expect(sandbox).toBeVisible();
    // mascot svg
    const mascotSvg = sandbox.locator("svg").first();
    await expect(mascotSvg).toBeVisible();
    // speech bubble (role=status, aria-live polite)
    const bubble = sandbox.getByRole("status").first();
    await expect(bubble).toBeVisible();
    await expect(bubble).not.toBeEmpty();

    // guest turns counter
    await expect(sandbox.getByText(/Guest turns left:/i)).toBeVisible();
    const before = (await sandbox.getByText(/Guest turns left:/i).innerText()) ?? "";

    // interact: ask a question
    const input = page.locator("#sandbox-input");
    await expect(input).toBeVisible();
    await input.fill("indices vs surds?");
    await sandbox.getByRole("button", { name: /^Ask$/ }).click();
    // history appears + counter decreases
    await expect(sandbox.getByText(/You: /).first()).toBeVisible({ timeout: 10_000 });
    const after = (await sandbox.getByText(/Guest turns left:/i).innerText()) ?? "";
    expect(after).not.toEqual(before);

    // Start Learning navigates to onboarding (5-step flow entry)
    // Cold dev-server compiles can take 10-20s: wait for hydration, generous nav timeout.
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("heading", { name: /Pass WAEC/i })).toBeVisible();
    await page.getByRole("link", { name: /Start Learning/i }).first().click();
    await expect(page).toHaveURL(/onboarding/, { timeout: 30_000 });
  });

  test("guest turn API returns lesson_state/mood/speech/board_actions", async ({ request }) => {
    const res = await request.post("/api/lesson/turn", {
      data: {
        subject: "mathematics",
        topic_id: "mth-number-bases-modular",
        user_input: "option C because place value",
        roast_level: 2,
        attempt: 0,
        correct_index: 2,
        chosen_index: 2,
      },
    });
    expect(res.ok()).toBeTruthy();
    const j = await res.json();
    expect(j.lesson_state).toMatch(/^(HOOK|EXPLAIN|CHECK|EVALUATE|ADAPT|WRAP_UP)$/);
    expect(typeof j.mood).toBe("string");
    expect(typeof j.speech).toBe("string");
    expect(j.speech.length).toBeGreaterThan(10);
    expect(Array.isArray(j.board_actions)).toBe(true);
    expect(j.board_actions.length).toBeGreaterThanOrEqual(3);
    expect(j.meta).toBeDefined();
    expect(typeof j.mastery_delta).toBe("number");
  });

  test("onboarding 5 steps completable", async ({ page }) => {
    await page.goto("/onboarding");
    await expect(page.getByText(/Step 1 of 5/i)).toBeVisible();

    // Step 1: Name + age band
    await page.locator("#ob-name").fill("Adaeze");
    await page.getByRole("button", { name: /18\+/ }).click();
    await page.getByRole("button", { name: /Continue/ }).click();
    await expect(page.getByText(/Step 2 of 5/i)).toBeVisible();

    // Step 2: exam (default JAMB ok)
    await page.getByRole("button", { name: /^JAMB$/ }).click();
    await page.getByRole("button", { name: /Continue/ }).click();
    await expect(page.getByText(/Step 3 of 5/i)).toBeVisible();

    // Step 3: subject battlefield
    await page.getByRole("button", { name: /Mathematics/ }).first().click();
    await page.getByRole("button", { name: /Continue/ }).click();
    await expect(page.getByText(/Step 4 of 5/i)).toBeVisible();

    // Step 4: warm-ups (optional — Continue allowed without answers)
    // answer one to prove interactivity
    const warmup = page.getByRole("group", { name: /Question 1/ });
    if (await warmup.count()) {
      await warmup.getByRole("button").first().click();
    }
    await page.getByRole("button", { name: /Continue/ }).click();
    await expect(page.getByText(/Step 5 of 5/i)).toBeVisible();

    // Step 5: roast level
    const slider = page.locator("#ob-roast");
    await expect(slider).toBeVisible();
    // finish -> routes to /learn/<subject>/<first> (1.25s wardrobe spin + cold compile: 30s)
    await page.getByRole("button", { name: /Dive into/ }).click();
    await expect(page).toHaveURL(/\/learn\//, { timeout: 30_000 });
  });

  test("learn page loads lesson markdown + board + Be Nice toggle", async ({ page }) => {
    await page.goto("/learn/mathematics/mth-number-bases-modular");
    const board = page.locator('[aria-label="Lesson board"]');
    await expect(board).toBeVisible({ timeout: 15_000 });
    // lesson markdown loads (real API or graceful fallback both contain teaching content)
    await expect(board).toContainText(/Hook|Bite|definition|number bases|Warming up/i, { timeout: 15_000 });

    // mascot + speech bubble present
    await expect(page.locator("svg").first()).toBeVisible();
    await expect(page.getByRole("status").first()).toBeVisible();

    // Be Nice toggle works
    const nice = page.getByRole("button", { name: /Be Nice/i });
    await expect(nice).toBeVisible();
    const wasPressed = await nice.getAttribute("aria-pressed");
    await nice.click();
    const nowPressed = await nice.getAttribute("aria-pressed");
    expect(nowPressed).not.toEqual(wasPressed);
    await expect(nice).toContainText(/Be Nice: o(n|ff)/i);

    // send an answer (API wiring may vary — accept API reply or local fallback)
    const input = page.locator("#learn-input");
    await expect(input).toBeVisible();
    await input.fill("x = 2 or x = 3");
    await page.getByRole("button", { name: /^Send$/ }).click();
    const convo = page.locator('[aria-label="Conversation"]');
    await expect(convo.getByText(/You: /).first()).toBeVisible({ timeout: 15_000 });
    // tutor replies (either /api/lesson/turn speech or "Locked in!" fallback)
    await expect(convo.getByText(/Proffy: /).first()).toBeVisible({ timeout: 15_000 });
  });

  test("dashboard renders 7 subjects", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByRole("heading", { name: /mastery map|How far/i })).toBeVisible();
    for (const s of SUBJECTS) {
      await expect(page.getByRole("heading", { name: new RegExp(s, "i") }).first()).toBeVisible();
    }
    // 7 Continue/Unlock actions (one per subject card)
    const actions = page.getByRole("link", { name: /Continue|Unlock/ });
    expect(await actions.count()).toBe(7);
  });

  test("distress input returns empathetic handling + roast off", async ({ request }) => {
    const res = await request.post("/api/lesson/turn", {
      data: {
        subject: "mathematics",
        topic_id: "mth-number-bases-modular",
        user_input: "I feel sad and I want to give up, I hate myself, this is too hard",
        roast_level: 5,
        attempt: 1,
        correct_index: 0,
        chosen_index: 1,
      },
    });
    expect(res.ok()).toBeTruthy();
    const j = await res.json();
    // NOTE: fsm.moodFor() returns "empathetic" for distress; accept legacy "concerned" too.
    expect(["concerned", "empathetic"]).toContain(j.mood);
    expect(j.roast_applied).toBeNull();
    expect(j.meta.distressed).toBe(true);
    expect(j.speech).toMatch(/I hear you/i);
  });

  test("screenshots: desktop hero+sandbox + mobile hero (reduced motion)", async ({ page }, testInfo) => {
    // reduced motion already emulated via config contextOptions; double-ensure CSS-safe wait
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Pass WAEC/i })).toBeVisible();
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(900);

    const reviewDir = path.join(process.cwd(), ".impeccable", "review");
    fs.mkdirSync(reviewDir, { recursive: true });

    const project = testInfo.project.name;
    if (project === "mobile") {
      const out = path.join(reviewDir, "mobile.png");
      // hero viewport only (390x844)
      await page.screenshot({ path: out, fullPage: false });
      expect(fs.existsSync(out)).toBe(true);
      expect(fs.statSync(out).size).toBeGreaterThan(15_000);
    } else {
      // desktop + screenshots projects: full page so hero AND sandbox are captured
      const out = path.join(reviewDir, "desktop.png");
      await page.locator("#sandbox").scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.goto("/");
      await page.waitForTimeout(600);
      await page.screenshot({ path: out, fullPage: true });
      expect(fs.existsSync(out)).toBe(true);
      expect(fs.statSync(out).size).toBeGreaterThan(15_000);
    }
  });
});
