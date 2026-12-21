import assert from "node:assert/strict";
import { test } from "node:test";
import { isGuestUser } from "./users";

test("isGuestUser — без привязок", () => {
  assert.equal(isGuestUser({ email: null, googleId: null, telegramId: null }), true);
});

test("isGuestUser — с Google", () => {
  assert.equal(
    isGuestUser({ email: null, googleId: "g1", telegramId: null }),
    false,
  );
});