import type { Locale } from "@/i18n/locales";
import { landingEn } from "@/i18n/landing/en";
import { landingRu } from "@/i18n/landing/ru";
import type { LandingMessages } from "@/i18n/landing/types";
import { practicesEn, practicesRu, type PracticeMessages } from "@/i18n/practices/copy";
import {
  landingPricingEn,
  landingPricingRu,
  type LandingPricingContent,
} from "@/i18n/landing/pricing";
import { readingsUiEn } from "@/i18n/readings/en";
import { readingsUiRu } from "@/i18n/readings/ru";
import type { ReadingsUiMessages } from "@/i18n/readings/types";
import type { CatalogUiCopy } from "@/i18n/catalog/types";
import { getCatalogUiCopy } from "@/i18n/catalog";
import {
  deleteAccountPageEn,
  deleteAccountPageRu,
  type DeleteAccountPageMessages,
} from "@/i18n/legal/delete-account";
import { getPublicSupportEmail } from "@/lib/support-email";

export type DeleteAccountPageCopy = DeleteAccountPageMessages & {
  supportEmail: string | null;
};

export type Messages = {
  header: {
    brandName: string;
    signIn: string;
    getStarted: string;
    languageLabel: string;
    openProfile: string;
  };
  nav: {
    readings: string;
    horoscope: string;
    astrology: string;
    numerology: string;
    runes: string;
    pricing: string;
    history: string;
    profile: string;
  };
  common: {
    theme: string;
    openMenu: string;
    closeMenu: string;
  };
  auth: {
    title: string;
    google: string;
    apple: string;
    devLogin: string;
    databaseUnavailable: string;
    signInFailed: string;
    telegramHint: string;
    telegramButton: string;
    close: string;
  };
  limit: {
    eyebrow: string;
    title: string;
    body: string;
    ok: string;
    close: string;
  };
  subscriptionUpsell: {
    eyebrow: string;
    title: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    dismiss: string;
    close: string;
  };
  signInPage: {
    title: string;
    subtitle: string;
    backHome: string;
  };
  deleteAccountPage: DeleteAccountPageCopy;
  profile: {
    eyebrow: string;
    title: string;
    readingsLeft: string;
    readingsUnlimited: string;
    newReading: string;
    logout: string;
    signInPrompt: string;
    signIn: string;
    historySection: string;
    birthDate: string;
    memberSince: string;
    dashboardIntro: string;
    planLabel: string;
    planFree: string;
    planPlus: string;
    planPro: string;
    quickActions: string;
    statsSection: string;
    statsTotal: string;
    statsTypes: {
      tarot: string;
      numerology: string;
      astrology: string;
      runes: string;
    };
    upgradeHint: string;
    upgradeCta: string;
    recentHistory: string;
    viewAllHistory: string;
    recommendation: {
      eyebrow: string;
      cta: string;
      startFirstTitle: string;
      startFirstBody: string;
      tryNumerologyTitle: string;
      tryNumerologyBody: string;
      tryAstrologyTitle: string;
      tryAstrologyBody: string;
      tryRunesTitle: string;
      tryRunesBody: string;
      addBirthDateTitle: string;
      addBirthDateBody: string;
      dailyRitualTitle: string;
      dailyRitualBody: string;
    };
  };
  history: {
    eyebrow: string;
    title: string;
    subtitle: string;
    signInRequired: string;
    loadError: string;
    emptyTitle: string;
    emptyBody: string;
    backToList: string;
    savedResult: string;
    summaryMissing: string;
    notFound: string;
    tarotDailyLabel: string;
    meaningLabel: string;
    closeReplay: string;
  };
  landing: LandingMessages;
  practices: PracticeMessages;
  pricing: LandingPricingContent;
  readingsUi: ReadingsUiMessages;
  catalogUi: CatalogUiCopy;
};

