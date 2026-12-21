# SOLUTION_PLAN — React Native mobile

**Phase:** SOLUTION  
**Date:** 2026-12-21

---

## Стратегия

Три параллельных трека с жёсткой последовательностью внутри трека:

1. **Track A — Scaffold** (`mobile/`) без бэкенд-изменений.  
2. **Track B — Mobile auth API** в `webapp` + общий `getSessionUserFromRequest`.  
3. **Track C — MVP UX** (login → profile → одна практика → история).

Track B блокирует полноценный Track C, но A можно начать сразу после разрешения на команды.

---

## Track A — Scaffold React Native CLI

### A1. Инициализация

- Каталог: `d:\arcana\mobile`
- Команда (после одобрения):  
  `npx @react-native-community/cli@latest init ArcanaMobile --directory mobile --pm npm --skip-git-init`
- Уточнить `applicationId` / `bundleIdentifier` до релиза.

### A2. Repo hygiene

- Добавить в корневой `.gitignore`: `mobile/android/.gradle`, `mobile/android/app/build`, `mobile/ios/Pods`, etc. (шаблон RN + проектные правила).
- `mobile/.env.example`: `API_BASE_URL=`
- `mobile/README.md`: Android setup, запуск webapp, troubleshooting cleartext.

### A3. Корневые скрипты

```json
"mobile:start": "npm --prefix mobile start",
"mobile:android": "npm --prefix mobile run android"
```

### A4. Минимальный код

- `src/config/env.ts` — чтение `react-native-config` или `babel-plugin-inline-dotenv` (выбор при реализации, Context7).
- `src/api/client.ts` — `getHealth()`.
- `App.tsx` — экран «Arcana Mobile» + статус health.

**Критерий готовности A:** эмулятор Android показывает OK от `/api/health` при запущенном `npm run dev` в корне.

---

## Track B — Mobile Auth (webapp)

### B1. Prisma (если нужен refresh)

```prisma
model MobileRefreshToken {
  id        String   @id @default(cuid())
  userId    String
  tokenHash String   @unique
  expiresAt DateTime
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}
```

### B2. Routes (новые)

| Route | Назначение |
|-------|------------|
| `POST /api/mobile/auth/google` | Обмен Google `idToken` → access + refresh |
| `POST /api/mobile/auth/refresh` | Rotation refresh |
| `POST /api/mobile/auth/logout` | Invalidate refresh |

### B3. Рефактор session helper

- Файл: `webapp/src/lib/auth/session.ts`
- Добавить `getSessionUserFromRequest(request: Request)`:
  1. Parse `Authorization: Bearer`
  2. Verify JWT (тот же `AUTH_SECRET` или отдельный `MOBILE_JWT_SECRET`)
  3. Иначе `auth()` как сейчас

### B4. Обновить protected routes

Заменить `getSessionUser()` на `getSessionUserFromRequest(request)` в:

- `api/users/me/route.ts`
- `api/practices/route.ts`
- `api/practices/[id]/route.ts`
- `api/readings/generate/route.ts`
- `api/readings/tarot-daily/route.ts`

### B5. Тесты

- `npm run test:mobile-auth` — валидация google token mock, expired JWT, happy path.

**Критерий готовности B:** Postman/curl с Bearer получает те же JSON, что и browser session.

---

## Track C — MVP приложение

### C1. Auth UI

- Google Sign-In button → сохранение токенов в `react-native-keychain`.
- Auto-refresh на 401.

### C2. Экраны

| Screen | Содержание |
|--------|------------|
| Login | Google |
| Home | Список 3–5 практик (MVP subset) |
| Tarot daily | Упрощённый flow |
| History | List from `/api/practices` |
| Profile | `/api/users/me` + logout |

### C3. i18n

- Default `ru`; структура ключей по образцу `messages.ts` (постепенно).

---

## Волны после MVP

| Волна | Scope |
|-------|--------|
| W2 | Все 19 практик |
| W3 | `packages/shared-i18n` |
| W4 | Push notifications |
| W5 | Store listing, iOS CI |

---

## Context7 (перед кодом)

- `react-native` CLI init flags
- `@react-native-google-signin/google-signin` + New Architecture
- `react-native-keychain`

---

## Adversarial Review

| Counter-argument | Rebuttal |
|------------------|----------|
| **Два параллельных auth (NextAuth + JWT) усложнят поддержку и дадут дыры** | Один helper `getSessionUserFromRequest` + те же `PublicUser` и те же route handlers; JWT только для clients без cookie; покрытие тестами cookie + Bearer |
| **RN CLI на Windows без Mac — «полумобильный» продукт** | Цель MVP — Android dev + архитектура iOS; релиз iOS через CI/Mac — отдельная волна, не повод для Expo/WebView |
| **Проще встроить WebView всего webapp** | Нарушает запрос пользователя (RN CLI), ухудшает OAuth и UX; дублирует Telegram-подход без нативной ценности |

**Reframing check:** отсутствие catalog API не «обходим» бесконечным хардкодом — зафиксирован sync с `implemented-readings.ts` и пакет i18n во W2.

---

## Epistemic grounding

```json
{
  "premises": [
    { "id": "P1", "claim": "Защищённые API используют только cookie session", "status": "VERIFIED", "ref": "webapp/src/lib/auth/session.ts" },
    { "id": "P2", "claim": "Google login уже есть на сервере для web", "status": "VERIFIED", "ref": "webapp/src/auth.ts" },
    { "id": "P3", "claim": "Актуальные версии RN CLI совместимы с google-signin", "status": "UNKNOWN", "ref": "Context7 before init" }
  ]
}
```

---

**Status:** SOLUTION COMPLETE