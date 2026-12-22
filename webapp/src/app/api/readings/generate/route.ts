import { NextResponse } from "next/server";
import { generateReadingText } from "@/lib/ai/generate-reading-text";
import { getSessionUserFromRequest } from "@/lib/auth/session";
import { defaultLocale, isLocale } from "@/i18n/locales";
import {
  assertCanStartReading,
  buildReadingAccessMapForUser,
} from "@/lib/readings/reading-access-enforce";

export async function POST(request: Request) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { readingId?: string; context?: unknown; locale?: string };

  try {
    body = (await request.json()) as {
      readingId?: string;
      context?: unknown;
      locale?: string;
    };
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

  const locale = isLocale(body.locale) ? body.locale : defaultLocale;
  const result = await generateReadingText(body.readingId, body.context ?? {}, locale);

  if (!result) {
    return NextResponse.json({ error: "Invalid reading context" }, { status: 400 });
  }

  return NextResponse.json(result);
}
