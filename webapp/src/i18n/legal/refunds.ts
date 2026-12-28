import type { LegalDocument } from "@/i18n/legal/types";

export const refundsEn: LegalDocument = {
  metaTitle: "Refund Policy",
  metaDescription: "Subscriptions and refunds for Arkana Plus/Pro via app stores.",
  title: "Refund Policy",
  intro: "Paid subscriptions are processed by Google Play or the Apple App Store, not directly by Arkana.",
  sections: [
    {
      heading: "How to cancel",
      paragraphs: [
        "Manage or cancel your subscription in Google Play → Payments & subscriptions → Subscriptions (or Apple ID → Subscriptions on iOS). Cancellation stops future charges; access usually continues until the end of the paid period.",
      ],
    },
    {
      heading: "Refunds",
      paragraphs: [
        "Refund eligibility and requests are handled by the store where you purchased. Use Google Play refund flow or Apple’s report a problem within the time limits set by the store.",
      ],
    },
    {
      heading: "Server access",
      paragraphs: [
        "After a refund or expiry, your account returns to the free tier on our servers when the store notifies us or when the subscription period ends.",
      ],
    },
  ],
  backHome: "Back to home",
};

export const refundsRu: LegalDocument = {
  metaTitle: "Возвраты",
  metaDescription: "Подписки и возвраты Аркана Plus/Pro через магазины приложений.",
  title: "Политика возвратов",
  intro: "Оплата подписок идёт через Google Play или App Store, не напрямую через Аркана.",
  sections: [
    {
      heading: "Отмена",
      paragraphs: [
        "Управление подпиской: Google Play → Платежи и подписки → Подписки (или Apple ID → Подписки на iOS). После отмены списания прекращаются; доступ обычно до конца оплаченного периода.",
      ],
    },
    {
      heading: "Возврат денег",
      paragraphs: [
        "Право на возврат и порядок определяют магазины. Используйте форму возврата Google Play или «Сообщить о проблеме» в Apple в сроки, установленные магазином.",
      ],
    },
    {
      heading: "Доступ на сервере",
      paragraphs: [
        "После возврата или окончания периода аккаунт на нашем сервере переходит на бесплатный тариф, когда магазин обновит статус или истечёт подписка.",
      ],
    },
  ],
  backHome: "На главную",
};