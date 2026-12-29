# Implementation Report

**Статус:** фаза 1 реализована (backend + mobile iOS UI + entitlements)

## Сделано

| Область | Изменения |
|---------|-----------|
| Prisma | `User.appleId` unique |
| Verify | `webapp/src/lib/auth/verify-apple-id-token.ts` (JWKS Apple, `APPLE_BUNDLE_ID`) |
| DB | `authenticateAppleForMobile`, `findOrCreateAppleUser`; `isGuestUser` учитывает `appleId` |
| API | `POST /api/mobile/auth/apple` |
| Mobile | `@invertase/react-native-apple-authentication`, `signInWithApple`, кнопка в `ProfileScreen` |
| iOS | `ArcanaMobile.entitlements`, `CODE_SIGN_ENTITLEMENTS` |
| Тесты | `users-guest.test.ts` — кейс Apple |
| Доки | `INDEX.md`, `docs/env.local.template` |

## UI (бренд OAuth)

- Mobile профиль: нативные `GoogleSigninButton` + `AppleButton` (`OAuthSignInButtons.tsx`)
- Web: `OAuthBrandButtons.tsx` (логотипы Google/Apple, гайдлайны цветов); Apple на web пока `disabled` до NextAuth

## Не в scope (фаза 2)

- NextAuth Apple и кнопка в `AuthModal` / web `/profile`

## Действия у вас

1. `cd webapp && npm run db:push` — колонка `apple_id` в БД (dev/prod).
2. В `webapp/.env.local`: `APPLE_BUNDLE_ID=com.arkana`, `MOBILE_AUTH_ENABLED=true`.
3. В Apple Developer: App ID `com.arkana` → Sign In with Apple.
4. Пересборка iOS после `pod install` (уже в репо; локально — Xcode / `npm run mobile:ios`).

## Проверка (фаза 3)

- [ ] Гость → Профиль → Apple → 200, не гость
- [ ] Повторный вход → тот же user
- [ ] Google + тот же email → merge без дубликата