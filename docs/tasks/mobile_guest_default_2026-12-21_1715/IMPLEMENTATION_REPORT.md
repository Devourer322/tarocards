# Implementation: гостевой режим по умолчанию

## Сделано

1. API `POST /api/mobile/auth/guest` + `createGuestUser()` / `isGuestUser` / `authenticateGoogleForMobile`.
2. Mobile: при отсутствии сессии автоматически `loginAsGuest()`; табы сразу после загрузки.
3. Профиль: бейдж «Гостевой режим», кнопка Google; выход → новый гость.
4. Тест: `webapp/src/lib/db/users-guest.test.ts` для `isGuestUser`.

## Проверка

- Перезагрузить JS в Metro.
- Первый экран — практики; профиль без почты.
- После Google — email в профиле, история гостя на том же userId (или слита в существующий аккаунт).