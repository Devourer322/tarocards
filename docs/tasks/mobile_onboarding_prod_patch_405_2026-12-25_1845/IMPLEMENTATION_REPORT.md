# Implementation Report — деплой PATCH /api/users/me

**Запуск:** 2026-12-25 ~19:08 MSK  
**Цель:** обновить `/opt/arcana` до `HEAD` (webapp + prisma + deploy scripts), `release.sh` с `PUBLIC_ORIGIN=https://arkanataro.duckdns.org`.

## Команды (канон)

См. `docs/tasks/webapp_deploy_duckdns_2026-12-25_1249/SOLUTION_PLAN.md`.

## Выполнено (2026-12-25)

1. `git archive` → `/tmp/arcana-deploy.tar` → распаковка в `/opt/arcana`
2. `release.sh`: `npm ci`, `db:push`, **`next build` упал** — `UserProvider.tsx` без `birthTimeApprox` / `onboardingCompletedAt`
3. Исправление `webapp/src/components/auth/UserProvider.tsx` (null для полей из session), `scp` на VPS
4. `NODE_ENV=production npm run build` ✅, `systemctl restart arcana-web`
5. `release.sh`: на сервере конвертирован CRLF → LF (`perl -pi`)

`.env.local` на сервере **не перезаписывали** (локальный scp заблокирован политикой).

## Проверка после релиза

- `PATCH /api/users/me` без токена → **401** (не 405)
- `GET /api/health` → database ok
- Онбординг mobile: шаг даты → имя