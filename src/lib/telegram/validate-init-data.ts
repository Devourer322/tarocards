import { createHmac, timingSafeEqual } from "node:crypto";

export type ValidatedInitData = {
  params: URLSearchParams;
  authDate: number;
};

export function buildDataCheckString(params: URLSearchParams): string {
  const pairs: Array<[string, string]> = [];

  for (const [key, value] of params.entries()) {
    if (key === "hash") {
      continue;
    }
    pairs.push([key, value]);
  }

  pairs.sort(([a], [b]) => a.localeCompare(b));

  return pairs.map(([key, value]) => `${key}=${value}`).join("\n");
}

function computeInitDataHash(dataCheckString: string, botToken: string): string {
  const secretKey = createHmac("sha256", "WebAppData").update(botToken).digest();
  return createHmac("sha256", secretKey).update(dataCheckString).digest("hex");
}

export function validateTelegramInitData(
  initData: string,
  botToken: string,
  maxAgeSec: number
): ValidatedInitData | null {
  const trimmed = initData.trim();
  if (!trimmed) {
    return null;
  }

  const params = new URLSearchParams(trimmed);
  const hash = params.get("hash");
  if (!hash) {
    return null;
  }

  const dataCheckString = buildDataCheckString(params);
  const expected = computeInitDataHash(dataCheckString, botToken);

  try {
    const expectedBuf = Buffer.from(expected, "hex");
    const actualBuf = Buffer.from(hash, "hex");
    if (expectedBuf.length !== actualBuf.length || !timingSafeEqual(expectedBuf, actualBuf)) {
      return null;
    }
  } catch {
    return null;
  }

  const authDateRaw = params.get("auth_date");
  const authDate = authDateRaw ? Number.parseInt(authDateRaw, 10) : Number.NaN;
  if (!Number.isFinite(authDate)) {
    return null;
  }

  const ageSec = Math.floor(Date.now() / 1000) - authDate;
  if (ageSec < 0 || ageSec > maxAgeSec) {
    return null;
  }

  return { params, authDate };
}