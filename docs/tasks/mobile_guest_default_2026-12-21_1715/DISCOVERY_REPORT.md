# Discovery: гостевой режим по умолчанию (mobile)

## Запрос

Не требовать Google при старте: сразу гостевой аккаунт, вход/привязка отдельно в профиле.

## Текущее поведение

- `RootNavigator`: без JWT → только `LoginScreen`.
- Бэкенд: только `POST /api/mobile/auth/google` создаёт пользователя и сессию.

## Решение

- `POST /api/mobile/auth/guest` — пользователь без email/google/telegram, JWT как у обычного mobile.
- `PublicUser.isGuest` — derived: нет привязок.
- Google с заголовком `Authorization: Bearer` от гостя — апгрейд или слияние практик в существующий Google-аккаунт.

## Файлы

- `webapp/src/lib/db/users.ts`, `api/mobile/auth/guest`, `api/mobile/auth/google`
- `mobile/src/auth/AuthContext.tsx`, `RootNavigator`, `ProfileScreen`, `api/client.ts`