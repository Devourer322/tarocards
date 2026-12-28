# Arcana Mobile (React Native CLI)

Клиент Android/iOS для [webapp](../webapp/). API и авторизация — те же Route Handlers, для native — JWT (`/api/mobile/auth/*`). При первом запуске создаётся **гостевая** сессия (`POST /api/mobile/auth/guest`); вход через Google — в **Профиле** (привязка переносит гостевую историю).

**Практики:** все **19** id из `webapp/src/lib/practices/implemented-readings.ts` — каталог `src/practices/practice-catalog.ts`. Расклад собирается на сервере (`POST /api/readings/context`), затем `generate` + сохранение в историю. **Картинки таро** — локально в `assets/readings/tarot/` (копия `webapp/public/tarot`).

После обновления колоды на web:

```bash
npm run mobile:sync-assets
```

## Требования

- Node ≥ 22 (см. `engines` в package.json)
- **Android:** JDK 17, Android Studio (эмулятор или устройство)
- **iOS (macOS):** Xcode, CocoaPods (`pod install` в `mobile/ios` после `npm --prefix mobile install`)
- **API:** либо запущенный **webapp** (`npm run dev`, порт 3000), либо удалённый origin (например прод `https://arkanataro.duckdns.org`)
- PostgreSQL на сервере API для OAuth/практик (локально: `npm run db:up`, `npm run db:push`)

## Env

1. Скопируйте `mobile/.env.example` → `mobile/.env`
2. `API_BASE_URL`:
   - Android emulator → `http://10.0.2.2:3000`
   - iOS Simulator → `http://localhost:3000`
   - физическое устройство / прод → `https://arkanataro.duckdns.org` (или IP LAN + `npm run dev`)
3. `GOOGLE_WEB_CLIENT_ID` — тот же **Web client ID**, что `AUTH_GOOGLE_ID` в `webapp/.env.local` (Android client id — на сервере в `AUTH_GOOGLE_ANDROID_CLIENT_ID`). **iOS дополнительно:** `GOOGLE_IOS_CLIENT_ID` — OAuth client типа **iOS** для **`com.arkana`** (иначе гостевой режим стартует, но вход Google недоступен). После смены `.env` перезапустите Metro и пересоберите нативное приложение.
4. В [Google Cloud Console](https://console.cloud.google.com/) добавьте Android OAuth client с package name **`com.arkana`** и SHA-1 debug/release-ключа; для iOS — iOS client и bundle **`com.arkana`** (см. [mobile_auth_apple_google](../docs/tasks/mobile_auth_apple_google_2026-12-23_1705/README.md))

## Запуск

```bash
# корень репо
npm run mobile:start
# другой терминал — Android
npm run mobile:android
```

### iOS (Simulator или iPhone по USB)

```bash
npm run mobile:sync-assets
cp mobile/.env.example mobile/.env   # если ещё нет

cd mobile/ios && pod install && cd ../..

npm run mobile:start
# другой терминал
npm run mobile:ios
# физическое устройство (имя из Xcode → Window → Devices):
npm run mobile:ios -- --device "Имя iPhone"
```

Первый раз на устройстве: откройте **`mobile/ios/ArcanaMobile.xcworkspace`**, укажите **Signing → Team** (Apple ID). Для **debug** JS загружается с Metro на Mac — Mac и iPhone в одной Wi‑Fi.

Документация задачи: [mobile_ios_build_2026-12-25_2341](../docs/tasks/mobile_ios_build_2026-12-25_2341/README.md)

## Production release APK / AAB (удалённый API)

В `mobile/.env`:

```env
API_BASE_URL=https://arkanataro.duckdns.org
GOOGLE_WEB_CLIENT_ID=...
```

```bat
cd /d d:\arcana
npm run mobile:sync-assets
npm run mobile:apk:release
npm run mobile:aab:release
```

- **Google Play (closed/production):** `mobile/dist/arcana-mobile-release.aab` — `mobile:aab:release` после настройки **`mobile/android/keystore.properties`** (см. `docs/tasks/google_play_release_signing_2026-12-27_2055/README.md`)
- **Установка APK вручную:** `mobile/dist/arcana-mobile-release.apk` — `mobile:apk:release`

JS bundle внутри, Metro не нужен. Release не использует cleartext HTTP.

## Debug APK (локальный webapp, USB)

```bat
npm run mobile:sync-assets
npm run mobile:apk
npm run mobile:install-debug
```

Готовый файл: `mobile/dist/arcana-mobile-debug.apk` (или `android/app/build/outputs/apk/debug/app-debug.apk`).

**На реальном устройстве** в `mobile/.env` укажите IP ПК в локальной сети, не `10.0.2.2`:

```env
API_BASE_URL=http://192.168.x.x:3000
```

ПК и телефон в одной Wi‑Fi; на ПК запущен `npm run dev`; файрвол должен пропускать порт 3000.

## Troubleshooting

- **Unable to load script**: у **debug** по умолчанию JS не в APK, нужен **Metro** (`npm run mobile:start`) и `adb reverse tcp:8081 tcp:8081`, либо сборка с бандлом внутри (`assembleDebug` после правки `debuggableVariants` в `android/app/build.gradle` — сейчас бандл упаковывается в `app-debug.apk`). Без Metro и без бандла в APK приложение не стартует.
- **No apps connected** в Metro: запустите приложение через `npx react-native run-android --no-packager --port 8081` при уже работающем Metro.
- **Cleartext / HTTP**: включён только в `debug` (`usesCleartextTraffic`).
- **401 на практиках**: проверьте `MOBILE_AUTH_ENABLED` (не `false`) и совпадение Google client id.
- **Health «недоступен»**: webapp не запущен или неверный `API_BASE_URL`.
- **iOS: Could not connect to development server**: Metro не запущен, другая Wi‑Fi сеть, или укажите IP Mac в dev-меню приложения.
- **iOS: Signing / Team**: target **ArcanaMobile** в Xcode, bundle id **`com.arkana`** (имя таргета — шаблон RN, не путать с брендом Arkana).

Документация задачи M7: [react_native_mobile_app_2026-12-21_1500](../docs/tasks/react_native_mobile_app_2026-12-21_1500/README.md)