# Play Billing Library 8+

**2026-12-27 22:02**

## Ошибка Play

`Play Billing Library version 7.0.0` → требуется **≥ 8.0.0** для монетизации (подписки).

## Причина

`react-native-iap@12.16.4` по умолчанию: `RNIap_playBillingSdkVersion=7.0.0` в `node_modules/react-native-iap/android/gradle.properties`.

## Исправление

1. **`react-native-iap` 12 → 14.7.3** + **`react-native-nitro-modules`** (Billing 8 через OpenIAP; bump только `7→8` на v12 ломает компиляцию).
2. `mobile/src/lib/billing/iap.ts` — API v14: `fetchProducts`, `requestPurchase`, `offerToken` для Android.
3. `mobile/android/app/build.gradle` — `billing-ktx:8.0.0`.
4. Удалён patch `react-native-iap+12.16.4`.

## Релиз

- `versionCode` **2**, `versionName` **1.0.1**
- Пересборка: `npm run mobile:aab:release` → загрузить новый AAB в Play.

## Проверка зависимости

```bat
cd /d d:\arcana\mobile\android
gradlew.bat :app:dependencies --configuration releaseRuntimeClasspath | findstr billing
```

Ожидается `billing-ktx:8.0.0`.