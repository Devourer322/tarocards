# Mobile + API: бейджи премиум / лимиты free

**Создано:** 2026-12-22 15:46  
**M7 cycle ID:** `cycle_mobile-premium-access_`

## Цель

- Большинство практик — **только премиум**, бейдж «Доступно с премиумом».
- Free: явные подписи **раз в день** / **раз в неделю** / **Бесплатно**.
- При **Plus/Pro** — бейджи скрыты, ограничения не показываются.
- Серверная проверка в `context` + `generate`.

## Каталог (FREE)

| Режим | Практики |
|-------|----------|
| `free_unlimited` | tarot-three, tarot-yes-no |
| `free_daily` | num-daily, rune-daily, astro-today, astro-moon |
| `free_weekly` | astro-week |
| `premium_only` | остальные 12 |

## Артефакты

- [SOLUTION_PLAN.md](./SOLUTION_PLAN.md)
- [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md)

## Код

- `webapp/src/lib/readings/reading-access-catalog.ts`
- `GET /api/readings/access`
- `mobile` — `PracticeAccessBadge`, `useReadingAccess`