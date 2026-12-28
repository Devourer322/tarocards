export type DeleteAccountPageMessages = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  appNameLabel: string;
  stepsTitle: string;
  steps: string[];
  emailSubject: string;
  emailBodyHint: string;
  webTitle: string;
  webSteps: string[];
  mobileTitle: string;
  mobileSteps: string[];
  deletedTitle: string;
  deletedItems: string[];
  keptTitle: string;
  keptItems: string[];
  retentionTitle: string;
  retentionBody: string;
  partialTitle: string;
  partialBody: string;
  contactTitle: string;
  contactNoEmail: string;
  backHome: string;
};

export const deleteAccountPageRu: DeleteAccountPageMessages = {
  metaTitle: "Удаление аккаунта и данных",
  metaDescription:
    "Как запросить удаление аккаунта Аркана, истории раскладов и связанных персональных данных в веб-версии и мобильном приложении.",
  title: "Удаление аккаунта и данных",
  intro:
    "Эта страница описывает, как запросить удаление учётной записи и связанных данных в сервисе «Аркана» (веб-сайт и мобильное приложение com.arkana). Мы обрабатываем запросы вручную и подтверждаем удаление на email, с которого вы обращаетесь (или на адрес, привязанный к Google-аккаунту в приложении).",
  appNameLabel: "Приложение / сервис: Аркана (Arkana)",
  stepsTitle: "Как подать запрос",
  steps: [
    "Напишите с email, который привязан к аккаунту (Google на сайте или в приложении). Если вы пользовались только гостевым режимом в приложении, укажите это и по возможности дату последнего использования и отображаемое имя из профиля.",
    "В теме письма укажите: «Запрос на удаление данных Аркана».",
    "В тексте попросите удалить аккаунт и все связанные данные. Подтверждение отправим на тот же адрес.",
  ],
  emailSubject: "Запрос на удаление данных Аркана",
  emailBodyHint:
    "Пример: «Прошу удалить мой аккаунт Аркана и все связанные данные (история раскладов, профиль, подписка на сервере). Согласен на удаление без возможности восстановления.»",
  webTitle: "Веб-версия (сайт)",
  webSteps: [
    "Войдите через Google на сайте, если аккаунт привязан к Google — так мы быстрее найдём запись в базе.",
    "Отправьте запрос на контактный email (см. ниже) с того же Google-email.",
    "После обработки запроса вы не сможете войти в старый профиль; при необходимости можно создать новый аккаунт.",
  ],
  mobileTitle: "Мобильное приложение (Android / iOS)",
  mobileSteps: [
    "Если вы входили через Google: отправьте запрос с этого Google-email.",
    "Гостевой режим: укажите в письме, что аккаунт гостевой, и приложите отображаемое имя и приблизительную дату регистрации/онбординга.",
    "Активная подписка Google Play / App Store: отмените её в настройках магазина; мы удаляем данные на нашем сервере, списания после отмены контролирует магазин.",
  ],
  deletedTitle: "Что удаляем на наших серверах",
  deletedItems: [
    "Профиль пользователя (имя, email при наличии, дата и время рождения, если вы их указывали)",
    "История практик и сохранённые результаты раскладов",
    "Привязки OAuth (Google и др.), мобильные refresh-токены",
    "Записи о верификации покупок в магазине (идентификаторы транзакций / product id), не сами платежи в Google или Apple",
  ],
  keptTitle: "Что может сохраняться",
  keptItems: [
    "Обезличенные технические логи (без привязки к личности) — ограниченное время для безопасности и диагностики",
    "Данные, которые обязаны хранить платёжные системы (Google Play / App Store) — по их правилам",
    "Запросы к провайдеру AI-интерпретаций обрабатывались в момент расклада; удаление копии на наших серверах не отзывает обработку у стороннего провайдера за прошлые запросы",
  ],
  retentionTitle: "Срок обработки",
  retentionBody:
    "Мы стараемся выполнить удаление в течение 30 календарных дней после подтверждения вашей личности. В отдельных случаях срок может быть до 90 дней — мы сообщим об этом в ответе.",
  partialTitle: "Удаление части данных без удаления аккаунта",
  partialBody:
    "Сейчас в интерфейсе нет отдельной функции удаления отдельных записей истории. Если вам нужно удалить только часть данных, опишите это в письме — рассмотрим запрос вручную.",
  contactTitle: "Контакт для запросов",
  contactNoEmail:
    "Контактный email для запросов пока не опубликован на сайте. Используйте адрес поддержки из карточки приложения в Google Play или App Store.",
  backHome: "На главную",
};

export const deleteAccountPageEn: DeleteAccountPageMessages = {
  metaTitle: "Delete account and data",
  metaDescription:
    "How to request deletion of your Arkana account, reading history, and related personal data for the website and mobile app.",
  title: "Delete account and data",
  intro:
    "This page explains how to request deletion of your account and related data in Arkana (website and mobile app com.arkana). We process requests manually and confirm deletion to the email you use to contact us (or the Google account email linked in the app).",
  appNameLabel: "App / service: Arkana (Аркана)",
  stepsTitle: "How to submit a request",
  steps: [
    "Write from the email linked to your account (Google on the web or in the app). If you only used guest mode in the app, state that and include your display name and approximate last-use date if possible.",
    "Use the subject line: “Arkana data deletion request”.",
    "Ask us to delete the account and all related data. We will confirm to the same address.",
  ],
  emailSubject: "Arkana data deletion request",
  emailBodyHint:
    "Example: “Please delete my Arkana account and all related data (reading history, profile, server-side subscription state). I understand this cannot be undone.”",
  webTitle: "Website",
  webSteps: [
    "Sign in with Google on the site if your account is linked — this helps us locate your record.",
    "Send the request from the same Google email using the contact below.",
    "After deletion you cannot access the old profile; you may create a new account if needed.",
  ],
  mobileTitle: "Mobile app (Android / iOS)",
  mobileSteps: [
    "If you signed in with Google, send the request from that Google email.",
    "Guest mode: state that the account is guest-only and include your display name and approximate onboarding date.",
    "Active Google Play / App Store subscription: cancel in store settings; we delete server-side data; billing after cancel is handled by the store.",
  ],
  deletedTitle: "What we delete on our servers",
  deletedItems: [
    "User profile (name, email if any, birth date and time if provided)",
    "Practice history and saved reading results",
    "OAuth links (Google, etc.) and mobile refresh tokens",
    "Store purchase verification records (transaction / product ids), not the payment itself in Google or Apple",
  ],
  keptTitle: "What may be retained",
  keptItems: [
    "De-identified technical logs for a limited time for security and diagnostics",
    "Data payment platforms must keep (Google Play / App Store) under their policies",
    "AI provider requests were processed at reading time; deleting our copy does not retract past processing by the third-party provider",
  ],
  retentionTitle: "Processing time",
  retentionBody:
    "We aim to complete deletion within 30 calendar days after verifying your identity. In some cases it may take up to 90 days — we will tell you in our reply.",
  partialTitle: "Deleting some data without deleting the account",
  partialBody:
    "There is no in-app control to delete individual history items yet. Describe what you need removed in your email and we will review manually.",
  contactTitle: "Contact for requests",
  contactNoEmail:
    "A public support email is not shown on this site yet. Use the support address from the Google Play or App Store listing.",
  backHome: "Back to home",
};