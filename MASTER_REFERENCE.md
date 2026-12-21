# arcana — Master Reference

## Identity

- **Project**: arcana
- **Description**: Веб-приложение для таро, рун, астрологии и нумерологии с AI-интерпретациями
- **Stack**: Next.js 16 (`webapp`), Tailwind 4, TypeScript, React 19.2, Prisma, NextAuth v5, OpenAI
- **Domain**: spirituality / divination

## Architecture (post cutover)

Единое приложение в **`webapp/`** (npm package `web`):

| Layer | Path |
|-------|------|
| App Router pages | `webapp/src/app/` |
| Route Handlers API | `webapp/src/app/api/` |
| Auth | `webapp/src/auth.ts`, `webapp/src/lib/auth/` |
| Domain (tarot, num, astro, runes) | `webapp/src/lib/*` |
| Practice UI + orchestrator | `webapp/src/components/`, `HomePracticeOrchestrator` |
| Client state | `webapp/src/store/user.ts` (zustand) |
| i18n | `webapp/src/i18n/` (RU/EN) |

**Database:** `prisma/schema.prisma` (корень репо). Prisma Client для webapp: generator `client_webapp` → `webapp/node_modules/.prisma/client`.

**Legacy:** корневой пакет `app` (`src/`) — заморожен, см. `docs/legacy/LEGACY_APP.md`.

**Mobile:** `mobile/` — React Native CLI → `/api/*`, JWT (`/api/mobile/auth/*`), **19 практик** via `/api/readings/context` + `/api/readings/generate`. См. `mobile/README.md`, `docs/tasks/react_native_mobile_app_2026-12-21_1500/WAVE2_COMPLETE.md`.

## Practices (19 implemented)

Список `readingId`: `webapp/src/lib/practices/implemented-readings.ts`

| Группа | IDs |
|--------|-----|
| Tarot (5) | tarot-daily, tarot-three, tarot-yes-no, tarot-relationship, tarot-celtic |
| Numerology (5) | num-daily … num-compatibility |
| Astrology (6) | astro-today … astro-natal |
| Runes (3) | rune-daily, rune-three, rune-question |

## Key env vars (`webapp/.env.local`)

`DATABASE_URL`, `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `AUTH_URL`, `NEXT_PUBLIC_SITE_URL`, `OPENAI_API_KEY`, опционально Telegram.

## SEO

- `webapp/src/app/sitemap.ts`, `robots.ts`
- Private routes: `webapp/src/lib/seo/private-page.ts`

## Deploy

`docs/tasks/webapp_frontend_migration_2026-12-08_1145/DEPLOY_CUTOVER.md`

## Data / M7

| Path | Purpose |
|------|---------|
| `.m7/memory/` | Persisted memory (JSON) |
| `memory-bank/` | Markdown knowledge bank |
| `docs/tasks/` | M7 task artifacts |

*Updated: 2026-12-08*