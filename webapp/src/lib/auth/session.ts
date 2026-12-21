import { auth } from "@/auth";
import { verifyMobileAccessToken } from "@/lib/auth/mobile-jwt";
import { getUserById, mapUserToPublic, type PublicUser } from "@/lib/db/users";

export async function getSessionUser(): Promise<PublicUser | null> {
  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  const user = await getUserById(session.user.id);

  if (!user) {
    return null;
  }

  return mapUserToPublic(user);
}

export async function getSessionUserFromRequest(request: Request): Promise<PublicUser | null> {
  const authHeader = request.headers.get("authorization");

  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice("Bearer ".length).trim();

    if (token.length === 0) {
      return null;
    }

    const userId = await verifyMobileAccessToken(token);

    if (!userId) {
      return null;
    }

    const user = await getUserById(userId);

    return user ? mapUserToPublic(user) : null;
  }

  return getSessionUser();
}
