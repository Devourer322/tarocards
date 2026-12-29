# Impact Analysis

## Затронутые области

| Область | Риск регрессии | Комментарий |
|---------|----------------|-------------|
| Mobile guest flow | Средний | Новый код только при явном нажатии Apple; не трогать `loginAsGuest` при старте |
| Google sign-in | Низкий | Параллельный метод, общий merge |
| Web profile | Низкий до фазы 2 | Без изменений, если не трогать AuthModal |
| DB | Средний | Миграция + unique `apple_id`; конфликт при ручных данных |
| App Store review | Выский если пропустить | Без кнопки Apple на iOS при Google — отказ 4.8 |

## Зависимости

- `MOBILE_AUTH_ENABLED`, `MOBILE_JWT_SECRET` — без изменений контракта
- React Native 0.89 + Pod — совместимость `@invertase/react-native-apple-authentication` проверить через Context7 перед фиксацией версии

## i18n

- Mobile: строки сейчас захардкожены в `ProfileScreen` (RU) — добавить строку Apple в том же стиле или вынести в `mobile/src/i18n` при касании
- Webapp: `messages.auth.apple` / `messages.profile` при фазе 2

## Тесты

- Нет автотеста native Apple в CI — ручная проверка на симуляторе/устройстве с Apple ID
- Можно unit-test `verify-apple-id-token` с зафиксированным mock JWT (без сети — mock jwks)

## Документация

- `docs/env.local.template` — `APPLE_BUNDLE_ID`
- `tarocards/INDEX.md` — статус Apple auth после реализации