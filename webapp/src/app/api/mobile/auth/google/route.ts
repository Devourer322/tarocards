import { NextResponse } from "next/server";
import { issueMobileSession } from "@/lib/auth/issue-mobile-session";
import { isMobileAuthEnabled } from "@/lib/auth/is-mobile-auth-enabled";
import { verifyMobileAccessToken } from "@/lib/auth/mobile-jwt";
import { verifyGoogleIdToken } from "@/lib/auth/verify-google-id-token";
import { authenticateGoogleForMobile } from "@/lib/db/users";

export async function POST(request: Request) {
  if (!isMobileAuthEnabled()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  let body: { idToken?: string };

  try {
    body = (await request.json()) as { idToken?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.idToken || typeof body.idToken !== "string") {
    return NextResponse.json({ error: "idToken is required" }, { status: 400 });
  }

  const profile = await verifyGoogleIdToken(body.idToken);

  if (!profile) {
    return NextResponse.json({ error: "Invalid Google token" }, { status: 401 });
  }

  let linkGuestUserId: string | null = null;
  const authHeader = request.headers.get("authorization");

  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice("Bearer ".length).trim();

    if (token.length > 0) {
      linkGuestUserId = await verifyMobileAccessToken(token);
    }
  }

  const dbUser = await authenticateGoogleForMobile(linkGuestUserId, {
    googleId: profile.googleId,
    email: profile.email,
    name: profile.name,
    avatarUrl: profile.avatarUrl,
  });

  const session = await issueMobileSession(dbUser);

  return NextResponse.json(session);
}