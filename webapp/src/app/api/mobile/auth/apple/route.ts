import { NextResponse } from "next/server";
import { issueMobileSession } from "@/lib/auth/issue-mobile-session";
import { isMobileAuthEnabled } from "@/lib/auth/is-mobile-auth-enabled";
import { verifyMobileAccessToken } from "@/lib/auth/mobile-jwt";
import { verifyAppleIdToken } from "@/lib/auth/verify-apple-id-token";
import { authenticateAppleForMobile } from "@/lib/db/users";

type AppleAuthBody = {
  identityToken?: string;
  fullName?: {
    givenName?: string | null;
    familyName?: string | null;
  };
};

export async function POST(request: Request) {
  if (!isMobileAuthEnabled()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  let body: AppleAuthBody;

  try {
    body = (await request.json()) as AppleAuthBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.identityToken || typeof body.identityToken !== "string") {
    return NextResponse.json({ error: "identityToken is required" }, { status: 400 });
  }

  const profile = await verifyAppleIdToken(body.identityToken, body.fullName);

  if (!profile) {
    return NextResponse.json({ error: "Invalid Apple token" }, { status: 401 });
  }

  let linkGuestUserId: string | null = null;
  const authHeader = request.headers.get("authorization");

  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice("Bearer ".length).trim();

    if (token.length > 0) {
      linkGuestUserId = await verifyMobileAccessToken(token);
    }
  }

  const dbUser = await authenticateAppleForMobile(linkGuestUserId, {
    appleId: profile.appleId,
    email: profile.email,
    name: profile.name,
  });

  const session = await issueMobileSession(dbUser);

  return NextResponse.json(session);
}