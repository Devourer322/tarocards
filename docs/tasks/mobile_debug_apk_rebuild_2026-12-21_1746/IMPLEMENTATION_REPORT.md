# IMPLEMENTATION_REPORT

## Действия

1. `npm run mobile:apk` — инкрементальная сборка (UP-TO-DATE).
2. `gradlew.bat clean assembleDebug` в `mobile/android` + `copy-debug-apk.mjs` — полная пересборка.

## Результат

| Параметр | Значение |
|----------|----------|
| Gradle | `BUILD SUCCESSFUL` (~5m 50s, 183 task executed) |
| Копия для раздачи | `d:\arcana\mobile\dist\arcana-mobile-debug.apk` (~144 MiB) |
| Gradle output | `mobile\android\app\build\outputs\apk\debug\app-debug.apk` |

## Установка (опционально)

```cmd
cd /d d:\arcana
npm run mobile:install-debug
```

Требуется подключённое устройство/эмулятор с `adb`.

## Заметки

- Предупреждения AGP/Kotlin deprecation — не блокируют debug APK.
- На реальном устройстве в `mobile/.env` — IP хоста с webapp, не только `10.0.2.2`.