import { NextResponse } from "next/server";
import { getSessionUserFromRequest } from "@/lib/auth/session";
import { buildReadingContext } from "@/lib/readings/build-reading-context";
import {
  assertCanStartReading,
  buildReadingAccessMapForUser,
} from "@/lib/readings/reading-access-enforce";

export async function POST(request: Request) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { readingId?: string; input?: Record<string, unknown> };

  try {
    body = (await request.json()) as { readingId?: string; input?: Record<string, unknown> };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.readingId || typeof body.readingId !== "string") {
    return NextResponse.json({ error: "readingId is required" }, { status: 400 });
  }

  const accessMap = await buildReadingAccessMapForUser(sessionUser);
  const access = accessMap[body.readingId];
  if (access) {
    const block = assertCanStartReading(access);
    if (block) {
      return NextResponse.json({ error: block }, { status: 403 });
    }
  }

  const built = buildReadingContext(body.readingId, body.input ?? {});

  if (!built) {
    return NextResponse.json({ error: "Invalid reading or input" }, { status: 400 });
  }

  return NextResponse.json(built);
}