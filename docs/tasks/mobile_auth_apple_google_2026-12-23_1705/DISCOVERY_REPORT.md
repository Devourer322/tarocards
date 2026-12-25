# Discovery

## Уже реализовано

| Слой | Google |
|------|--------|
| Web | NextAuth `Google` в `webapp/src/auth.ts`, callback `/api/auth/callback/google` |
| Mobile UI | `ProfileScreen` → `signInWithGoogle()` |
| Mobile SDK | `@react-native-google-signin/google-signin`, `webClientId` = `GOOGLE_WEB_CLIENT_ID` |
| API | `POST /api/mobile/auth/google` + `verifyGoogleIdToken` (tokeninfo, aud) |
| БД | `User.googleId` unique, `authenticateGoogleForMobile` + merge гостя |
| Env web | `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, опц. `AUTH_GOOGLE_ANDROID_CLIENT_ID` |
| Env mobile | `GOOGLE_WEB_CLIENT_ID` (= Web Client ID) |

## Не реализовано

- Sign in with Apple (нет поля `appleId`, нет API route, нет RN-пакета)
- NextAuth провайдер Apple для сайта (опционально, но логично для единого аккаунта)
- iOS entitlement Sign in with Apple в Xcode
- Документация Apple отдельным файлом (пока только этот цикл)

## Наблюдение по логам dev

`AUTH_GOOGLE_ID не похож на Client ID` — в `.env.local` подставлен не тот идентификатор (часто путают с `AUTH_SECRET`). Mobile-вход не чинится без корректного **Web** Client ID в `GOOGLE_WEB_CLIENT_ID` и совпадения `aud` на сервере.

## App Store

Если в iOS-приложении есть сторонний вход (Google), Apple требует **Sign in with Apple** на том же экране (Guideline 4.8), кроме узких исключений.