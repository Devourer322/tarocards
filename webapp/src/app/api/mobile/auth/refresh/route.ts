import { NextResponse } from "next/server";
import { issueMobileSession } from "@/lib/auth/issue-mobile-session";
import { isMobileAuthEnabled } from "@/lib/auth/is-mobile-auth-enabled";
import { signMobileAccessToken } from "@/lib/auth/mobile-jwt";
import { getUserById, mapUserToPublic } from "@/lib/db/users";
import { rotateRefreshToken } from "@/lib/db/mobile-refresh-tokens";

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

  if (!body.refreshToken || typeof body.refreshToken !== "string") {
    return NextResponse.json({ error: "refreshToken is required" }, { status: 400 });
  }

  const rotated = await rotateRefreshToken(body.refreshToken.trim());

  if (!rotated) {
    return NextResponse.json({ error: "Invalid refresh token" }, { status: 401 });
  }

  const dbUser = await getUserById(rotated.userId);

  if (!dbUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const { token: accessToken, expiresIn } = await signMobileAccessToken(dbUser.id);

  return NextResponse.json({
    accessToken,
    refreshToken: rotated.newRefreshRaw,
    expiresIn,
    user: mapUserToPublic(dbUser),
  });
}