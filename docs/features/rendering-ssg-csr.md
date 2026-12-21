# Стратегия рендеринга: SSG + CSR

## Цель

Снизить полный SSR контента страниц: отдавать поисковикам статический HTML лендинга и не рендерить личный UI на сервере.

## Режимы

| Маршрут | Build | Контент | SEO |
|---------|-------|---------|-----|
| `/` | `force-static` | `HomeStaticShell` в HTML + `dynamic({ ssr: false })` | metadata, JSON-LD, sitemap |
| `/profile`, `/history`, `/my-readings`, `/history/[id]` | `force-static` оболочка | `ssr: false` | `noindex` |
| API | dynamic | — | disallow в robots |

## Файлы

- `src/components/rendering/entries/*PageCsr.tsx` — client-only `dynamic({ ssr: false })` (Next 16)
- `src/components/sections/marketing/HomeStaticShell.tsx` — семантический HTML для SSG
- `src/lib/seo/site.ts` — metadata, Open Graph
- `src/app/robots.ts`, `src/app/sitemap.ts`
- `src/lib/rendering/strategy.ts` — справочник маршрутов

## Переменные

`NEXT_PUBLIC_SITE_URL` — canonical, sitemap, Open Graph (prod).

## Ограничения

`AppShell` в `layout.tsx` остаётся клиентским и участвует в SSR layout-а Next.js; это ожидаемо для shell (header, auth).