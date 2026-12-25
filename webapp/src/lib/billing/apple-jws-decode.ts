/** Декодирует payload JWS без проверки подписи (данные уже от Apple API по TLS). */

export type AppleTransactionPayload = {
  bundleId?: string;
  productId?: string;
  expiresDate?: number | string;
  transactionId?: string;
};

export function decodeAppleJwsPayload(signed: string): AppleTransactionPayload {
  const parts = signed.split(".");
  if (parts.length < 2) {
    throw new Error("Invalid JWS");
  }

  const segment = parts[1]!;
  const padded = segment + "=".repeat((4 - (segment.length % 4)) % 4);
  const json = Buffer.from(padded.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
  return JSON.parse(json) as AppleTransactionPayload;
}