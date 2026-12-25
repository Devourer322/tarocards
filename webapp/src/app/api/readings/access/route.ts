import { NextResponse } from "next/server";
import { getSessionUserFromRequest } from "@/lib/auth/session";
import { buildReadingAccessMapForUser } from "@/lib/readings/reading-access-enforce";

export async function GET(request: Request) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const access = await buildReadingAccessMapForUser({
    id: sessionUser.id,
    subscriptionPlan: sessionUser.subscriptionPlan,
    availablePractice: sessionUser.availablePractice,
    onboardingCompletedAt: sessionUser.onboardingCompletedAt,
  });

  return NextResponse.json({ access });
}