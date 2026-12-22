# GitHub Pages (статический превью)

Каноническое приложение — SSR/API/PostgreSQL ([`webapp/README.md`](../webapp/README.md)). **GitHub Pages отдаёт только статику**, поэтому в CI используется `output: "export"`.

## Что работает на Pages

- Лендинг `/`
- Каталоги `/numerology`, `/runes`, `/astrology`, `/horoscope`
- Вёрстка, i18n, клиентские оверлеи практик (без ответа сервера)

## Что не работает на Pages

- `/api/*` (OAuth, AI, история, профиль)
- Любые функции, завязанные на БД и секреты

Для полного продакшена — Vercel, VPS + `npm run build` / `next start`, или аналог с Node и PostgreSQL.

## Первичная настройка репозитория

1. Создайте репозиторий на GitHub (без секретов в истории: только `docs/env.local.template`, не `.env.local`).
2. Откройте **Settings → Pages** (для [tarocards](https://github.com/Devourer322/tarocards/settings/pages)).
3. **Build and deployment → Source:** выберите **GitHub Actions** (не «Deploy from a branch»). Сохраните, если GitHub показывает кнопку Save.
4. Запушьте `master` или `main` — workflow [`.github/workflows/deploy-github-pages.yml`](../.github/workflows/deploy-github-pages.yml) соберёт `webapp/out` и опубликует.

### Deploy job: `Failed to create deployment (status: 404)`

| Симптом | Что сделать |
|---------|-------------|
| `HttpError: Not Found` в `deploy-pages@v4` | В **Settings → Pages** включить источник **GitHub Actions** (шаг 3 выше), затем **Re-run all jobs** или пустой push |
| Build зелёный, deploy красный | Код в порядке; GitHub API Pages для репо ещё не активирован |
| Приватный репозиторий | Pages для private — по правилам вашего плана GitHub; при ограничении сделайте repo **Public** или используйте Vercel |

URL project site: `https://<owner>.github.io/<repo>/` (для [tarocards](https://github.com/Devourer322/tarocards) — `https://devourer322.github.io/tarocards/`).

### 404 на `/assets/*` с корня `github.io` (без `/tarocards/`)

**Причина:** при Project Pages приложение живёт в подкаталоге репозитория. `basePath` в `next.config.ts` префиксует только маршруты Next и `_next/static`. Пути вида `src="/assets/..."` в JSX — это URL **от корня домена**, браузер запрашивает `https://<user>.github.io/assets/...`, а файлы лежат в `https://<user>.github.io/<repo>/assets/...`.

**Исправление:** все ссылки на `public/assets` проходят через `withBasePath()` ([`webapp/src/lib/base-path.ts`](../webapp/src/lib/base-path.ts), [`assets.ts`](../webapp/src/lib/assets.ts)). В CI уже задано `NEXT_PUBLIC_BASE_PATH=/<repo>` (см. workflow).

Задача M7: [`docs/tasks/github_pages_assets_basepath_2026-12-21_1801/`](./tasks/github_pages_assets_basepath_2026-12-21_1801/README.md).

## Локальная проверка статики

```cmd
cd /d d:\arcana\webapp
set GITHUB_PAGES=true
set NEXT_PUBLIC_BASE_PATH=/arcana
set NEXT_PUBLIC_SITE_URL=https://example.github.io/arcana
npm run build:pages
```

Статика в `webapp\out\`. Просмотр через любой static server с учётом `basePath`.

## Скрипты

| Команда | Назначение |
|---------|------------|
| `npm run build:pages` (корень или `webapp`) | Статический экспорт в `webapp/out` |
| `npm run build` | Обычная продакшен-сборка Next (с API) |

## CI: типичные ошибки

| Симптом | Причина |
|---------|---------|
| `dynamicParams` needs to be a **static boolean** | Не использовать `process.env` в segment config; `history/[id]` и `api` убираются скриптом `build-static-pages.mjs` |
| Type error в `__id_disabled_for_export/page.tsx` | Stash должен быть **вне** `src/app` (каталог `webapp/.export-stash/`), иначе Next всё равно собирает маршрут |
| `robots.txt` / `output: export` | В `robots.ts` и `sitemap.ts` нужен `export const dynamic = "force-static"` |
| Локально `EPERM` при `rename` | Windows/IDE держит `src/app/api` — скрипт падает на `cp`+`rm`; на Linux CI это не воспроизводится |

**Домен не нужен:** project site уже на `https://<user>.github.io/<repo>/` (у вас `https://devourer322.github.io/tarocards/`).
| Warning Node.js 20 deprecated | Предупреждение runner; в workflow используется Node **22**, на exit code 1 не влияет |