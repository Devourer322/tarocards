import { prisma } from "@/lib/db/prisma";
import type { UserAccessSnapshot } from "@/lib/readings/access-tier";
import {
  getReadingAccessUi,
  type ReadingAccessUi,
} from "@/lib/readings/reading-access-catalog";

export type ReadingAccessMap = Record<string, ReadingAccessUi>;

export async function getLastPracticeTimesByReadingId(
  userId: string,
): Promise<Record<string, Date>> {
  const rows = await prisma.practice.groupBy({
    by: ["practiceId"],
    where: { userId },
    _max: { createdAt: true },
  });

  const map: Record<string, Date> = {};
  for (const row of rows) {
    if (row._max.createdAt) {
      map[row.practiceId] = row._max.createdAt;
    }
  }
  return map;
}

export async function buildReadingAccessMapForUser(
  user: UserAccessSnapshot & { id: string },
): Promise<ReadingAccessMap> {
  const lastById = await getLastPracticeTimesByReadingId(user.id);
  const { listImplementedReadingIds } = await import("@/lib/readings/reading-access-catalog");
  const access: ReadingAccessMap = {};

  for (const readingId of listImplementedReadingIds()) {
    const last = lastById[readingId] ?? null;
    access[readingId] = getReadingAccessUi(readingId, user, last);
  }

  return access;
}

export function assertCanStartReading(access: ReadingAccessUi): string | null {
  if (access.canStart) {
    return null;
  }
  return access.blockMessage ?? "Расклад недоступен.";
}