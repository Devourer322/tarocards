import { NextResponse } from "next/server";
import { issueMobileSession } from "@/lib/auth/issue-mobile-session";
import { isMobileAuthEnabled } from "@/lib/auth/is-mobile-auth-enabled";
import { createGuestUser } from "@/lib/db/users";

export async function POST() {
  if (!isMobileAuthEnabled()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const dbUser = await createGuestUser();
  const session = await issueMobileSession(dbUser);

  return NextResponse.json(session);
}