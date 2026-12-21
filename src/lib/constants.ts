export const services = [
  {
    id: "tarot",
    title: "Таро",
    symbol: "☽",
    description:
      "Расклады на классической колоде. Карты откроют скрытые знаки и направят к ответу.",
    color: "from-purple-900/60 to-purple-950/80",
  },
  {
    id: "numerology",
    title: "Нумерология",
    symbol: "∞",
    description:
      "Число судьбы, души и личности — узнай, что шепчут цифры твоего имени и даты рождения.",
    color: "from-indigo-900/60 to-purple-950/80",
  },
  {
    id: "astrology",
    title: "Астрология",
    symbol: "✦",
    description:
      "Натальная карта и транзиты планет. Звёзды расскажут о характере и предстоящих циклах.",
    color: "from-violet-900/60 to-indigo-950/80",
  },
  {
    id: "runes",
    title: "Руны",
    symbol: "ᚠ",
    description:
      "Древние символы северной мудрости. Рунический расклад для ясности в сложных вопросах.",
    color: "from-slate-900/60 to-purple-950/80",
  },
] as const;

export const navLinks = [
  { href: "#services", label: "Практики" },
  { href: "#how-it-works", label: "Как это работает" },
] as const;

export const mobileNavItems = [
  { href: "/", label: "Главная", icon: "crystal-ball" },
  { href: "/history", label: "История", icon: "history" },
  { href: "/profile", label: "Профиль", icon: "profile" },
] as const;