const en: Messages = {
  header: {
    brandName: "Arkana",
    signIn: "Sign In",
    getStarted: "Get Started",
    languageLabel: "Language",
    openProfile: "Open profile",
  },
  nav: {
    readings: "Readings",
    horoscope: "Horoscope",
    astrology: "Astrology",
    numerology: "Numerology",
    runes: "Runes",
    pricing: "Pricing",
    history: "History",
    profile: "Profile",
  },
  common: {
    theme: "Theme",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  auth: {
    title: "Sign in to save readings and continue your path",
    google: "Continue with Google",
    apple: "Sign in with Apple",
    devLogin: "Dev login (local only)",
    databaseUnavailable:
      "PostgreSQL rejected the login or the schema is missing. In the dev log look for prisma \"Authentication failed\". Match DATABASE_URL with docker-compose (arcana/arcana), run npm run db:push, or reset the volume if the password in the volume is old. On Windows, port 5432 may be a different PostgreSQL instance.",
    signInFailed: "Sign-in failed. Check the server log or try again.",
    telegramHint:
      "Telegram signs you in automatically in the Mini App. If the session did not appear, use the button below.",
    telegramButton: "Sign in with Telegram",
    close: "Close",
  },
  limit: {
    eyebrow: "Daily limit",
    title: "No readings left today",
    body: "New readings refresh in 24 hours. Come back tomorrow.",
    ok: "OK",
    close: "Close",
  },
  subscriptionUpsell: {
    eyebrow: "Plus / Pro",
    title: "Advanced readings need a subscription",
    body: "Love, timing, and deeper tarot scenarios are included in Plus and Pro. Core spreads stay free without limits.",
    ctaLabel: "View pricing",
    ctaHref: "/#pricing",
    dismiss: "Not now",
    close: "Close",
  },
  signInPage: {
    title: "Sign in",
    subtitle: "Use your account to save practices and open your history.",
    backHome: "Back to home",
  },
  deleteAccountPage: {
    ...deleteAccountPageEn,
    supportEmail: getPublicSupportEmail(),
  },
  profile: {
    eyebrow: "Account",
    title: "Profile",
    readingsLeft: "Readings left",
    readingsUnlimited: "Unlimited AI readings on your plan",
    newReading: "New reading",
    logout: "Sign out",
    signInPrompt: "Sign in to open your profile",
    signIn: "Sign in",
    historySection: "Reading history",
    birthDate: "Birth date",
    memberSince: "Member since",
    dashboardIntro: "Your path at a glance — credits, quick spreads, and what to try next.",
    planLabel: "Plan",
    planFree: "Free",
    planPlus: "Plus",
    planPro: "Pro",
    quickActions: "Quick start",
    statsSection: "Activity",
    statsTotal: "Saved readings total",
    statsTypes: {
      tarot: "Tarot",
      numerology: "Numerology",
      astrology: "Astrology",
      runes: "Runes",
    },
    upgradeHint: "Advanced spreads and daily tarot are on Plus and Pro.",
    upgradeCta: "Upgrade plan",
    recentHistory: "Recent readings",
    viewAllHistory: "All history",
    recommendation: {
      eyebrow: "Suggested next",
      cta: "Start this reading",
      startFirstTitle: "Begin your archive",
      startFirstBody: "Pick a classic three-card spread — it will appear in your history.",
      tryNumerologyTitle: "Discover your numbers",
      tryNumerologyBody: "Life path and soul numbers add depth beyond the cards.",
      tryAstrologyTitle: "Check today’s sky",
      tryAstrologyBody: "A short forecast ties your mood to planetary rhythms.",
      tryRunesTitle: "Listen to the runes",
      tryRunesBody: "One symbol can frame the whole day — try a daily rune.",
      addBirthDateTitle: "Sharpen personal readings",
      addBirthDateBody: "Enter your birth date in the life path spread for accurate numerology.",
      dailyRitualTitle: "Daily ritual",
      dailyRitualBody: "Return for a quick sign — card or number of the day.",
    },
  },
  history: {
    eyebrow: "Archive",
    title: "History",
    subtitle: "Your saved readings and interpretations",
    signInRequired: "Sign in to see your readings",
    loadError: "Could not load readings",
    emptyTitle: "Nothing here yet",
    emptyBody: "Complete a reading on the home page — it will appear here",
    backToList: "Back to history",
    savedResult: "Saved result",
    summaryMissing: "Reading saved, but text is unavailable.",
    notFound: "Reading not found",
    tarotDailyLabel: "Tarot · Daily card",
    meaningLabel: "What it means",
    closeReplay: "Close",
  },
  landing: landingEn,
  practices: practicesEn,
  pricing: landingPricingEn,
  readingsUi: readingsUiEn,
  catalogUi: getCatalogUiCopy("en"),
};

const ru: Messages = {
  header: {
    brandName: "Аркана",
    signIn: "Войти",
    getStarted: "Начать",
    languageLabel: "Язык",
    openProfile: "Открыть профиль",
  },
  nav: {
    readings: "Расклады",
    horoscope: "Гороскоп",
    astrology: "Астрология",
    numerology: "Нумерология",
    runes: "Руны",
    pricing: "Тарифы",
    history: "История",
    profile: "Профиль",
  },
  common: {
    theme: "Тема",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
  },
  auth: {
    title: "Войдите, чтобы сохранять расклады и продолжить путь",
    google: "Войти через Google",
    apple: "Войти с Apple",
    devLogin: "Войти как тестовый пользователь (dev)",
    databaseUnavailable:
      "Не удалось сохранить пользователя в БД. В логе сервера обычно prisma «Authentication failed» — это отказ в логине/пароле, а не «Docker выключен». Сверьте DATABASE_URL с docker-compose (arcana/arcana), выполните npm run db:push в webapp. Если том старый: docker compose down -v и снова up. На Windows порт 5432 может занять другой PostgreSQL — тогда смените порт в compose и в URL.",
    signInFailed: "Вход не выполнен. Смотрите лог dev-сервера или попробуйте снова.",
    telegramHint:
      "В Telegram Mini App вход выполняется автоматически. Если сессия не появилась, нажмите кнопку ниже.",
    telegramButton: "Войти через Telegram",
    close: "Закрыть",
  },
  limit: {
    eyebrow: "Лимит на сегодня",
    title: "Расклады закончились",
    body: "Новые расклады обновятся через 24 часа. Возвращайтесь завтра.",
    ok: "Хорошо",
    close: "Закрыть",
  },
  subscriptionUpsell: {
    eyebrow: "Plus / Pro",
    title: "Продвинутые расклады по подписке",
    body: "Любовь, время и глубокие сценарии таро входят в Plus и Pro. Базовые расклады остаются бесплатными без лимита.",
    ctaLabel: "Смотреть тарифы",
    ctaHref: "/#pricing",
    dismiss: "Не сейчас",
    close: "Закрыть",
  },
  signInPage: {
    title: "Вход",
    subtitle: "Аккаунт нужен для сохранения практик и истории.",
    backHome: "На главную",
  },
  deleteAccountPage: {
    ...deleteAccountPageRu,
    supportEmail: getPublicSupportEmail(),
  },
  profile: {
    eyebrow: "Личное",
    title: "Профиль",
    readingsLeft: "Доступно раскладов",
    readingsUnlimited: "Без лимита AI-раскладов по тарифу",
    newReading: "Новый расклад",
    logout: "Выйти",
    signInPrompt: "Войди, чтобы открыть профиль",
    signIn: "Войти",
    historySection: "История раскладов",
    birthDate: "Дата рождения",
    memberSince: "С нами с",
    dashboardIntro: "Сводка пути: кредиты, быстрые практики и идея, что попробовать дальше.",
    planLabel: "Тариф",
    planFree: "Free",
    planPlus: "Plus",
    planPro: "Pro",
    quickActions: "Быстрый старт",
    statsSection: "Активность",
    statsTotal: "Всего сохранённых",
    statsTypes: {
      tarot: "Таро",
      numerology: "Нумерология",
      astrology: "Астрология",
      runes: "Руны",
    },
    upgradeHint: "Продвинутые расклады и карта дня — в Plus и Pro.",
    upgradeCta: "Улучшить тариф",
    recentHistory: "Недавние расклады",
    viewAllHistory: "Вся история",
    recommendation: {
      eyebrow: "Рекомендуем дальше",
      cta: "Начать этот расклад",
      startFirstTitle: "Первый след в архиве",
      startFirstBody: "Классический расклад на три карты — он сохранится в истории.",
      tryNumerologyTitle: "Познакомься с числами",
      tryNumerologyBody: "Число судьбы и души дополняют картинку за пределами таро.",
      tryAstrologyTitle: "Посмотри на небо сегодня",
      tryAstrologyBody: "Короткий прогноз свяжет настроение с ритмом планет.",
      tryRunesTitle: "Прислушайся к рунам",
      tryRunesBody: "Один символ может задать тон дню — начни с руны дня.",
      addBirthDateTitle: "Точнее персональные расчёты",
      addBirthDateBody: "Укажи дату рождения в раскладе «Число судьбы» для нумерологии.",
      dailyRitualTitle: "Ежедневный ритуал",
      dailyRitualBody: "Вернись за коротким знаком — карта или число дня.",
    },
  },
  history: {
    eyebrow: "Архив",
    title: "История",
    subtitle: "Твои сохранённые расклады и толкования",
    signInRequired: "Войди в аккаунт, чтобы видеть расклады",
    loadError: "Не удалось загрузить расклады",
    emptyTitle: "Пока пусто",
    emptyBody: "Сделай первый расклад на главной — он появится здесь",
    backToList: "К истории",
    savedResult: "Сохранённый результат",
    summaryMissing: "Толкование сохранено, но текст недоступен.",
    notFound: "Расклад не найден",
    tarotDailyLabel: "Таро · Карта дня",
    meaningLabel: "Что это означает",
    closeReplay: "Закрыть",
  },
  landing: landingRu,
  practices: practicesRu,
  pricing: landingPricingRu,
  readingsUi: readingsUiRu,
  catalogUi: getCatalogUiCopy("ru"),
};

export const messagesByLocale: Record<Locale, Messages> = { en, ru };