# Production APK → удалённый API

**Создано:** 2026-12-27 19:32  
**Цель:** release APK с `API_BASE_URL=https://arkanataro.duckdns.org`

## Команда

```bat
cd /d d:\arcana
npm run mobile:apk:release
```

**Артефакт:** `mobile/dist/arcana-mobile-release.apk`

## Конфигурация

| Параметр | Источник |
|----------|----------|
| API | `mobile/.env` → `API_BASE_URL` (inline в бандл через `babel-plugin-inline-dotenv`) |
| Prod origin | `https://arkanataro.duckdns.org` |
| Cleartext HTTP | `release` → `usesCleartextTraffic: false` в `build.gradle` |
| Подпись | Сейчас `signingConfig` release = debug keystore (sideload / internal testing; для Play — отдельный upload keystore) |

Перед сборкой проверьте `mobile/.env`:

```
API_BASE_URL=https://arkanataro.duckdns.org
GOOGLE_WEB_CLIENT_ID=<тот же Web client ID, что AUTH_GOOGLE_ID в webapp>
```

## Проверка после установки

1. Открыть приложение — в dev-навигации (если видно) или по сетевому поведению: health к prod.
2. `curl -fsS https://arkanataro.duckdns.org/api/health`

## Связанные задачи

- [mobile_debug_prod_api_2026-12-25_1815](../mobile_debug_prod_api_2026-12-25_1815/README.md)
- [webapp_deploy_duckdns_2026-12-25_1249](../webapp_deploy_duckdns_2026-12-25_1249/README.md)