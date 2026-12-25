# Architecture

## Поток mobile (целевой)

```mermaid
sequenceDiagram
  participant App as mobile AuthContext
  participant IdP as Google / Apple
  participant API as webapp /api/mobile/auth/*
  participant DB as PostgreSQL

  App->>IdP: Native sign-in
  IdP-->>App: idToken (JWT)
  App->>API: POST + Bearer guest JWT
  API->>API: verify token aud/iss
  API->>DB: link guest or find user
  API-->>App: access + refresh JWT
```

## Файлы для расширения (Apple)

| Область | Файл / действие |
|---------|------------------|
| Schema | `prisma/schema.prisma` — `appleId String? @unique` |
| Users | `authenticateAppleForMobile`, `findOrCreateAppleUser`, `isGuestUser` + appleId |
| Verify | `webapp/src/lib/auth/verify-apple-id-token.ts` (JWKS Apple) |
| Route | `webapp/src/app/api/mobile/auth/apple/route.ts` |
| Web (опц.) | `next-auth/providers/apple` + env `AUTH_APPLE_*` |
| Mobile | `@invertase/react-native-apple-authentication`, iOS capability |
| UI | `ProfileScreen` — кнопка Apple (только iOS или везде по продукту) |

## Google — без смены архитектуры

Донастройка только credentials + env; код уже готов принять Android `aud` через `AUTH_GOOGLE_ANDROID_CLIENT_ID`.