# DISCOVERY_REPORT — локальная авторизация не работает

**Дата:** 2026-12-08  
**Симптомы:** dev login не даёт сессию; Google — «Server error / server configuration».

## Наблюдения (лог dev-сервера)

1. После настройки env: `/api/auth/session` → 200 (AUTH_SECRET подхвачен).
2. `POST /api/auth/callback/dev` → 200, затем Prisma: `Authentication failed against database server`.
3. `GET /api/users/me` → 401 (в JWT нет `userId`, пользователь не создан в БД).
4. Google callback падает в `findOrCreateGoogleUser` с той же ошибкой Prisma.

## Корневая причина

`DATABASE_URL` в `webapp/.env.local` оставлен шаблоном `postgresql://USER:PASSWORD@localhost:5432/arcana`. И dev login, и Google OAuth **пишут пользователя в PostgreSQL** — без БД вход формально «проходит» callback, но приложение считает пользователя неавторизованным.

## Дополнительные риски

- `AUTH_GOOGLE_ID`, похожий на вставку из `AUTH_SECRET`, не пройдёт Google OAuth (отдельно от БД).
- Секреты попали в историю чата — нужна ротация.

## Границы решения

- Инфраструктура: docker-compose Postgres + документация + диагностика `/api/health`.
- Код: явный `secret`, подсказки в логах, сообщение в модалке при ошибке БД.