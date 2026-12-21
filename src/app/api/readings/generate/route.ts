import { NextResponse } from "next/server";
import { generateReadingText } from "@/lib/ai/generate-reading-text";
import { getSessionUser } from "@/lib/auth/session";

export async function POST(request: Request) {
  const sessionUser = await getSessionUser();

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { readingId?: string; context?: unknown };

  try {
    body = (await request.json()) as { readingId?: string; context?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.readingId || typeof body.readingId !== "string") {
    return NextResponse.json({ error: "readingId is required" }, { status: 400 });
  }

  const result = await generateReadingText(body.readingId, body.context ?? {});

  if (!result) {
    return NextResponse.json({ error: "Invalid reading context" }, { status: 400 });
  }

  return NextResponse.json(result);
}
