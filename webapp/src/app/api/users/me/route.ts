import { NextResponse } from "next/server";
import {
  getUserById,
  mapUserToPublic,
  updateUserProfile,
  UserProfileValidationError,
} from "@/lib/db/users";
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

type PatchBody = {
  username?: string;
  birthDate?: string;
  birthTimeApprox?: string;
  completeOnboarding?: boolean;
};

export async function PATCH(request: Request) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: PatchBody;

  try {
    body = (await request.json()) as PatchBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  try {
    const updated = await updateUserProfile(sessionUser.id, {
      username: body.username,
      birthDate: body.birthDate,
      birthTimeApprox: body.birthTimeApprox,
      completeOnboarding: body.completeOnboarding === true,
    });

    return NextResponse.json({ user: mapUserToPublic(updated) });
  } catch (e) {
    if (e instanceof UserProfileValidationError) {
      return NextResponse.json({ error: e.message }, { status: 400 });
    }

    throw e;
  }
}
