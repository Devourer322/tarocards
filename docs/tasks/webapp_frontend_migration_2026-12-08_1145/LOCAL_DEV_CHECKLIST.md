# Локальный dev webapp — чеклист

**Date:** 2026-12-08

## Перед `npm run dev`

1. Рабочая директория: `d:\arcana\webapp`
2. `webapp/.env.local` — заполненный файл (не пустой template): `AUTH_SECRET`, Google OAuth, `DATABASE_URL`, `OPENAI_API_KEY`
3. `AUTH_URL` и `NEXT_PUBLIC_SITE_URL` = URL из вывода Next (обычно `http://localhost:3000`)
4. Нет переменной `BACKEND_URL`

## Если был proxy на :3001

```cmd
cd /d d:\arcana\webapp
npm run clean
npm run dev
```

Проверка: в Network запрос `GET /api/auth/session` идёт на **тот же хост**, что и страница, без `ECONNREFUSED`.

## Smoke после релиза

```cmd
npm run build
npm run test:smoke
```

Команды — **отдельными строками** (не склеивать с путём).