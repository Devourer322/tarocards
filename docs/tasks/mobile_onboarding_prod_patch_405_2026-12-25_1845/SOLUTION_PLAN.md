# Solution Plan

1. Обновить код на VPS до текущего `main`/`webapp` (в т.ч. `route.ts` PATCH, `lib/db/users` `updateUserProfile`, поля Prisma `onboardingCompletedAt`, `birthTimeApprox`).
2. На сервере: `bash /opt/arcana/scripts/deploy/arkanaru/release.sh` (или эквивалент: `db:push`, `build`, restart).
3. Проверка:
   - `curl -X PATCH` → 401 без токена (не 405).
   - Онбординг на телефоне: шаг 1 → шаг 2 (имя).
4. Опционально (UX): в mobile при `ApiError` 405 показывать явный текст «Сервер устарел, нужен деплей API».