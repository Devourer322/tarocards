import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { test } from "node:test";
import { buildDataCheckString, validateTelegramInitData } from "./validate-init-data";

function signInitData(botToken: string, fields: Record<string, string>): string {
  const params = new URLSearchParams(fields);
  const dataCheckString = buildDataCheckString(params);
  const secretKey = createHmac("sha256", "WebAppData").update(botToken).digest();
  const hash = createHmac("sha256", secretKey).update(dataCheckString).digest("hex");
  params.set("hash", hash);
  return params.toString();
}

test("validateTelegramInitData принимает корректную подпись", () => {
  const botToken = "7000000000:TEST-BOT-TOKEN-FOR-UNIT";
  const user = JSON.stringify({ id: 42, first_name: "Тест" });
  const authDate = String(Math.floor(Date.now() / 1000));
  const initData = signInitData(botToken, { user, auth_date: authDate });

  const result = validateTelegramInitData(initData, botToken, 86_400);
  assert.ok(result);
  assert.equal(result?.authDate, Number.parseInt(authDate, 10));
});

test("validateTelegramInitData отклоняет подменённый hash", () => {
  const botToken = "7000000000:TEST-BOT-TOKEN-FOR-UNIT";
  const initData = signInitData(botToken, {
    user: JSON.stringify({ id: 1, first_name: "A" }),
    auth_date: String(Math.floor(Date.now() / 1000)),
  });

  const tampered = initData.replace(/hash=[^&]+/, "hash=deadbeef");

  assert.equal(validateTelegramInitData(tampered, botToken, 86_400), null);
});

test("validateTelegramInitData отклоняет просроченный auth_date", () => {
  const botToken = "7000000000:TEST-BOT-TOKEN-FOR-UNIT";
  const oldAuthDate = String(Math.floor(Date.now() / 1000) - 200_000);
  const initData = signInitData(botToken, {
    user: JSON.stringify({ id: 1, first_name: "A" }),
    auth_date: oldAuthDate,
  });

  assert.equal(validateTelegramInitData(initData, botToken, 86_400), null);
});