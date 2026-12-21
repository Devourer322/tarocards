# ARCHITECTURE_CONTEXT — mobile + webapp

**Phase:** ARCHITECTURE  
**Date:** 2026-12-21

---

## Контекст (C4 — Container)

```mermaid
flowchart TB
  subgraph clients [Clients]
    Web[Web Browser\nNext.js SSR/CSR]
    RN[React Native App\nmobile/]
    TMA[Telegram Mini App\nWebView]
  end

  subgraph arcana_server [webapp - Next.js]
    Pages[App Router Pages]
    API[Route Handlers /api/*]
    Auth[NextAuth + Mobile Auth]
    Domain[lib: tarot, practices, AI]
  end

  DB[(PostgreSQL\nPrisma)]

  Web --> Pages
  Web --> API
  TMA --> Pages
  TMA --> API
  RN -->|HTTPS JSON\nBearer JWT| API

  API --> Auth
  API --> Domain
  Auth --> DB
  Domain --> DB
```

---

## Целевая структура репозитория

```
arcana/
├── webapp/              # без изменений роли: UI + API + Auth
├── mobile/              # NEW: RN CLI (TypeScript)
│   ├── android/
│   ├── ios/
│   └── src/
│       ├── api/         # клиент к /api/*
│       ├── auth/        # secure storage, google sign-in
│       ├── navigation/
│       ├── screens/
│       └── i18n/
├── prisma/              # shared schema (корень)
└── packages/            # OPTIONAL later
    └── shared-i18n/     # волна 2
```

Корневой `package.json`: скрипты-обёртки `mobile:android`, `mobile:start` (по аналогии с `dev` → `webapp`).

---

## Слои мобильного клиента

| Слой | Ответственность |
|------|-----------------|
| **Config** | `API_BASE_URL`, feature flags, build flavors (dev/staging/prod) |
| **API client** | `fetch` + interceptors, typed DTO, refresh on 401 |
| **Auth** | Google Sign-In → `POST /api/mobile/auth/google` → secure store |
| **State** | Zustand или React Query (согласовать с web: там zustand для user) |
| **Navigation** | React Navigation (stack + tabs: Home, History, Profile) |
| **Screens** | Тонкие; бизнес-правила только с сервера |

---

## Интеграция auth (целевая)

### Web (как сейчас)

NextAuth → cookie → `auth()` → `getSessionUser()`.

### Mobile (новое)

1. RN: `@react-native-google-signin/google-signin` → `idToken`.
2. `POST /api/mobile/auth/google` с `{ idToken }`.
3. Сервер: верификация через Google tokeninfo / JWKS, `findOrCreate` user по `googleId` (как OAuth flow).
4. Ответ: `{ accessToken, refreshToken, expiresIn, user: PublicUser }`.
5. RN: `Authorization: Bearer <accessToken>` на всех protected routes.
6. `getSessionUserFromRequest(request)`:
   - если Bearer валиден → user;
   - иначе fallback на `auth()` cookie (web без изменений).

Refresh: `POST /api/mobile/auth/refresh` с rotation refresh token (хранение hashed в БД или отдельная таблица `MobileRefreshToken`).

**Не в MVP v0:** merge Telegram/Google в mobile UI.

---

## API mapping (MVP экраны)

| Экран | Endpoints |
|-------|-----------|
| Splash / Health | `GET /api/health` |
| Login | `POST /api/mobile/auth/*` (новый) |
| Profile | `GET /api/users/me` |
| Practice list | статика + `getPracticeReadings` логика позже на клиенте или `GET /api/...` если добавим catalog API |
| Tarot daily | существующий flow web + `POST /api/readings/tarot-daily`, `POST /api/practices` |
| History | `GET /api/practices` |

Примечание: отдельного публичного «catalog API» нет — каталог сейчас в i18n на web. Для mobile MVP допустимо **захардкодить список `implemented-readings`** в TS-модуле, синхронизируя с `implemented-readings.ts` (документировать в CODING_STANDARDS).

---

## Сеть (dev)

| Среда | Base URL |
|-------|----------|
| Android emulator | `http://10.0.2.2:3000` |
| iOS simulator | `http://localhost:3000` |
| Staging/prod | `https://<AUTH_URL host>` |

Android cleartext для localhost — `network_security_config.xml` только в debug.

---

## Тестирование

| Уровень | Инструмент |
|---------|------------|
| API mobile auth | vitest/jest в `webapp` (как `test:telegram-init-data`) |
| RN unit | Jest (из шаблона RN) |
| E2E mobile | Detox или Maestro — фаза после MVP smoke |

Playwright остаётся для web; mobile E2E — отдельный пайплайн.

---

**Status:** ARCHITECTURE COMPLETE