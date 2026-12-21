# DISCOVERY_REPORT

## Цель

Подготовить репозиторий к публикации на GitHub и дать способ посмотреть UI без своего сервера.

## Контекст проекта

- Каноническое приложение: `webapp/` (Next.js 16, API, Prisma, NextAuth).
- Публичные SSG-маршруты: `/`, `/numerology`, `/runes`, `/astrology`, `/horoscope` ([`sitemap.ts`](../../../webapp/src/app/sitemap.ts)).
- API: 7 route handlers в `webapp/src/app/api/` — несовместимы с чистой статикой.

## Ограничение GitHub Pages

Pages — только статические файлы. Полный `next start` + PostgreSQL на Pages недоступен.

## Вывод

Для «посмотреть сайт» нужен **static export** с явным документированием отключённого бэкенда. Альтернатива для prod — Vercel/VPS (вне scope этой задачи).

## Что не коммитить

- `.env.local`, секреты OAuth/OpenAI
- `node_modules`, `.next`, `out`
- `.m7/`, `m7-cycles/`, `memory-bank/`, `docs/debug/`
- Локальные zip-дампы в `docs/tasks/*.zip`