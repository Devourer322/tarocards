import { NextResponse } from "next/server";
import { getPracticeForUser } from "@/lib/db/practices";
import { getSessionUserFromRequest } from "@/lib/auth/session";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function GET(request: Request, { params }: RouteParams) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const practice = await getPracticeForUser(sessionUser.id, id);

  if (!practice) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ practice });
}
