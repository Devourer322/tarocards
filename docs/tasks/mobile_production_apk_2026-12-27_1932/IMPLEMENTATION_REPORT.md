# IMPLEMENTATION_REPORT

**Дата:** 2026-12-27

## Результат

| Артефакт | Путь | Размер |
|----------|------|--------|
| Release APK | `mobile/dist/arcana-mobile-release.apk` | ~67 MiB |
| Gradle | `assembleRelease` — BUILD SUCCESSFUL (~10 min) |

## Конфигурация сборки

- `mobile/.env`: `API_BASE_URL=https://arkanataro.duckdns.org`
- Проверка API: `GET https://arkanataro.duckdns.org/api/health` → `database: ok`

## Изменения в репо

- `mobile/scripts/copy-release-apk.mjs`
- `mobile/package.json` — `android:assemble-release`, `android:apk-release`
- Корневой `package.json` — `mobile:apk:release`
- `mobile/README.md`, `INDEX.md`

## Подпись

Release сейчас подписан **debug keystore** (`build.gradle`). Для Google Play Internal/Production нужен отдельный upload keystore и SHA-1 в Google Cloud.

## Повторная сборка

```bat
cd /d d:\arcana
npm run mobile:apk:release
```