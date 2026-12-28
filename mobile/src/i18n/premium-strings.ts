export const premiumUi = {
  kicker: 'Аркана',
  title: 'Plus',
  hint: 'Оплата через Google Play или App Store. Период: 1, 3, 6 или 12 месяцев.',
  currentPlan: 'Сейчас',
  cta: 'Оформить',
  legal:
    'Подписка продлевается автоматически, пока её не отменят. Управление — в Google Play или настройках Apple ID.',
  loadError: 'Не удалось загрузить каталог подписок',
  purchaseError: 'Не удалось начать покупку',
  popular: 'Выгодно',
  storeUnavailable:
    'Google Play не отдал цены по этим подпискам — кнопка «Оформить» отключена. Нужны: приложение в Internal/Closed testing, активные подписки arcana_plus_* в консоли, тот же com.arkana и release-подпись, установка с трека Play (или internal sharing) под аккаунтом License tester. Sideload через adb часто даёт «—» и серые кнопки.',
} as const;