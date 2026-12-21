# ARCHITECTURE_CONTEXT — профиль / ЛК

## Стек и границы

- **UI:** Next.js App Router, CSR `/profile` (`noindex`), Framer Motion, Tailwind 4, `glass-card` / gold tokens.
- **State:** `useUserStore` → `GET /api/users/me`.
- **История:** `PracticeHistoryList` → `fetchPractices()` → `webapp/src/app/api/practices/route.ts`.
- **i18n:** `messages.profile.*` в `webapp/src/i18n/messages.ts` (расширять при новых блоках).

## Затрагиваемые файлы (при имплементации)

| Область | Файлы |
|---------|--------|
| Страница | `ProfilePageClient.tsx`, опционально вынести блоки в `webapp/src/components/profile/*` |
| История | `PracticeHistoryList.tsx` — переиспользовать или split: preview vs full list |
| Данные | `webapp/src/lib/profile/` (новый) — `deriveProfileStats(practices)`, `pickRecommendations(...)` |
| API (волна 2) | опционально `GET /api/users/me/summary` если не хотим двойной fetch |
| i18n | `messages.ts` + ключи `profile.dashboard.*` |
| Навигация | `SiteHeader` — уточнить подписи Profile/History |
| Тесты | visual/smoke — снимок `/profile` logged-in (если есть фикстура) |

## Паттерны проекта

- Не shadcn; кнопки `btn-gold`, `btn-ghost`.
- Доступ к раскладам: `requestPracticeAccess`, `requestDirectReading`, `requestLandingReading`, tier из `access-tier.ts`.
- Подписка: `hasPremiumSubscription`, modal `subscriptionUpsell`.

## Зависимости между блоками

```mermaid
flowchart LR
  ME["GET /api/users/me"] --> Store[useUserStore]
  PR["GET /api/practices"] --> Stats[deriveProfileStats]
  Store --> ProfileUI[ProfilePageClient]
  Stats --> ProfileUI
  Stats --> Reco[pickRecommendations]
  Reco --> ProfileUI
  Store --> Reco
```

## Редактирование профиля

Сейчас **нет** `PATCH /api/users/me` для `birthDate` / `username`. Любой блок «укажи дату рождения» в волне 1 — только CTA в существующие практики или отложить до API.

## Согласование с `/history`

Варианты:

1. **Profile = hub, History = полный архив** — на профиле `PracticeHistoryPreview` (5 записей) + link «Вся история».
2. **Редирект** `/history` → `/profile#history` (одна страница).
3. **Оставить два URL**, но разный контент (profile без полного списка).

Рекомендация: **(1)** — меньше ломает закладки и SEO (`/history` уже в nav).