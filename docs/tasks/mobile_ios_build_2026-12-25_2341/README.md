# iOS-сборка mobile/ (после clone)

**Создано:** 2026-12-25 23:41  
**M7 cycle ID:** `cycle_-react-native-mobile_872366`  
**Статус:** зависимости установлены (npm + `pod install`); правка `Podfile` для Google pods; сборка на устройство — следующий шаг

## Цель

Запустить React Native клиент `mobile/` на iOS с тем же бэкендом `webapp/`, что и для Android.

## Артефакты

| Файл | Назначение |
|------|------------|
| [INTAKE.md](./INTAKE.md) | Формулировка, критерии, вопросы |
| [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md) | Состояние репо и порядок установки |
| [BUNDLE_ID.md](./BUNDLE_ID.md) | Arkana / `com.arkana.app` vs имена Xcode |

## Быстрый чеклист (команды — после вашего «да»)

```bash
# из корня tarocards/
npm install
npm --prefix mobile install
npm run mobile:sync-assets

cp mobile/.env.example mobile/.env
# Simulator: API_BASE_URL=http://localhost:3000

cd mobile/ios && bundle exec pod install   # или: pod install, если pod из gem/brew
cd ../..

# терминал 1 — webapp
npm run dev

# терминал 2 — Metro
npm run mobile:start

# терминал 3 — iOS
npm --prefix mobile run ios
```

## Связанные документы

- [mobile/README.md](../../../mobile/README.md) — Android-centric, будет дополнен на implementation
- [react_native_mobile_app_2026-12-21_1500](../react_native_mobile_app_2026-12-21_1500/README.md) — общий план mobile