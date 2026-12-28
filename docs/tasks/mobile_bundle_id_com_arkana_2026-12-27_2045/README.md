# Package / Bundle ID: `com.arkana`

**2026-12-27 20:45**

В Play Console приложение зарегистрировано как **`com.arkana`**. В репозитории было `com.arcana.app` — AAB не совпадал с консолью.

## Изменено

- `mobile/android/app/build.gradle` — `applicationId` + `namespace`
- Kotlin: `com.arkana.MainActivity` / `MainApplication`
- iOS: `PRODUCT_BUNDLE_IDENTIFIER = com.arkana`
- INDEX, env template, legal, Play docs

## После смены

1. **Google Cloud** — Android OAuth client с package **`com.arkana`** + SHA-1 release (и debug для dev).
2. **Prod `.env.local`:** `GOOGLE_PLAY_PACKAGE_NAME=com.arkana`
3. Пересборка: `npm run mobile:aab:release` → загрузить новый AAB в Closed testing.

Старый AAB с `com.arcana.app` в эту запись Play загружать нельзя.