# WAVE 0 — отчёт реализации

**Date:** 2026-12-08  
**Gate:** `fetchMe` + Google `signIn` на одном origin

## Чеклист SOLUTION_PLAN

| # | Задача | Статус |
|---|--------|--------|
| 0.1 | Platform / API доступ с `:3000` | ✅ единый Next в `webapp` (без rewrites) |
| 0.2 | Env в `docs/env.local.template` + README webapp | ✅ |
| 0.3 | `webapp/src/lib/api/client.ts` | ✅ |
| 0.4 | `public/tarot` → `webapp/public/tarot` | ✅ |
| 0.5 | framer-motion, zustand, next-auth | ✅ |
| 0.6 | store + Auth/Limit modals | ✅ |
| 0.7 | `/sign-in` | ✅ |
| 0.8 | `packages/core` | ⏸ optional |
| 0.9 | i18n RU/EN + переключатель header | ✅ |

## Локальная проверка

```cmd
cd /d d:\arcana\webapp
copy ..\docs\env.local.template .env.local
npm install
npm run dev
```

`webapp/.env.local`: `DATABASE_URL`, `AUTH_SECRET`, `AUTH_GOOGLE_*`, `AUTH_URL=http://localhost:3000`, `OPENAI_API_KEY`.

1. http://localhost:3000/sign-in → Google  
2. `GET /api/users/me` 200 (без `:3001`)

## Следующее

Волна 1 завершена; волна 2 — таро + консолидация API в `webapp`.