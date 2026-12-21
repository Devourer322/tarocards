# SOLUTION_PLAN — поэтапный перенос

**Date:** 2026-12-08

---

## Принципы

1. Вертикальные срезы по практикам (таро целиком, затем нумерология…).  
2. Каждая волна — demoable на `webapp` + регресс legacy до cutover.  
3. Контракт API не меняем без крайней необходимости.  
4. Дизайн webapp — источник истины для визуала; **i18n RU+EN** с переключателем (см. DECISIONS.md).

---

## Волна 0 — Platform (1–2 дня)

| # | Задача | Выход |
|---|--------|--------|
| 0.1 | `webapp/next.config.ts` rewrites `/api/:path*` → `BACKEND_URL` | Cookie auth в dev |
| 0.2 | Env: `BACKEND_URL`, `NEXT_PUBLIC_SITE_URL`; документ в `docs/env.local.template` | |
| 0.3 | `webapp/src/lib/api/client.ts` — JSON fetch, ошибки 401/403/429 | |
| 0.4 | Скопировать `public/tarot` в webapp | Карты в UI |
| 0.5 | Добавить `framer-motion`, `zustand` в webapp | Паритет анимаций |
| 0.6 | Порт `useUserStore` + модалки Auth/Limit (новый дизайн) | |
| 0.7 | Страницы-заглушки `/sign-in` → модалка или redirect flow | Убрать 404 header |
| 0.8 | Optional: npm workspaces + `packages/core` scaffold | |
| 0.9 | i18n scaffold (RU/EN), переключатель в `SiteHeader` | |

**Gate:** `fetchMe` + Google signIn через прокси работает локально.

---

## Волна 1 — Account & history (2–3 дня)

| # | Задача |
|---|--------|
| 1.1 | `/profile` в webapp (birthDate если есть в API) |
| 1.2 | `/history`, `/history/[id]` — список и деталь |
| 1.3 | `usePersistPractice` + POST `/api/practices` |
| 1.4 | Реплей tarot-daily (порт `DailyCardReading` replay mode) |
| 1.5 | Metadata `noindex` для личных страниц |

**Gate:** полный цикл login → расклад → история → replay.

---

## Волна 2 — Tarot (3–5 дней)

Порт 5 компонентов с адаптацией под webapp layout (overlay / full-page — решение в симуляции):

- DailyCardReading  
- ThreeCardReading  
- YesNoReading  
- RelationshipReading  
- CelticCrossReading  

Подключение:

- Локальный draw из shared/core (как в legacy)  
- `useAiReadingText` → `/api/readings/generate`  
- PracticePicker на лендинге: связать `ReadingsSection` с `practiceId` вместо мёртвых `/reading/*`

**Gate:** 5/5 таро раскладов идентичны по данным legacy (snapshot cards в JSON).

---

## Волна 3 — Numerology + Runes (3–4 дня)

5 + 3 практики, формы ввода (даты, имена, вопросы).

---

## Волна 4 — Astrology (4–5 дней)

6 практик; натал — самый сложный UX (много полей).

---

## Волна 5 — Cutover & cleanup (2–3 дня)

| # | Задача |
|---|--------|
| 5.1 | SEO: sitemap/robots в webapp, RU metadata (если выбран RU) |
| 5.2 | Редирект корневого `/` на webapp или наоборот в prod |
| 5.3 | Удаление/архив legacy UI в корне |
| 5.4 | Playwright: smoke 19 practices + auth |
| 5.5 | Обновить INDEX.md, MASTER_REFERENCE, CYCLE_REGISTRY |

---

## Волна 6 (optional) — Консолидация репо

- Поднять webapp на Next 16 + Tailwind 4  
- Или merge `webapp` → `src/` одним приложением  

Только после стабильного cutover.

---

## Зависимости между волнами

```
W0 Platform → W1 History → W2 Tarot
                ↓
         W3 Num/Runes → W4 Astro → W5 Cutover
```

**Status:** SOLUTION PLAN COMPLETE