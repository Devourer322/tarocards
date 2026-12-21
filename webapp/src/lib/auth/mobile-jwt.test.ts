import assert from "node:assert/strict";
import { test } from "node:test";
import { SignJWT } from "jose";
import {
  MOBILE_ACCESS_TTL_SEC,
  signMobileAccessToken,
  verifyMobileAccessToken,
} from "./mobile-jwt";

const TEST_SECRET = "mobile-jwt-test-secret-32chars-min";

test("signMobileAccessToken и verifyMobileAccessToken — roundtrip", async () => {
  process.env.AUTH_SECRET = TEST_SECRET;

  const { token, expiresIn } = await signMobileAccessToken("user_test_1");

  assert.equal(expiresIn, MOBILE_ACCESS_TTL_SEC);

  const userId = await verifyMobileAccessToken(token);
  assert.equal(userId, "user_test_1");
});

test("verifyMobileAccessToken отклоняет истёкший токен", async () => {
  process.env.AUTH_SECRET = TEST_SECRET;
  const secret = new TextEncoder().encode(TEST_SECRET);
  const expired = await new SignJWT({ typ: "mobile_access" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject("user_expired")
    .setIssuedAt()
    .setExpirationTime("1s")
    .sign(secret);

  await new Promise((resolve) => setTimeout(resolve, 1100));

  assert.equal(await verifyMobileAccessToken(expired), null);
});

test("verifyMobileAccessToken отклоняет неверный typ", async () => {
  process.env.AUTH_SECRET = TEST_SECRET;
  const secret = new TextEncoder().encode(TEST_SECRET);
  const wrongTyp = await new SignJWT({ typ: "other" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject("user_x")
    .setIssuedAt()
    .setExpirationTime("60s")
    .sign(secret);

  assert.equal(await verifyMobileAccessToken(wrongTyp), null);
});