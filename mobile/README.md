# Arcana Mobile (React Native CLI)

Клиент Android/iOS для [webapp](../webapp/). API и авторизация — те же Route Handlers, для native — JWT (`/api/mobile/auth/*`). При первом запуске создаётся **гостевая** сессия (`POST /api/mobile/auth/guest`); вход через Google — в **Профиле** (привязка переносит гостевую историю).

**Практики:** все **19** id из `webapp/src/lib/practices/implemented-readings.ts` — каталог `src/practices/practice-catalog.ts`. Расклад собирается на сервере (`POST /api/readings/context`), затем `generate` + сохранение в историю.

## Требования

- Node ≥ 22 (см. `engines` в package.json)
- JDK 17, Android Studio (эмулятор или устройство)
- Запущенный **webapp**: из корня репо `npm run dev` (порт 3000)
- PostgreSQL для OAuth/практик (`npm run db:up`, `npm run db:push`)

## Env

1. Скопируйте `mobile/.env.example` → `mobile/.env`
2. `API_BASE_URL=http://10.0.2.2:3000` — эмулятор Android → localhost хоста
3. `GOOGLE_WEB_CLIENT_ID` — тот же **Web client ID**, что `AUTH_GOOGLE_ID` в `webapp/.env.local`
4. В [Google Cloud Console](https://console.cloud.google.com/) добавьте Android OAuth client с package name **`com.arcana.app`** и SHA-1 debug-ключа

## Запуск

```bash
# корень репо
npm run mobile:start
# другой терминал
npm run mobile:android
```

## Debug APK (телефон по USB)

```bash
# Сборка (~15 мин первая) + копия в mobile/dist/
npm run mobile:apk

# Телефон: «Отладка по USB», драйвер OK, adb devices → device
npm run mobile:install-debug
```

Готовый файл: `mobile/dist/arcana-mobile-debug.apk` (или `android/app/build/outputs/apk/debug/app-debug.apk`).

**На реальном устройстве** в `mobile/.env` укажите IP ПК в локальной сети, не `10.0.2.2`:

```env
API_BASE_URL=http://192.168.x.x:3000
```

ПК и телефон в одной Wi‑Fi; на ПК запущен `npm run dev`; файрвол должен пропускать порт 3000.

## Troubleshooting

- **Cleartext / HTTP**: включён только в `debug` (`usesCleartextTraffic`).
- **401 на практиках**: проверьте `MOBILE_AUTH_ENABLED` (не `false`) и совпадение Google client id.
- **Health «недоступен»**: webapp не запущен или неверный `API_BASE_URL`.

Документация задачи M7: [docs/tasks/react_native_mobile_app_2026-12-21_1500/README.md](../docs/tasks/react_native_mobile_app_2026-12-21_1500/README.md)