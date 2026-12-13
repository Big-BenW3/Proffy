import { test, expect } from "@playwright/test";
import path from "node:path";
import fs from "node:fs";

const SHOTS = path.join(process.cwd(), "screenshots");

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
] as const;

for (const vp of VIEWPORTS) {
  test.describe(`gallery ${vp.name}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test.beforeEach(async ({ }, testInfo) => {
      test.skip(
        testInfo.project.name !== "screenshots",
        "gallery runs in the screenshots project only",
      );
    });

    test("landing hero", async ({ page }) => {
      await page.goto("/");
      await expect(page.getByRole("heading", { name: /Pass WAEC/i })).toBeVisible();
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(SHOTS, `after-landing-${vp.name}.png`) });
    });

    test("sandbox stage", async ({ page }) => {
      await page.goto("/");
      const sandbox = page.locator("#sandbox");
      await sandbox.scrollIntoViewIfNeeded();
      await expect(sandbox).toBeVisible();
      await page.waitForTimeout(600);
      await sandbox.screenshot({ path: path.join(SHOTS, `after-sandbox-${vp.name}.png`) });
    });

    test("onboarding", async ({ page }) => {
      await page.goto("/onboarding");
      await expect(page.getByText(/Step 1 of 5/i)).toBeVisible();
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(SHOTS, `after-onboarding-${vp.name}.png`), fullPage: false });
    });

    test("learn board", async ({ page }) => {
      await page.goto("/learn/mathematics/mth-number-bases-modular");
      await expect(page.locator('[aria-label="Lesson board"]')).toBeVisible({ timeout: 20_000 });
      await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(SHOTS, `after-learn-${vp.name}.png`), fullPage: false });
    });

    test("dashboard", async ({ page }) => {
      await page.goto("/dashboard");
      await expect(page.getByRole("heading", { name: /mastery map|How far/i })).toBeVisible();
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(SHOTS, `after-dashboard-${vp.name}.png`), fullPage: false });
    });
  });
}

test.describe("gallery manifest", () => {
  test("all shots exist", async ({ }, testInfo) => {
    test.skip(testInfo.project.name !== "screenshots", "gallery runs in the screenshots project only");
    const expected = ["before-desktop", "before-mobile"];
    for (const vp of VIEWPORTS) {
      for (const p of ["landing", "sandbox", "onboarding", "learn", "dashboard"]) {
        expected.push(`after-${p}-${vp.name}`);
      }
    }
    const missing = expected.filter((n) => !fs.existsSync(path.join(SHOTS, `${n}.png`)));
    expect(missing).toEqual([]);
  });
});
