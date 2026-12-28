# DISCOVERY

## Текущий pipeline

- Debug: `npm run mobile:apk` → `assembleDebug` → `mobile/dist/arcana-mobile-debug.apk`
- Release ранее собирался вручную (`assembleRelease`); скрипта в `package.json` не было
- API URL зашивается на этапе Metro/babel из `mobile/.env` (`inline-dotenv`)

## Prod backend

- Домен: `https://arkanataro.duckdns.org` (VPS arkanaru, см. INDEX.md Infra)
- `mobile/.env` уже содержит prod URL и `GOOGLE_WEB_CLIENT_ID`

## Риски

| Риск | Уровень | Митигация |
|------|---------|-----------|
| Старый `.env` с localhost | 🟡 | Проверить перед `assembleRelease` |
| Release без JS bundle | 🟢 | `release` не в `debuggableVariants` — бандл в APK |
| Подпись debug keystore на release | 🟡 | Документировать; для Play — upload key отдельно |