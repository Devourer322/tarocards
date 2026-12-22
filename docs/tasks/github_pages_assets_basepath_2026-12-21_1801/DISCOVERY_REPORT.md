# DISCOVERY_REPORT

## Симптом

В консоли на https://devourer322.github.io/tarocards/:

```
GET https://devourer322.github.io/assets/brand/logo.png 404
GET https://devourer322.github.io/assets/tarot/major/18-moon.webp 404
…
GET https://devourer322.github.io/api/auth/session 404
```

Ожидаемые URL для project site:

- `https://devourer322.github.io/tarocards/assets/...`

## Наблюдения

| Факт | Вывод |
|------|--------|
| Запросы без сегмента `/tarocards` | Браузер резолвит пути от **корня** `github.io`, а не от base URL репозитория |
| HTML/JS страницы открываются по `/tarocards/` | `basePath` в `next.config.ts` применяется к маршрутам и `_next/static` |
| Файлы есть в репо: `webapp/public/assets/**` | Проблема не в отсутствии файлов на деплое, а в **URL в разметке** |
| CI задаёт `NEXT_PUBLIC_BASE_PATH: /${{ github.event.repository.name }}` | Префикс известен на этапе сборки, но **не используется** в `assets.ts` |

## Корневая причина (изображения)

`webapp/src/lib/assets.ts` экспортирует пути вида `/assets/...`. Для GitHub Pages project site Next копирует `public/` под `out/tarocards/assets/`, но ссылки в компонентах остаются `/assets/...` → 404 на корне домена.

`basePath` / `assetPrefix` в Next **не** автоматически переписывают произвольные строки в `src` для файлов из `public/` (в отличие от `<Link href>`). При `images.unoptimized: true` (режим export) `next/image` часто отдаёт `src` как есть.

## Корневая причина (`/api/auth/session`)

Статический экспорт **не содержит** Route Handlers. Скрипт `build-static-pages.mjs` убирает `src/app/api` на время сборки. Запрос к `/api/auth/session` на Pages заведомо получает HTML 404 → Auth.js парсит как JSON и пишет `AuthError`. Это описано в `docs/github-pages.md` (раздел «Что не работает на Pages»).

## Исключено

- Неправильный Source в Settings → Pages (сайт уже отдаётся по `/tarocards/`).
- Отсутствие ассетов в git (57 файлов в `webapp/public/assets/`).