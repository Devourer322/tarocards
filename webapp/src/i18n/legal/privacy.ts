import type { LegalDocument } from "@/i18n/legal/types";

export const privacyEn: LegalDocument = {
  metaTitle: "Privacy Policy",
  metaDescription:
    "How Arkana (Аркана) collects, uses, and shares personal data in the mobile app and website.",
  title: "Privacy Policy",
  intro:
    "This policy applies to the Arkana / Аркана service (website and Android/iOS app com.arkana), operated for entertainment and personal reflection. It describes what we collect, why, and your choices.",
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        "The service is published as Arkana (Аркана). Contact for privacy requests: support address listed on Google Play or on the account deletion page.",
      ],
    },
    {
      heading: "Data we collect",
      bullets: [
        "Account identifiers: guest or signed-in user id, optional Google account link (email, name, Google user id).",
        "Profile: display name, birth date and approximate birth time when you complete onboarding.",
        "App activity: saved reading history and results (tarot, runes, numerology, astrology).",
        "Purchases: Google Play / App Store subscription product ids and transaction identifiers after server-side verification (we do not receive your card number).",
        "Technical: HTTPS requests, server logs without advertising profiles.",
      ],
      paragraphs: [],
    },
    {
      heading: "How we use data",
      bullets: [
        "Provide readings, history, subscriptions (Plus/Pro), and account features.",
        "Verify in-app purchases and prevent abuse.",
        "Improve reliability and security of the service.",
      ],
      paragraphs: [],
    },
    {
      heading: "Sharing with third parties",
      paragraphs: [
        "We do not sell your personal data. We share data only as needed to run the service:",
      ],
      bullets: [
        "OpenAI — text prompts and reading context for AI interpretations (may include name or birth data relevant to a spread).",
        "Google — Sign-In and Google Play Billing (subject to Google’s policies).",
        "Apple — App Store billing when you use the iOS app (subject to Apple’s policies).",
      ],
    },
    {
      heading: "Storage and security",
      paragraphs: [
        "Data is stored on our servers and transmitted over HTTPS (TLS). Retention: account data until you request deletion or we no longer need it for the purposes above, subject to legal obligations.",
      ],
    },
    {
      heading: "Your rights and deletion",
      paragraphs: [
        "You can request deletion of your account and associated data. Steps and what is removed are described at:",
      ],
      bullets: ["https://arkanataro.duckdns.org/account/delete"],
    },
    {
      heading: "Children",
      paragraphs: [
        "The service is not directed at children under 13 (or the minimum age required in your country). We do not knowingly collect data from children.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: [
        "We may update this policy. The current version is published at this URL. Continued use after changes means you accept the updated policy.",
      ],
    },
  ],
  backHome: "Back to home",
};

export const privacyRu: LegalDocument = {
  metaTitle: "Политика конфиденциальности",
  metaDescription:
    "Как сервис Аркана (Arkana) собирает, использует и передаёт персональные данные в приложении и на сайте.",
  title: "Политика конфиденциальности",
  intro:
    "Политика относится к сервису Аркана / Arkana (сайт и приложение com.arkana для Android/iOS). Сервис предназначен для развлечения и личной рефлексии. Ниже — какие данные мы обрабатываем и какие у вас есть возможности.",
  sections: [
    {
      heading: "Оператор",
      paragraphs: [
        "Сервис публикуется под названием Аркана (Arkana). Контакт по вопросам приватности: адрес поддержки из Google Play или страницы удаления аккаунта.",
      ],
    },
    {
      heading: "Какие данные собираем",
      bullets: [
        "Идентификаторы аккаунта: гостевой или вход через Google (email, имя, id Google).",
        "Профиль: отображаемое имя, дата и приблизительное время рождения при онбординге.",
        "Активность: история и результаты раскладов (таро, руны, нумерология, астрология).",
        "Покупки: идентификаторы подписок и транзакций Google Play / App Store после проверки на сервере (номер карты мы не получаем).",
        "Технические данные: запросы по HTTPS, серверные логи без рекламных профилей.",
      ],
      paragraphs: [],
    },
    {
      heading: "Зачем используем",
      bullets: [
        "Расклады, история, подписки Plus/Pro и функции аккаунта.",
        "Проверка покупок в магазине и защита от злоупотреблений.",
        "Надёжность и безопасность сервиса.",
      ],
      paragraphs: [],
    },
    {
      heading: "Передача третьим лицам",
      paragraphs: ["Мы не продаём персональные данные. Передача только для работы сервиса:"],
      bullets: [
        "OpenAI — текст запросов и контекст расклада для AI-интерпретаций (может включать имя или дату рождения).",
        "Google — вход и оплата через Google Play (политики Google).",
        "Apple — оплата в App Store в iOS-приложении (политики Apple).",
      ],
    },
    {
      heading: "Хранение и безопасность",
      paragraphs: [
        "Данные на наших серверах, передача по HTTPS (TLS). Храним до запроса на удаление или пока нужно для целей выше, с учётом закона.",
      ],
    },
    {
      heading: "Ваши права и удаление",
      paragraphs: ["Запрос на удаление аккаунта и данных — порядок и состав данных:"],
      bullets: ["https://arkanataro.duckdns.org/account/delete"],
    },
    {
      heading: "Дети",
      paragraphs: [
        "Сервис не направлен детям младше 13 лет (или минимального возраста в вашей стране). Сознательно не собираем данные детей.",
      ],
    },
    {
      heading: "Изменения",
      paragraphs: [
        "Политику можем обновлять. Актуальная версия на этой странице. Продолжение использования после изменений означает согласие с новой редакцией.",
      ],
    },
  ],
  backHome: "На главную",
};