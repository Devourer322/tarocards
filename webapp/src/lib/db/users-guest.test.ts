import assert from "node:assert/strict";
import { test } from "node:test";
import { isGuestUser } from "./users";

test("isGuestUser — без привязок", () => {
  assert.equal(
    isGuestUser({ email: null, googleId: null, appleId: null, telegramId: null }),
    true,
  );
});

test("isGuestUser — с Google", () => {
  assert.equal(
    isGuestUser({ email: null, googleId: "g1", appleId: null, telegramId: null }),
    false,
  );
});

test("isGuestUser — с Apple", () => {
  assert.equal(
    isGuestUser({ email: null, googleId: null, appleId: "a1", telegramId: null }),
    false,
  );
});