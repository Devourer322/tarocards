# DISCOVERY — P1012 DATABASE_URL при `npm run db:push`

## Симптом

```
error: Environment variable not found: DATABASE_URL.
  -->  prisma/schema.prisma:15
```

При этом `webapp/.env.local` содержит `DATABASE_URL=postgresql://arcana:arcana@...`.

## Причина

- Next.js загружает **`webapp/.env.local`**.
- Prisma CLI ищет **`.env`** рядом с каталогом schema (`prisma/`) или корень репозитория — **не** `.env.local` в webapp.

## Решение

Обёртка `webapp/scripts/prisma-env.mjs` подгружает `webapp/.env.local` перед вызовом `prisma`. Скрипты `db:push`, `db:generate`, `build`, `postinstall` переведены на неё.