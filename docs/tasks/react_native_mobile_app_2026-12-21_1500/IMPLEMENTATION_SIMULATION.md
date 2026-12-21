# IMPLEMENTATION_SIMULATION — пошаговый прогон

**Phase:** SIMULATION  
**Date:** 2026-12-21

---

## День 0 — Подготовка (без кода, только среда)

1. Разработчик подтверждает: Node, JDK 17, Android Studio установлены.
2. `docker compose up -d postgres` + `webapp/.env.local` по шаблону.
3. `npm run dev` → `http://localhost:3000/api/health` → `{ ok: true }` (или текущий формат).

**Стоп-условие:** health не отвечает — mobile не начинаем.

---

## День 1 — Track A (scaffold)

1. `init` RN в `mobile/`.
2. `npm install` в `mobile/`.
3. Задать `API_BASE_URL=http://10.0.2.2:3000` для Android.
4. Реализовать `getHealth()` → UI «Connected» / «Offline».
5. `npm run android` из `mobile/`.

**Ожидаемые проблемы:**

| Симптом | Действие |
|---------|----------|
| Cleartext blocked | `android:usesCleartextTraffic` debug only |
| Metro не видит монорепо | `watchFolders` в `metro.config.js` если понадобится |
| Gradle JDK | `org.gradle.java.home` в `gradle.properties` |

---

## День 2–3 — Track B (auth)

1. Миграция Prisma + модель refresh tokens.
2. `lib/auth/mobile-jwt.ts` — sign/verify.
3. `POST /api/mobile/auth/google` — интеграция с существующим `findOrCreate` по googleId.
4. Рефактор `getSessionUserFromRequest`.
5. Обновить 5 route handlers.
6. Тесты + ручной curl с Bearer.

**Симуляция curl:**

```http
POST /api/mobile/auth/google
{ "idToken": "<from device or test mock>" }

GET /api/users/me
Authorization: Bearer <access>
```

---

## День 4–5 — Track C (MVP UI)

1. Установка Google Sign-In, настройка `google-services.json` / Web client ID.
2. Login screen → tokens в keychain.
3. Tab navigator: Home, History, Profile.
4. Tarot daily: вызов API как на web (прочитать соответствующий client hook в webapp).
5. Smoke: пользователь создаёт практику → видит в History.

---

## Валидация готовности инкремента

| # | Check |
|---|-------|
| 1 | Web smoke `npm run test:smoke` — green |
| 2 | Новый `test:mobile-auth` — green |
| 3 | Android: login → profile → 1 practice |
| 4 | JWT expired → refresh → retry request |

---

## Rollback

- Track B за feature flag `MOBILE_AUTH_ENABLED=false` — routes 404.
- Удаление `mobile/` не ломает web.

---

**Status:** SIMULATION COMPLETE