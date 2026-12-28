# Лог установки (2026-12-25)

## Выполнено

| Шаг | Результат |
|-----|-----------|
| `npm install` (корень `tarocards/`) | OK, Node v22.23.5, Prisma generate |
| `npm --prefix mobile install` | OK, 888 packages |
| `pod install` (`mobile/ios`) | Первая попытка: ошибка Swift/static libs → правка Podfile; вторая: **OK**, 100 pods |

## Изменение в репозитории

`mobile/ios/Podfile` — явные `pod 'GoogleUtilities'` / `RecaptchaInterop` с `:modular_headers => true`.

## Env для вашего сценария

Физический iPhone + удалённый API:

```bash
cp mobile/.env.example mobile/.env
# API_BASE_URL=https://arkanataro.duckdns.org
# GOOGLE_WEB_CLIENT_ID=<Web client ID из Google Console / как AUTH_GOOGLE_ID>
```

После создания или смены `.env` нужна **пересборка** приложения (inline-dotenv на этапе Metro/bundle).

## Запуск на iPhone (debug)

1. На iPhone: **Настройки → Конфиденциальность → Режим разработчика** (если ещё не включён), доверие компьютеру по USB.
2. В Xcode открыть **`mobile/ios/ArcanaMobile.xcworkspace`**, выбрать свой **Team** для Signing (Apple ID / Developer).
3. Терминал — Metro: `npm run mobile:start`
4. Терминал — сборка на устройство: `npm --prefix mobile run ios -- --device "Имя вашего iPhone"`
5. Для **debug** JS идёт с Metro на Mac: iPhone и Mac в одной сети; при ошибке «Could not connect to development server» проверьте Wi‑Fi и что Metro слушает 8081 (иногда помогает встряхнуть меню dev → Configure Bundler → IP Mac).

Локальный `npm run dev` для webapp **не обязателен**, если API на проде доступен (`GET https://arkanataro.duckdns.org/api/health`).

## Синхронизация и env (2026-12-26)

- `npm run mobile:sync-assets` — OK (79 файлов таро).
- `mobile/.env`: `API_BASE_URL=https://arkanataro.duckdns.org`
- Прод health: `GET https://arkanataro.duckdns.org/api/health` → `database: ok`
- Корень: скрипт `npm run mobile:ios`; обновлены `mobile/README.md`, `INDEX.md`.

## Проверка устройства (Xcode CLI, 2026-12-26)

| Источник | Результат |
|----------|-----------|
| `xcrun devicectl list devices` | **iPhone ของ Vanessa**, UDID `00008150-0018341034C0C01C`, **available (paired)**, модель **iPhone 17**, USB |
| `xcrun xcdevice list` | тот же UDID, `"interface": "usb"`, `"available": true` |
| `xcrun xctrace list devices` | тот же телефон в секции **Devices Offline** (часто при заблокированном экране или до включения режима разработчика) |

Имя для `run-ios`: `iPhone ของ Vanessa` или `--udid 00008150-0018341034C0C01C`.

Если в Xcode (Window → Devices and Simulators) устройство серое: разблокировать iPhone, подтвердить «Доверять этому компьютеру», **Настройки → Конфиденциальность и безопасность → Режим разработчика** (перезагрузка).

## RNGoogleSignin при старте (исправлено 2026-12-26)

Симптом: краш/ошибка `iosClientId was not provided` при открытии приложения.

Причина: `GoogleSignin.configure()` на mount без `GOOGLE_IOS_CLIENT_ID` и без `GoogleService-Info.plist`.

Исправление: ленивый `configureGoogleSignIn()` — только перед входом Google; гостевой boot без OAuth env. Файлы: `mobile/src/auth/configureGoogleSignIn.ts`, `AuthContext.tsx`.

Для Google-входа на iPhone заполните в `mobile/.env` `GOOGLE_WEB_CLIENT_ID` + `GOOGLE_IOS_CLIENT_ID`, перезапустите Metro, пересоберите в Xcode.

## Не сделано

- URL scheme в `Info.plist` для Google OAuth redirect (нужно при включении Google-входа на iOS).

## После git pull / merge (2026-12-28)

| Шаг | Результат |
|-----|-----------|
| `npm install` (корень) | OK, Prisma generate |
| `npm --prefix mobile install` | OK (+16 пакетов, `react-native-iap` 14.x) |
| `npm run mobile:sync-assets` | OK, 79 файлов таро |
| `pod install` (`mobile/ios`) | OK, **102** pods; **NitroIap 14.7.3** (старый RNIap снят) |
| Прод API | `GET https://arkanataro.duckdns.org/api/health` → `database: ok` |
| `mobile/.env` | `API_BASE_URL=https://arkanataro.duckdns.org` (без изменений) |
| Bundle id | **`com.arkana`** (как INDEX и Play; см. merge `bb77a88`) |
| `xcodebuild` Simulator Debug | **BUILD SUCCEEDED** |

Коммиты `master` впереди origin: WIP + merge (+ при необходимости коммит `Podfile.lock` после pod install).

Запуск на физическом iPhone: Metro `npm run mobile:start`, затем `npm run mobile:ios -- --device "…"` или UDID из `xcrun devicectl list devices`.