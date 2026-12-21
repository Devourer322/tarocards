# Задача: SSG для SEO + CSR для личных страниц

**Создано:** 2026-11-27 10:56 (UTC+3)

## Запрос

Уйти от полного SSR: SSG для SEO, CSR где обязателен клиентский UI.

## Решение

1. Главная: `force-static`, `HomeStaticShell` в prerender, интерактив через `HomeClientIsland` (`ssr: false`).
2. Личные маршруты: server `page.tsx` (metadata, `noindex`) + клиентский остров `ssr: false`.
3. `robots.ts`, `sitemap.ts`, `lib/seo/site.ts`, JSON-LD на главной.

## Проверка

- `npm run build` — маршрут `/` должен быть static.
- View Source на `/` — h1 и секции практик в HTML.
- Личные страницы — без server-rendered контента практик.