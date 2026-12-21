import { NextResponse } from "next/server";
import { generateReadingText } from "@/lib/ai/generate-reading-text";
import { getSessionUserFromRequest } from "@/lib/auth/session";

export async function POST(request: Request) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { cardId?: string };

  try {
    body = (await request.json()) as { cardId?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.cardId || typeof body.cardId !== "string") {
    return NextResponse.json({ error: "cardId is required" }, { status: 400 });
  }

  const result = await generateReadingText("tarot-daily", { cardId: body.cardId });

  if (!result) {
    return NextResponse.json({ error: "Card not found" }, { status: 404 });
  }

  return NextResponse.json({
    meaning: result.text,
    source: result.source,
  });
}
