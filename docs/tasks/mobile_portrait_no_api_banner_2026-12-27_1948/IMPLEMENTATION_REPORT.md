# IMPLEMENTATION_REPORT

| Изменение | Файл |
|-----------|------|
| `android:screenOrientation="portrait"` | `mobile/android/app/src/main/AndroidManifest.xml` |
| Удалён верхний HealthBanner с URL API | `mobile/App.tsx` |
| Убрана строка `API:` на экране ошибки сессии | `mobile/src/navigation/RootNavigator.tsx` |
| iPad — только портрет | `mobile/ios/ArcanaMobile/Info.plist` |

Пересборка APK: `npm run mobile:apk:release`.