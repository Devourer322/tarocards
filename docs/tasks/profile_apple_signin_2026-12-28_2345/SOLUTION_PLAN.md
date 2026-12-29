# Solution Plan

## Фаза 1 — Backend + mobile (профиль iOS)

### 1. Prisma

```prisma
appleId String? @unique @map("apple_id")
```

Миграция на dev/prod по вашему процессу deploy.

### 2. Verify token

`webapp/src/lib/auth/verify-apple-id-token.ts`:

- JWKS: `https://appleid.apple.com/auth/keys`
- Проверки: подпись, `iss` = `https://appleid.apple.com`, `aud` = `APPLE_BUNDLE_ID` (`com.arkana`)
- Из payload: `sub` → appleId, `email`, `email_verified`

Env:

```env
APPLE_BUNDLE_ID=com.arkana
```

(Опционально `APPLE_TEAM_ID` / ключи — для server-to-server; для native identity token достаточно JWKS + aud.)

### 3. Users layer

`authenticateAppleForMobile(linkGuestUserId, { appleId, email, name })` — копия логики Google:

- если Bearer → привязать `appleId` к гостю или merge
- иначе find by `appleId`, иначе by email, иначе create

Обновить `isGuestUser` / типы сессии, если `appleId` участвует в «не гость».

### 4. Route

`POST /api/mobile/auth/apple` body: `{ identityToken: string }`, те же guards что google (`isMobileAuthEnabled`, optional Bearer).

### 5. Mobile client

- Зависимость: `@invertase/react-native-apple-authentication`
- `loginWithAppleIdentityToken` в `mobile/src/api/client.ts`
- `AuthContext.signInWithApple`: `appleAuth.performRequest`, передать `identityToken`, затем `setUser` как у Google
- Экспорт в `useAuth()`

### 6. Profile UI

`ProfileScreen.tsx`:

- Вторая кнопка «Войти через Apple» (стиль secondary, под Google)
- `Platform.OS === 'ios'` && `appleAuth.isSupported`
- Общий `busy` / `error` как у Google

### 7. Xcode

- Target **Sign In with Apple** capability
- `pod install` в `mobile/ios`

### 8. Apple Developer

1. App ID `com.arkana` → Sign In with Apple enabled
2. (Web позже) Services ID + domain для NextAuth

## Фаза 2 — Webapp профиль (если нужен паритет)

1. NextAuth Apple provider в `webapp/src/auth.ts`
2. `messages.auth.apple`, кнопка в `AuthModal.tsx`
3. `UserProvider` / session types: `appleId` при необходимости

## Фаза 3 — Проверка

| Шаг | Ожидание |
|-----|----------|
| Гость → Профиль → Apple | 200 `POST /api/mobile/auth/apple`, гость не гость |
| Повторный вход | Тот же user по `appleId` |
| Google после Apple (один email) | Merge без дубликата (см. RISK) |
| Web профиль без фазы 2 | Модалка по-прежнему только Google — задокументировать |

## Порядок коммитов (рекомендация)

1. Schema + users + verify + route  
2. Mobile SDK + AuthContext + ProfileScreen + iOS capability  
3. i18n + docs env template  
4. (Опц.) NextAuth Apple + AuthModal  