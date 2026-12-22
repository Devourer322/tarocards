# IMPACT_ANALYSIS

| Область | Эффект |
|---------|--------|
| `RootNavigator.tsx` | Новые tab screens, единый header |
| `HomeScreen.tsx` | Замена или split на landing + catalog |
| i18n | Новые строки hero/readings (RU v1) |
| Bundle | Локальные изображения таро (+~200–500 KB) |
| Тесты | Обновить `App.test.tsx` smoke на 3 tabs |

Регрессия: deep links / bookmarks на tab `Home` — поведение списка переедет на `Practices`.