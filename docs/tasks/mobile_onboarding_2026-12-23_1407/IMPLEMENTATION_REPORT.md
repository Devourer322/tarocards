# IMPLEMENTATION_REPORT

**Дата:** 2026-12-23

## Сделано в коде

| Компонент | Изменение |
|-----------|-----------|
| `prisma/schema.prisma` | `birthTimeApprox`, `onboardingCompletedAt` |
| `webapp/src/lib/db/users.ts` | `updateUserProfile`, расширен `PublicUser` |
| `webapp/src/app/api/users/me/route.ts` | `PATCH` |
| `webapp/src/lib/readings/build-reading-context.ts` | `tarot-daily` + `input.cardId` |
| `mobile/src/screens/OnboardingScreen.tsx` | 4 шага, без skip |
| `mobile/src/navigation/RootNavigator.tsx` | gate по `needsOnboarding` |
| `mobile/src/api/client.ts` | `updateProfile` |
| Домен mobile | `zodiac.ts`, `destiny-number.ts`, `pick-card-ids.ts` |

## Окружение (2026-12-23)

1. **БД:** `npm run db:push` — поля `birth_time_approx`, `onboarding_completed_at` в sync.
2. **Бэкенд:** `npm run dev` → `http://localhost:3000`, `/api/health` → `database: ok`.
3. **Телефон USB** (`IF5DWSQSEAMVLBGA`): `adb reverse tcp:3000 tcp:3000`, `mobile/.env` → `API_BASE_URL=http://127.0.0.1:3000`.
4. **APK:** debug `mobile/dist/arcana-mobile-debug.apk` (~150 MiB) + **release** `mobile/dist/arcana-mobile-release.apk`; на устройстве установлен **release**.
5. **Тесты:** `build-reading-context` — 4/4 pass.

> **Release + локальный HTTP:** в `build.gradle` у `release` стоит `usesCleartextTraffic: false` — к `http://127.0.0.1:3000` release-сборка **не подключится**. Для проверки с `adb reverse` и dev-API используйте **debug APK** (`npm run mobile:install-debug`).

## Опциональный backfill для существующих пользователей

Чтобы не гонять онбординг тем, у кого уже есть дата рождения в web:

```sql
UPDATE users
SET onboarding_completed_at = COALESCE(onboarding_completed_at, created_at)
WHERE birth_date IS NOT NULL
  AND username NOT ILIKE 'гость%';
```

## Проверка

- [ ] Новый гость → 4 шага → MainTabs  
- [ ] Нет кнопки пропуска, back не выходит  
- [ ] `PATCH` сохраняет дату, имя, `completeOnboarding`  
- [ ] Карта дня в истории (`tarot-daily`)  
- [ ] `npm run test` в webapp для `build-reading-context.test.ts`  