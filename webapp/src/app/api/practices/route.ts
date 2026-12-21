import { NextResponse } from "next/server";
import {
  createPracticeForUser,
  listPracticesForUser,
  PracticeLimitError,
} from "@/lib/db/practices";
import type { PracticeResultPayload } from "@/lib/db/practice-category";
import { getSessionUserFromRequest } from "@/lib/auth/session";

export async function GET(request: Request) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const practices = await listPracticesForUser(sessionUser.id);

  return NextResponse.json({ practices });
}

export async function POST(request: Request) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { practiceId?: string; result?: PracticeResultPayload };

  try {
    body = (await request.json()) as { practiceId?: string; result?: PracticeResultPayload };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.practiceId || typeof body.practiceId !== "string") {
    return NextResponse.json({ error: "practiceId is required" }, { status: 400 });
  }

  if (!body.result || typeof body.result !== "object") {
    return NextResponse.json({ error: "result is required" }, { status: 400 });
  }

  try {
    const { practice, availablePractice } = await createPracticeForUser({
      userId: sessionUser.id,
      practiceId: body.practiceId,
      result: body.result,
    });

    return NextResponse.json({
      practice,
      user: { availablePractice },
    });
  } catch (error) {
    if (error instanceof PracticeLimitError) {
      return NextResponse.json({ error: "No practices available" }, { status: 403 });
    }

    throw error;
  }
}
