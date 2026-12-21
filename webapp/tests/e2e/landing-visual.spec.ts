import { test, expect } from "@playwright/test";

test.describe("Landing visual baselines", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toBeVisible({ timeout: 15_000 });
  });

  test("hero snapshot", async ({ page }) => {
    const hero = page.locator("h1");
    await expect(hero).toBeVisible();
    await expect(page).toHaveScreenshot("landing-hero.png", {
      clip: { x: 0, y: 0, width: 1280, height: 720 },
    });
  });

  test("readings section snapshot", async ({ page }) => {
    const section = page.locator("#tarot-readings");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toHaveScreenshot("landing-readings.png");
  });

  test("pricing snapshot", async ({ page }) => {
    const section = page.locator("#pricing");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toHaveScreenshot("landing-pricing.png");
  });

  test("footer snapshot", async ({ page }) => {
    const footer = page.locator("#footer");
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toHaveScreenshot("landing-footer.png");
  });
});

test.describe("Mobile pricing compare", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test.beforeEach(async ({ page }) => {
    await page.goto("/#pricing", { waitUntil: "domcontentloaded" });
  });

  test("pricing mobile compare snapshot", async ({ page }) => {
    const block = page.getByTestId("pricing-mobile-compare");
    await block.scrollIntoViewIfNeeded();
    await expect(block).toHaveScreenshot("landing-pricing-mobile.png");
  });
});