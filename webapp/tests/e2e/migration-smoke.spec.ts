import { test, expect } from "@playwright/test";
import { IMPLEMENTED_READING_IDS } from "../../src/lib/practices/implemented-readings";
import { defaultLocale } from "../../src/i18n/locales";
import { messagesByLocale } from "../../src/i18n/messages";

const localeMessages = messagesByLocale[defaultLocale];
const { practices: localePractices } = localeMessages;
const { header } = localeMessages;

test.describe("Migration smoke (wave 5)", () => {
  test("sitemap lists public catalog routes", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.ok()).toBeTruthy();
    const body = await response.text();
    expect(body).toContain("/numerology");
    expect(body).toContain("/astrology");
    expect(body).toContain("/runes");
  });

  test("robots disallows private and api paths", async ({ request }) => {
    const response = await request.get("/robots.txt");
    expect(response.ok()).toBeTruthy();
    const body = await response.text();
    expect(body).toContain("Disallow: /api/");
    expect(body).toContain("Disallow: /history");
  });

  test("api health", async ({ request }) => {
    const response = await request.get("/api/health");
    expect(response.ok()).toBeTruthy();
  });

  test("get started opens sign-in for guests", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: header.getStarted }).click();
    await expect(page.locator("#auth-modal-title")).toBeVisible();
  });

  test("practice picker exposes 19 implemented readings", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => {
      window.dispatchEvent(
        new CustomEvent("arcana:e2e-open-picker", { detail: { practiceId: "tarot" } }),
      );
    });
    await expect(page.locator("#practice-picker-title")).toBeVisible();
    const dialog = page.locator('[aria-labelledby="practice-picker-title"]');

    const practiceTabs = localePractices.services.map((service) => ({
      id: service.id,
      title: service.title,
    }));

    for (const tab of practiceTabs) {
      await dialog.getByRole("button", { name: new RegExp(tab.title, "i") }).click();
      const readings = localePractices.readings[tab.id];
      for (const reading of readings) {
        const item = page.locator(`[data-reading-id="${reading.id}"]`);
        await expect(item).toBeVisible();
        const implemented = IMPLEMENTED_READING_IDS.includes(
          reading.id as (typeof IMPLEMENTED_READING_IDS)[number],
        );
        await expect(item).toHaveAttribute(
          "data-implemented",
          implemented ? "true" : "false",
        );
      }
    }

    const implementedInPicker = await page
      .locator('[data-implemented="true"]')
      .count();
    expect(implementedInPicker).toBe(IMPLEMENTED_READING_IDS.length);
  });

  test("catalog pages render", async ({ page }) => {
    for (const path of ["/numerology", "/runes", "/astrology", "/horoscope"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect(page.locator("main h1").first()).toBeVisible();
    }
  });
});

test.describe("Auth session (optional)", () => {
  test.skip(!process.env.AUTH_SECRET, "requires AUTH_SECRET in webServer env");

  test("session endpoint responds without 500", async ({ request }) => {
    const response = await request.get("/api/auth/session");
    expect(response.status()).not.toBe(500);
  });
});