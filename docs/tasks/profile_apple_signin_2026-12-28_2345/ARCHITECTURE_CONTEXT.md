# Architecture Context

## Целевой поток (mobile)

```mermaid
sequenceDiagram
  participant P as ProfileScreen
  participant AC as AuthContext
  participant Apple as ASAuthorization
  participant API as POST /api/mobile/auth/apple
  participant U as authenticateAppleForMobile
  participant JWT as issueMobileSession

  P->>AC: signInWithApple()
  AC->>Apple: request identityToken
  Apple-->>AC: identityToken + user (email optional)
  AC->>API: JSON identityToken + Bearer guest
  API->>API: verifyAppleIdToken aud=com.arkana
  API->>U: link guest / find by appleId or email
  U-->>API: User
  API->>JWT: access + refresh
  JWT-->>AC: session
  AC-->>P: user updated
```

## Зеркало Google (файлы)

| Слой | Google (есть) | Apple (добавить) |
|------|---------------|------------------|
| Route | `webapp/src/app/api/mobile/auth/google/route.ts` | `.../apple/route.ts` |
| Verify | `webapp/src/lib/auth/verify-google-id-token.ts` | `verify-apple-id-token.ts` |
| DB | `authenticateGoogleForMobile` в `webapp/src/lib/db/users.ts` | `authenticateAppleForMobile` |
| Schema | `googleId` | `appleId String? @unique` |
| Mobile API | `loginWithGoogleIdToken` | `loginWithAppleIdentityToken` |
| Auth | `AuthContext.signInWithGoogle` | `signInWithApple` |
| UI | `ProfileScreen` Google button | Apple button (iOS; Android скрыть) |

## Webapp профиль (фаза 2, опционально)

- `AuthModal`: кнопка Apple → `signIn("apple")` NextAuth
- `webapp/src/auth.ts`: provider Apple, env `AUTH_APPLE_ID`, secret из .p8
- Services ID + return URL на прод-домен (`arkanataro.duckdns.org` или будущий)

Без NextAuth Apple веб-профиль по-прежнему входит только через Google из модалки — для **только App Store** достаточно mobile.

## Идентичность пользователя

- Первичный ключ провайдера: `appleId` (sub из JWT).
- Merge по email — аналогично Google; учитывать `privaterelay@icloud.com` и отсутствие email при повторном входе (хранить email с первого consent).