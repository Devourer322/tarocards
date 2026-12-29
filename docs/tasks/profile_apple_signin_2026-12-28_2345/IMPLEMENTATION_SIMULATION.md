# Implementation Simulation

Пошаговая репетиция перед кодом.

## Шаг 1 — Миграция

- Добавить поле → `npx prisma migrate dev` (локально, **после вашего разрешения на команды**)
- Убедиться, что существующие пользователи с `googleId` не затронуты

## Шаг 2 — verify-apple-id-token

- При невалидном JWT route возвращает 401 (как Google)
- При валидном — `{ appleId, email?, name? }`
- Неверный `aud` (опечатка bundle) → все входы 401 — типичная ошибка настройки

## Шаг 3 — authenticateAppleForMobile

Сценарии:

| # | Состояние | Действие | Результат |
|---|-----------|----------|-----------|
| A | Гость + Bearer | Apple OK | `appleId` на том же userId, история сохранена |
| B | Нет Bearer | Apple OK, новый sub | Новый пользователь |
| C | User с googleId, тот же email | Apple первый раз | Merge: один user, оба id |
| D | Apple без email в JWT | Повторный вход | Поиск только по `appleId` |

## Шаг 4 — AuthContext

- Отмена Apple UI → сообщение «Вход через Apple отменён» (аналог Google)
- После успеха `GoogleSignin.signOut` не нужен; при `signOut` не вызывать Apple revoke без требования продукта

## Шаг 5 — ProfileScreen

- Две кнопки: `disabled={busy}` на обеих при любом входе
- Android: только Google

## Шаг 6 — Сборка iOS

- Без capability: runtime error или отказ компиляции — проверить в Xcode до TestFlight

## Откат

- Feature можно отключить UI-флагом только как временная мера; для App Store нужна кнопка. Откат — revert миграции только если нет production `apple_id` в БД.