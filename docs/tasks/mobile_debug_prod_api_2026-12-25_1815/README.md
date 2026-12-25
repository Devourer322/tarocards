# Mobile debug + prod API

**Задача:** debug APK на телефоне по USB, backend — `https://arkanataro.duckdns.org` (без локального webapp).

## Быстрый старт

1. `mobile/.env`:
   ```env
   API_BASE_URL=https://arkanataro.duckdns.org
   ```
2. USB + отладка, `adb devices` → `device`
3. Сборка и установка:
   ```bat
   cd /d d:\arcana\mobile
   npx react-native run-android --no-packager
   ```

Вариант **debug** упаковывает JS в APK (`debuggableVariants` в `build.gradle`), Metro на телефоне не обязателен.

## Сборочные фиксы (2026-12-25)

- `missingDimensionStrategy "store", "play"` — `react-native-iap`
- Патч `patches/react-native-iap+12.16.4.patch` — `currentActivity` → `reactApplicationContext.currentActivity` (RN 0.89)
- `postinstall`: `patch-package`

## Откат на локальный API

```env
API_BASE_URL=http://127.0.0.1:3000
```

`adb reverse tcp:3000 tcp:3000` + `npm run dev` в корне.