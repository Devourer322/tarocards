import { ASSETS } from "@/lib/assets";
import type { ReadingCategory } from "@/lib/landing-data";
import type { LandingMessages } from "@/i18n/landing/types";
import { getLandingCategoryTier } from "@/lib/readings/access-tier";

const thumb = (name: string, ext: "webp" | "jpg" = "webp") =>
  ASSETS.tarot.scenarioThumb(name, ext);

/** Порядок и slug совпадают с каталогом на лендинге. */
const CATEGORY_LAYOUT = [
  {
    key: "core",
    count: 3,
    items: [
      { slug: "general", thumb: thumb("general"), href: "/reading/general" },
      { slug: "yes-no", thumb: thumb("yes-no"), href: "/reading/yes-no" },
      { slug: "celtic-cross", thumb: thumb("celtic-cross"), href: "/reading/celtic-cross" },
    ],
  },
  {
    key: "love",
    count: 4,
    items: [
      { slug: "love-feelings", thumb: thumb("love-feelings"), href: "/reading/love-feelings" },
      { slug: "love-connection", thumb: thumb("love-connection"), href: "/reading/love-connection" },
      { slug: "love-future", thumb: thumb("love-future"), href: "/reading/love-future" },
      {
        slug: "love-reconciliation",
        thumb: thumb("love-reconciliation"),
        href: "/reading/love-reconciliation",
      },
    ],
  },
  {
    key: "fortune",
    count: 5,
    items: [
      { slug: "daily", thumb: thumb("daily"), href: "/reading/daily" },
      { slug: "monthly", thumb: thumb("monthly"), href: "/reading/monthly" },
      { slug: "seasonal", thumb: thumb("seasonal"), href: "/reading/seasonal" },
      { slug: "year-ahead", thumb: thumb("year-ahead"), href: "/reading/year-ahead" },
      { slug: "yearly", thumb: thumb("yearly", "webp"), href: "/reading/yearly" },
    ],
  },
  {
    key: "decisions",
    count: 1,
    items: [
      { slug: "options", thumb: thumb("options", "jpg"), href: "/reading/options" },
    ],
  },
] as const;

export function buildReadingCategories(landing: LandingMessages): ReadingCategory[] {
  return CATEGORY_LAYOUT.map((cat) => {
    const copy = landing.readingCategories[cat.key];
    return {
      categoryKey: cat.key,
      tier: getLandingCategoryTier(cat.key),
      title: copy?.title ?? cat.key,
      count: cat.count,
      items: cat.items.map((item) => {
        const itemCopy = copy?.items[item.slug];
        return {
          slug: item.slug,
          title: itemCopy?.title ?? item.slug,
          description: itemCopy?.description ?? "",
          thumb: item.thumb,
          href: item.href,
        };
      }),
    };
  });
}