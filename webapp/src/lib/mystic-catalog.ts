import { buildStarPattern, type StarPattern } from "@/lib/star-pattern";

export type MysticCatalogCard = {
  id: string;
  name: string;
  meta?: string;
  detail?: string;
  glyph?: string;
  imageSrc?: string;
  pattern: StarPattern;
};

export function withPatterns<T extends { id: string }>(
  items: T[],
  pointCount = 6,
): (T & { pattern: StarPattern })[] {
  return items.map((item) => ({
    ...item,
    pattern: buildStarPattern(item.id, pointCount),
  }));
}