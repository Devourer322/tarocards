# Задача: локальный dev-режим

**Создано:** 2026-11-27 10:45 (UTC+3)

## Проблема

```
npm run dev → "next" не является внутренней или внешней командой
```

Причина: отсутствовал каталог `node_modules` (зависимости не устанавливались).

## Действия

1. `npm install` — 402 пакета, postinstall `prisma generate` успешен.
2. `npm run dev` — фоновый запуск Next.js dev server.

## Как повторить

```bat
cd /d d:\arcana
npm install
npm run dev
```

По умолчанию: http://localhost:3000

## Заметки

- Для полной работы API/авторизации могут понадобиться `.env` (DATABASE_URL, AUTH_SECRET, OPENAI_API_KEY и т.д.) — см. `MASTER_REFERENCE.md` / README.