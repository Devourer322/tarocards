import { getUserById, mapUserToPublic, type PublicUser } from "@/lib/db/users";
import { auth } from "@/auth";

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
