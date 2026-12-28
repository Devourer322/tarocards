import type { LegalDocument } from "@/i18n/legal/types";

export const termsEn: LegalDocument = {
  metaTitle: "Terms of Service",
  metaDescription: "Terms of use for Arkana / Аркана website and mobile app.",
  title: "Terms of Service",
  intro:
    "By using Arkana (website or mobile app), you agree to these terms. If you disagree, do not use the service.",
  sections: [
    {
      heading: "Service",
      paragraphs: [
        "Arkana provides tarot, runes, numerology, and astrology content with AI-assisted interpretations for entertainment and personal reflection only. It is not medical, legal, or financial advice.",
      ],
    },
    {
      heading: "Accounts",
      paragraphs: [
        "You may use a guest profile or sign in with Google. You are responsible for activity on your account and for keeping access to your device secure.",
      ],
    },
    {
      heading: "Subscriptions",
      paragraphs: [
        "Plus/Pro subscriptions are billed through Google Play or the App Store. Cancellation and refunds follow the store’s rules. See the Refund Policy page.",
      ],
    },
    {
      heading: "Acceptable use",
      bullets: [
        "Do not abuse the API, attempt unauthorized access, or use the service for unlawful purposes.",
        "Do not scrape or resell content without permission.",
      ],
      paragraphs: [],
    },
    {
      heading: "Limitation",
      paragraphs: [
        "The service is provided “as is” within applicable law. See Disclaimer for entertainment-purpose limitations.",
      ],
    },
  ],
  backHome: "Back to home",
};

export const termsRu: LegalDocument = {
  metaTitle: "Условия использования",
  metaDescription: "Условия использования сайта и приложения Аркана (Arkana).",
  title: "Условия использования",
  intro:
    "Используя Аркана (сайт или приложение), вы соглашаетесь с этими условиями. Если не согласны — не пользуйтесь сервисом.",
  sections: [
    {
      heading: "Сервис",
      paragraphs: [
        "Аркана предоставляет таро, руны, нумерологию и астрологию с AI-интерпретациями только для развлечения и личной рефлексии. Это не медицинская, юридическая или финансовая консультация.",
      ],
    },
    {
      heading: "Аккаунты",
      paragraphs: [
        "Доступен гостевой профиль или вход через Google. Вы отвечаете за действия в аккаунте и за безопасность устройства.",
      ],
    },
    {
      heading: "Подписки",
      paragraphs: [
        "Подписки Plus/Pro оплачиваются через Google Play или App Store. Отмена и возвраты — по правилам магазина. См. страницу «Возвраты».",
      ],
    },
    {
      heading: "Допустимое использование",
      bullets: [
        "Не злоупотребляйте API, не пытайтесь получить несанкционированный доступ, не используйте сервис для незаконных целей.",
        "Не копируйте и не перепродаёте контент без разрешения.",
      ],
      paragraphs: [],
    },
    {
      heading: "Ограничение",
      paragraphs: [
        "Сервис предоставляется «как есть» в рамках применимого закона. См. «Отказ от ответственности».",
      ],
    },
  ],
  backHome: "На главную",
};