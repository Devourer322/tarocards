# INTAKE: Сборка mobile/ под iOS после клонирования с GitHub

**Task ID:** `cycle_-react-native-mobile_872366`  
**Date:** 2026-12-25  
**Phase:** INTAKE

---

## Task Description

Пользователь скачал монорепозиторий **arcana** (`tarocards/`) с GitHub. Мобильный клиент в `mobile/` ранее собирался и запускался на **Android**. Нужно поднять тот же React Native CLI проект на **iOS** (симулятор или устройство на macOS).

Первый ожидаемый шаг — **установка npm-зависимостей** (в репозитории нет `node_modules/`, нет `mobile/ios/Podfile.lock` и `mobile/ios/Pods/` — это норма после clone).

---

## Context

- Навигация: [INDEX.md](../../../INDEX.md) — раздел **Mobile (React Native CLI)**.
- Клиент: `mobile/` — RN **0.89.1**, bundle/package **`com.arkana.app`**, Xcode target **`ArcanaMobile`** (имя шаблона RN).
- iOS-таргет уже в репо: `mobile/ios/` (Podfile, `ArcanaMobile.xcodeproj`), скрипт `npm run ios` в `mobile/package.json`.
- В корневом `package.json` есть `mobile:start`, `mobile:android`, но **нет `mobile:ios`**.
- Документация `mobile/README.md` описывает только Android (env `10.0.2.2`, APK, adb).
- Для API нужен запущенный `webapp` (`npm run dev`, порт 3000) и `mobile/.env` (см. `.env.example`).
- New Architecture включена: `RCTNewArchEnabled` в `Info.plist`.
- Нативные модули: Google Sign-In, Keychain, IAP, Screens, Safe Area — потребуют успешного `pod install`.

Ограничение сессии: **команды в терминале без явного разрешения пользователя не запускаются**.

---

## Success Criteria

- [ ] Установлены зависимости: корень репо + `mobile/` (`node_modules`).
- [ ] Выполнен `pod install` в `mobile/ios`, проект открывается/собирается в Xcode или через CLI.
- [ ] Приложение запускается на iOS Simulator с Metro (`mobile:start` + `run-ios`).
- [ ] Гостевой вход и health-check к API работают при корректном `API_BASE_URL` и запущенном webapp.
- [ ] Шаги iOS задокументированы (README задачи + при необходимости `mobile/README.md` и корневой скрипт `mobile:ios`).
- [ ] INDEX.md обновлён ссылкой на задачу (на фазе implementation).

---

## Constraints

- macOS + **Xcode** (актуальный для RN 0.89), **CocoaPods**, Node **≥ 22.11** (`mobile/package.json` engines).
- Apple Silicon / Intel — стандартная цепочка RN; первая сборка может занять заметное время.
- HTTP к локальному dev-серверу: в `Info.plist` включён `NSAllowsLocalNetworking`, не arbitrary loads — для прода нужен HTTPS.
- Google Sign-In на iOS может потребовать **URL schemes / iOS OAuth client** (отдельная подзадача; гостевой режим не блокируется).
- IAP на симуляторе ограничен — не критерий первого запуска.

---

## Open Questions

1. Целевое устройство: только **Simulator** или также физический iPhone?
2. `API_BASE_URL` для dev: localhost vs IP LAN (для реального устройства).
3. Есть ли уже установленные Xcode, CocoaPods, Node 22 на машине пользователя?
4. Нужен ли сразу **debug с бандлом без Metro** (аналог правок Android) или достаточно классической связки Metro + run-ios?

---

## Definition of Done (Intake)

- [x] Задача сформулирована
- [x] Контекст описан
- [x] Критерии успеха определены
- [x] Открытые вопросы зафиксированы

---

**Status:** INTAKE COMPLETE — переход к DISCOVERY