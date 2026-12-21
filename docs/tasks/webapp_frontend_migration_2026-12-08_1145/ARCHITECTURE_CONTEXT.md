# ARCHITECTURE_CONTEXT — целевая система

**Date:** 2026-12-08

---

## 1. Рекомендуемый target (ADR-миграция-001)

**Split UI / API с единым origin в production.**

```
                    ┌─────────────────────────────────┐
  Browser           │  same origin: arcana.example    │
                    │  ┌──────────┐   ┌────────────┐  │
                    │  │ webapp   │   │ legacy API │  │
                    │  │ (pages)  │──►│ /api/*     │  │
                    │  │ Next 15+ │   │ Next 16    │  │
                    │  └──────────┘   │ Prisma     │  │
                    │       ▲         │ Auth.js    │  │
                    │       │         └────────────┘  │
                    │  rewrite/proxy (dev + prod)     │
                    └─────────────────────────────────┘
```

**Почему не «всё в webapp» сразу:** Prisma, OpenAI, Auth providers уже в корне; перенос API = второй проект с дублированием env и миграций.

**Почему не «влить webapp в src/» сразу:** разный Tailwind/Next; риск большого bang-bang merge. Поэтапно: сначала работающий webapp+API, потом опциональная консолидация репозитория.

---

## 2. Shared layer (новый)

```
packages/core/          # typescript, без React
  practices/ids.ts        # readingId constants
  tarot/cards.ts          # move from src/lib/tarot (deck, draw)
  runes/...
  numerology/...          # только расчёты, не AI
  api/types.ts            # PublicUser, PublicPractice, payloads
```

Потребители: корневой `src/lib` (re-export), `webapp` (import из workspace).

Альтернатива без monorepo на волне 0: **дублировать только `readingId` enum в webapp** — допустимо временно, но против NO HOTFIXES на длинной дистанции; `packages/core` предпочтительнее.

---

## 3. webapp — слои

```
webapp/src/
  lib/api/           # fetch wrappers, credentials: 'include'
  lib/auth/          # SessionProvider, signIn hooks (thin)
  store/             # zustand — порт логики user store
  features/
    tarot/           # UI flows (новый дизайн)
    numerology/
    astrology/
    runes/
    history/
    profile/
  components/landing/  # существующее
```

**Правило:** клиент не импортирует `openai` / `prisma`. Только HTTP к backend.

---

## 4. Интеграция Auth.js cross-app

| Проблема | Решение |
|----------|---------|
| Cookie на другом порту (3000 vs 3001) | `webapp/next.config` **rewrites** `/api/:path*` → `BACKEND_URL` |
| NextAuth в webapp отсутствует | Не поднимать второй Auth; проксировать `/api/auth/*` на backend |
| Telegram TMA | Те же env на backend; webapp только UI + `signIn` через прокси |

Dev:

- Backend: `npm run dev` → port **3001** (явно в docs)  
- webapp: `BACKEND_URL=http://localhost:3001`, rewrites включены  

Prod: ingress/route rules — `/api` → backend service, `/` → webapp service.

---

## 5. Маппинг UI webapp ↔ arcana practiceId

Минимальный продуктовый набор для лендинга (пример):

| webapp slug (новый) | arcana readingId |
|---------------------|------------------|
| daily-card | tarot-daily |
| three-card | tarot-three |
| yes-no | tarot-yes-no |
| relationship | tarot-relationship |
| celtic-cross | tarot-celtic |
| … | num-*, astro-*, rune-* |

Остальные slug из `landing-data.ts` (love-future, career, …) — **фаза 2** или 301 на ближайший arcana расклад.

---

## 6. Ассеты

- Скопировать `public/tarot` → `webapp/public/tarot` **или** symlink в dev; в build — физическая копия.  
- Руны в UI расклада — legacy glyph components, не flip-catalog.

---

## 7. Рендеринг

Наследуем стратегию `docs/features/rendering-ssg-csr.md`:

- Маркетинг: SSG  
- `/profile`, `/history/*`: client-only shells, `noindex`  
- Реализация в webapp: `dynamic(..., { ssr: false })` для личных зон (Next 15 синтаксис)

---

## 8. Что остаётся в legacy до cutover

- `src/app/api/**`  
- `src/auth.ts`, `prisma/`  
- `src/lib/ai/**`  

Удаляется после cutover: `src/components/tarot/*` на корне, старый `Hero`, marketing shell — по чеклисту IMPLEMENTATION_REPORT.

**Status:** ARCHITECTURE COMPLETE