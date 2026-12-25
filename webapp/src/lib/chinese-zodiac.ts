import { getChineseZodiacCatalogCopy } from "@/i18n/catalog";
import type { Locale } from "@/i18n/locales";
import { defaultLocale } from "@/i18n/locales";

export type ConstellationStar = { x: number; y: number };

export type ChineseZodiacSign = {
  id: string;
  name: string;
  recentYears: string;
  element: string;
  trait: string;
  /**
   * Узлы стилизованного «звёздного силуэта» животного для flip-анимации.
   * Это не каталог IAU и не 二十八宿 — художественная схема Arkana.
   */
  stars: ConstellationStar[];
  edges: [number, number][];
};

/** Двенадцать знаков китайского лунного цикла (十二生肖). */
export const chineseZodiacSigns: ChineseZodiacSign[] = [
  {
    id: "rat",
    name: "Rat",
    recentYears: "1960, 1972, 1984, 1996, 2008, 2020",
    element: "Water",
    trait: "Clever, resourceful",
    stars: [
      { x: 28, y: 42 },
      { x: 42, y: 28 },
      { x: 58, y: 35 },
      { x: 52, y: 58 },
      { x: 35, y: 68 },
      { x: 68, y: 62 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 5],
      [5, 3],
      [3, 4],
      [4, 0],
      [3, 1],
    ],
  },
  {
    id: "ox",
    name: "Ox",
    recentYears: "1961, 1973, 1985, 1997, 2009, 2021",
    element: "Earth",
    trait: "Steady, dependable",
    stars: [
      { x: 50, y: 22 },
      { x: 32, y: 38 },
      { x: 68, y: 38 },
      { x: 38, y: 58 },
      { x: 62, y: 58 },
      { x: 50, y: 78 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 5],
      [4, 5],
      [1, 2],
    ],
  },
  {
    id: "tiger",
    name: "Tiger",
    recentYears: "1962, 1974, 1986, 1998, 2010, 2022",
    element: "Wood",
    trait: "Brave, charismatic",
    stars: [
      { x: 50, y: 18 },
      { x: 30, y: 42 },
      { x: 70, y: 42 },
      { x: 42, y: 62 },
      { x: 58, y: 62 },
      { x: 50, y: 82 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 5],
      [4, 5],
    ],
  },
  {
    id: "rabbit",
    name: "Rabbit",
    recentYears: "1963, 1975, 1987, 1999, 2011, 2023",
    element: "Wood",
    trait: "Gentle, intuitive",
    stars: [
      { x: 38, y: 28 },
      { x: 62, y: 28 },
      { x: 50, y: 48 },
      { x: 35, y: 65 },
      { x: 65, y: 65 },
      { x: 50, y: 78 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 2],
      [2, 3],
      [2, 4],
      [3, 5],
      [4, 5],
    ],
  },
  {
    id: "dragon",
    name: "Dragon",
    recentYears: "1964, 1976, 1988, 2000, 2012, 2024",
    element: "Earth",
    trait: "Powerful, visionary",
    stars: [
      { x: 22, y: 50 },
      { x: 38, y: 32 },
      { x: 52, y: 22 },
      { x: 68, y: 35 },
      { x: 78, y: 55 },
      { x: 60, y: 72 },
      { x: 40, y: 68 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 0],
      [2, 4],
    ],
  },
  {
    id: "snake",
    name: "Snake",
    recentYears: "1965, 1977, 1989, 2001, 2013, 2025",
    element: "Fire",
    trait: "Wise, enigmatic",
    stars: [
      { x: 75, y: 30 },
      { x: 62, y: 42 },
      { x: 48, y: 38 },
      { x: 38, y: 52 },
      { x: 45, y: 68 },
      { x: 58, y: 72 },
      { x: 70, y: 58 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 0],
    ],
  },
  {
    id: "horse",
    name: "Horse",
    recentYears: "1966, 1978, 1990, 2002, 2014, 2026",
    element: "Fire",
    trait: "Energetic, free-spirited",
    stars: [
      { x: 55, y: 20 },
      { x: 72, y: 38 },
      { x: 68, y: 58 },
      { x: 48, y: 62 },
      { x: 32, y: 48 },
      { x: 38, y: 75 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
      [3, 5],
    ],
  },
  {
    id: "goat",
    name: "Goat",
    recentYears: "1967, 1979, 1991, 2003, 2015, 2027",
    element: "Earth",
    trait: "Creative, calm",
    stars: [
      { x: 35, y: 35 },
      { x: 50, y: 25 },
      { x: 65, y: 35 },
      { x: 58, y: 55 },
      { x: 42, y: 55 },
      { x: 50, y: 75 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
      [4, 5],
      [3, 5],
    ],
  },
  {
    id: "monkey",
    name: "Monkey",
    recentYears: "1968, 1980, 1992, 2004, 2016, 2028",
    element: "Metal",
    trait: "Quick-witted, playful",
    stars: [
      { x: 40, y: 28 },
      { x: 60, y: 28 },
      { x: 72, y: 48 },
      { x: 55, y: 55 },
      { x: 35, y: 48 },
      { x: 50, y: 75 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
      [3, 5],
    ],
  },
  {
    id: "rooster",
    name: "Rooster",
    recentYears: "1969, 1981, 1993, 2005, 2017, 2029",
    element: "Metal",
    trait: "Observant, confident",
    stars: [
      { x: 50, y: 18 },
      { x: 35, y: 35 },
      { x: 65, y: 35 },
      { x: 28, y: 58 },
      { x: 72, y: 58 },
      { x: 50, y: 78 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 5],
      [4, 5],
      [1, 2],
    ],
  },
  {
    id: "dog",
    name: "Dog",
    recentYears: "1970, 1982, 1994, 2006, 2018, 2030",
    element: "Earth",
    trait: "Loyal, sincere",
    stars: [
      { x: 48, y: 25 },
      { x: 32, y: 42 },
      { x: 64, y: 42 },
      { x: 50, y: 58 },
      { x: 38, y: 72 },
      { x: 62, y: 72 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [3, 5],
    ],
  },
  {
    id: "pig",
    name: "Pig",
    recentYears: "1971, 1983, 1995, 2007, 2019, 2031",
    element: "Water",
    trait: "Generous, sincere",
    stars: [
      { x: 30, y: 45 },
      { x: 45, y: 32 },
      { x: 70, y: 40 },
      { x: 62, y: 62 },
      { x: 42, y: 68 },
      { x: 55, y: 78 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
      [3, 5],
      [4, 5],
    ],
  },
];

export function getChineseZodiacSigns(
  locale: Locale = defaultLocale,
): ChineseZodiacSign[] {
  const copy = getChineseZodiacCatalogCopy(locale);

  return chineseZodiacSigns.map((sign) => {
    const localized = copy[sign.id];

    if (!localized) {
      return sign;
    }

    return {
      ...sign,
      name: localized.name,
      element: localized.element,
      trait: localized.trait,
    };
  });
}