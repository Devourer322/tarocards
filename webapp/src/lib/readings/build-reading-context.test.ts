import assert from "node:assert/strict";
import { test } from "node:test";
import { buildReadingContext } from "./build-reading-context";

test("buildReadingContext num-daily возвращает пустой context", () => {
  const result = buildReadingContext("num-daily", {});
  assert.ok(result);
  assert.deepEqual(result.context, {});
});

test("buildReadingContext tarot-yes-no требует question", () => {
  assert.equal(buildReadingContext("tarot-yes-no", {}), null);
  const ok = buildReadingContext("tarot-yes-no", { question: "Стоит ли менять работу?" });
  assert.ok(ok);
  assert.equal(typeof ok.context.question, "string");
  assert.ok(Array.isArray(ok.context.cardIds));
});

test("buildReadingContext num-destiny требует birthDate", () => {
  assert.equal(buildReadingContext("num-destiny", {}), null);
  const ok = buildReadingContext("num-destiny", { birthDate: "1990-05-15" });
  assert.ok(ok);
  assert.equal(ok.context.birthDate, "1990-05-15");
});

test("buildReadingContext tarot-daily принимает cardId", () => {
  const ok = buildReadingContext("tarot-daily", { cardId: "fool" });
  assert.ok(ok);
  assert.equal(ok.context.cardId, "fool");
  assert.equal(ok.headline, "Дурак");
});