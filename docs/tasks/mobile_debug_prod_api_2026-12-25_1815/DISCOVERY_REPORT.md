# Discovery: debug mobile на USB → prod API

**Дата:** 2026-12-25 18:15  
**Цель:** React Native debug на физическом Android по USB; HTTP(S) только на `https://arkanataro.duckdns.org`, локальный webapp не нужен.

## Факты

| Элемент | Значение |
|---------|----------|
| Клиент | `mobile/` (RN 0.89, `com.arcana.app`) |
| URL API | `mobile/src/config/env.ts` ← `process.env.API_BASE_URL` (babel `inline-dotenv`, `mobile/.env`) |
| Было в `.env` | `http://127.0.0.1:3000` (adb reverse + локальный dev) |
| Prod origin | `https://arkanataro.duckdns.org` — health `database: ok` (2026-12-25) |
| USB | `adb devices` → `IF5DWSQSEAMVLBGA device` |

## Debug-сборка

- `android/app/build.gradle`: `debuggableVariants = ["debugOptimized"]` — вариант **debug** упаковывает JS-бандл в APK (Metro на телефоне не обязателен).
- HTTPS не требует `usesCleartextTraffic` (в отличие от локального HTTP).

## Не в scope

- Смена Google OAuth redirect для prod (уже на сервере по задаче duckdns deploy).
- Локальный `npm run dev` на ПК.