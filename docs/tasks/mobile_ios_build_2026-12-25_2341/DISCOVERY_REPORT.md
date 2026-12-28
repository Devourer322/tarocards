# DISCOVERY: iOS-сборка mobile/

**Task ID:** `cycle_-react-native-mobile_872366`  
**Date:** 2026-12-25  
**Phase:** DISCOVERY

---

## Состояние после clone (проверено по файловой системе)

| Компонент | Статус |
|-----------|--------|
| `node_modules/` (корень и mobile) | **отсутствуют** — нужен `npm install` |
| `mobile/ios/Podfile` | есть, стандартный RN 0.89 |
| `mobile/ios/Pods/` | нет (в `.gitignore`) — нужен `pod install` |
| `Podfile.lock` | не в репо — создастся при `pod install` |
| Скрипт `mobile/ios` в корне | **нет** — только `mobile:android` |
| `mobile/.env` | нет (есть `.env.example`) |

## Зависимости npm

**Корень** (`package.json`): в основном webapp/prisma; `postinstall` → `prisma generate` (нужен для monorepo, БД для generate не обязательна).

**Mobile** (`mobile/package.json`):

- `react-native@0.89.1`, React 19.3
- `@react-native-google-signin/google-signin`
- `react-native-iap`, `react-native-keychain`
- navigation stack + bottom tabs
- env через `babel-plugin-inline-dotenv` → файл **`mobile/.env`** (не корневой)

Установка: отдельно `npm --prefix mobile install` (корневой install не ставит зависимости mobile автоматически).

## iOS-специфика env

| Платформа | `API_BASE_URL` для dev |
|-----------|------------------------|
| Android emulator | `http://10.0.2.2:3000` (как в README) |
| iOS Simulator | `http://localhost:3000` (рекомендация для первого запуска) |
| Физический iPhone | `http://<LAN-IP-ПК>:3000` |

`Info.plist`: `NSAllowsLocalNetworking` = true — локальный HTTP для dev допустим.

## Нативная сборка

1. `pod install` в `mobile/ios` требует уже установленный `mobile/node_modules` (скрипт `react_native_pods.rb` резолвится через Node).
2. Xcode project: `ios/ArcanaMobile.xcodeproj` — после pods обычно использовать **`ArcanaMobile.xcworkspace`**.
3. New Architecture: включена в plist — совпадает с шаблоном RN 0.89.

## Риски (не блокируют первый запуск в гостевом режиме)

- **Google Sign-In iOS**: в `Info.plist` нет `CFBundleURLTypes` / reversed client id — вход Google может не работать до настройки ([mobile_auth_apple_google_2026-12-23_1705](../mobile_auth_apple_google_2026-12-23_1705/README.md)).
- **react-native-iap**: на симуляторе ограниченная проверка StoreKit.
- Первая `pod install` / compile: долго, нужен полный Xcode CLI (`xcode-select`).

## Рекомендуемый порядок работ (solution preview)

1. Проверка toolchain: `node -v` (≥22.11), `xcodebuild -version`, `pod --version`.
2. `npm install` (корень) → `npm --prefix mobile install`.
3. `mobile/.env` + `npm run mobile:sync-assets`.
4. `cd mobile/ios && pod install`.
5. Запуск webapp + Metro + `npm --prefix mobile run ios`.
6. (Implementation) `mobile:ios` в корневом package.json, раздел iOS в `mobile/README.md`, при необходимости Google URL schemes.

---

## Уточнение от пользователя (2026-12-25)

- Запуск на **физическом iPhone** по USB.
- API — **удалённый сервер** (не локальный `npm run dev`), ориентир prod: `https://arkanataro.duckdns.org`.
- `pod install` первый раз упал на `AppCheckCore` / `GoogleUtilities` без module maps → в `Podfile` добавлены `modular_headers` для `GoogleUtilities` и `RecaptchaInterop`.

---

**Status:** DISCOVERY COMPLETE — готово к ARCHITECTURE / SOLUTION (минимальные изменения конфигурации)