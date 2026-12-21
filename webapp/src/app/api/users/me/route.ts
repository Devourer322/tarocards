import { NextResponse } from "next/server";
import { getUserById, mapUserToPublic } from "@/lib/db/users";
import { getSessionUserFromRequest } from "@/lib/auth/session";

export async function GET(request: Request) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await getUserById(sessionUser.id);

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({ user: mapUserToPublic(user) });
}
