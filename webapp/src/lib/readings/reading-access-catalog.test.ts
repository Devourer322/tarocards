import test from "node:test";
import assert from "node:assert/strict";
import { getReadingAccessUi } from "./reading-access-catalog";

test("premium user — без бейджей и с canStart", () => {
  const ui = getReadingAccessUi("tarot-daily", { subscriptionPlan: "PLUS", availablePractice: 0 }, null);
  assert.equal(ui.badge, null);
  assert.equal(ui.canStart, true);
});

test("free — tarot-daily только премиум", () => {
  const ui = getReadingAccessUi(
    "tarot-daily",
    {
      subscriptionPlan: "FREE",
      availablePractice: 2,
      onboardingCompletedAt: "2026-01-01T00:00:00.000Z",
    },
    null,
  );
  assert.equal(ui.badge, "Доступно с премиумом");
  assert.equal(ui.canStart, false);
  assert.equal(ui.requiresPremium, true);
});

test("free — tarot-daily в онбординге без подписки", () => {
  const ui = getReadingAccessUi(
    "tarot-daily",
    { subscriptionPlan: "FREE", availablePractice: 0, onboardingCompletedAt: null },
    null,
  );
  assert.equal(ui.canStart, true);
  assert.equal(ui.requiresPremium, false);
});

test("free daily — повтор в тот же UTC-день блокируется", () => {
  const now = new Date("2026-06-15T20:00:00.000Z");
  const last = new Date("2026-06-15T08:00:00.000Z");
  const ui = getReadingAccessUi(
    "num-daily",
    { subscriptionPlan: "FREE", availablePractice: 2 },
    last,
  );
  assert.equal(ui.canStart, false);
  assert.match(ui.badge ?? "", /Сегодня уже было/);
});