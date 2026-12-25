# Implementation Report

## Сделано

1. `mobile/.env` → `API_BASE_URL=https://arkanataro.duckdns.org`
2. `npm install` в `mobile/` (подтянут `react-native-iap`)
3. `mobile/android/app/build.gradle` → `missingDimensionStrategy "store", "play"` (иначе Gradle не выбирает variant IAP)

## Запуск (повтор)

```bat
cd /d d:\arcana\mobile
npx react-native run-android --no-packager
```

Локальный `npm run dev` не нужен — API только на prod.

## Проверка

- `curl https://arkanataro.duckdns.org/api/health` → ok
- На телефоне: подсказка API в приложении / splash health

## Откат env

`API_BASE_URL=http://127.0.0.1:3000` + `adb reverse tcp:3000 tcp:3000` + локальный webapp.