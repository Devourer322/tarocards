import { createSign } from "node:crypto";

let cachedJwt: { value: string; expiresAtMs: number } | null = null;

function base64Url(input: string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/u, "");
}

export function getAppleStoreJwt(): string {
  if (cachedJwt && cachedJwt.expiresAtMs > Date.now()) {
    return cachedJwt.value;
  }

  const issuerId = process.env.APPLE_ISSUER_ID!.trim();
  const keyId = process.env.APPLE_KEY_ID!.trim();
  const privateKey = process.env.APPLE_PRIVATE_KEY!.replace(/\\n/g, "\n").trim();
  const bundleId = process.env.APPLE_BUNDLE_ID!.trim();

  const nowSec = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "ES256", kid: keyId, typ: "JWT" }));
  const payload = base64Url(
    JSON.stringify({
      iss: issuerId,
      iat: nowSec,
      exp: nowSec + 1200,
      aud: "appstoreconnect-v1",
      bid: bundleId,
    }),
  );

  const signatureInput = `${header}.${payload}`;
  const sign = createSign("SHA256");
  sign.update(signatureInput);
  sign.end();

  const signature = sign
    .sign({ key: privateKey, dsaEncoding: "ieee-p1363" })
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/u, "");

  const jwt = `${signatureInput}.${signature}`;
  cachedJwt = { value: jwt, expiresAtMs: Date.now() + 1_100_000 };

  return jwt;
}