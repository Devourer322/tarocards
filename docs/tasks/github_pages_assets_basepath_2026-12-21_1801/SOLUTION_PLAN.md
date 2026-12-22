# SOLUTION_PLAN

## Цель

Все URL к `public/assets` и metadata-изображения должны учитывать `NEXT_PUBLIC_BASE_PATH` на статическом export.

## Шаги

1. **`webapp/src/lib/base-path.ts`** — `normalizeBasePath` + `withBasePath(path: string)` на основе `process.env.NEXT_PUBLIC_BASE_PATH` (тот же env, что в CI и `next.config.ts`).
2. **`webapp/src/lib/assets.ts`** — оборачивать пути через `withBasePath` (или собирать объект через фабрику).
3. **`webapp/src/app/layout.tsx`** — OG/preview image через `withBasePath`.
4. **Поиск** оставшихся литералов `"/assets/` в `webapp/src` — заменить или документировать исключения.
5. **Локальная проверка** (cmd):

```cmd
cd /d d:\arcana\webapp
set GITHUB_PAGES=true
set NEXT_PUBLIC_BASE_PATH=/tarocards
set NEXT_PUBLIC_SITE_URL=https://devourer322.github.io/tarocards
npm run build:pages
```

6. Проверить в `webapp/out/index.html` (или главной странице), что `src` содержит `/tarocards/assets/`.
7. Push → дождаться Actions → smoke на проде.

## Auth на Pages (не баг деплоя ассетов)

- Оставить как есть для preview **или**
- Отключить автоматический `getSession` на статике (`NEXT_PUBLIC_STATIC_PREVIEW=true` + условие в `SessionProvider` / auth config) — отдельная задача, если нужен «тихий» лендинг без ошибок в консоли.