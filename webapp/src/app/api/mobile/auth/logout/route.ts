import { NextResponse } from "next/server";
import { isMobileAuthEnabled } from "@/lib/auth/is-mobile-auth-enabled";
import { revokeRefreshTokenRaw } from "@/lib/db/mobile-refresh-tokens";

export async function POST(request: Request) {
  if (!isMobileAuthEnabled()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  let body: { refreshToken?: string };

  try {
    body = (await request.json()) as { refreshToken?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (body.refreshToken && typeof body.refreshToken === "string") {
    await revokeRefreshTokenRaw(body.refreshToken.trim());
  }

  return NextResponse.json({ ok: true });
}