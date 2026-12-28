# Production AAB — 2026-12-27 21:26

## Проблема сборки

`validateSigningRelease`: искался `android/app/app/upload-keystore.jks` — `file(storeFile)` в модуле `:app` резолвил путь от `app/`, а в `keystore.properties` указано `app/upload-keystore.jks` от корня `android/`.

## Исправление

`build.gradle`: `storeFile rootProject.file(keystoreProperties['storeFile'])`.

## Команда

```bat
cd /d d:\arcana
npm run mobile:aab:release
```

## Артефакт

`mobile/dist/arcana-mobile-release.aab` — upload keystore, `applicationId com.arkana`.