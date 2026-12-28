# Идентификаторы приложения Arkana

**Дата:** 2026-12-26

## Канон

| Поле | Значение |
|------|----------|
| Бренд (EN) | **Arkana** |
| Бренд (RU, на иконке) | **Аркана** (`CFBundleDisplayName` в iOS) |
| iOS Bundle ID | **`com.arkana.app`** |
| Android `applicationId` | **`com.arkana.app`** |
| npm / RN project name | `ArcanaMobile` (шаблон `react-native init`, только для Metro/native module registry) |
| Xcode target / workspace | `ArcanaMobile` (переименование xcproj не обязательно для релиза) |
| Папка репозитория / npm root `name` | `arcana` (историческое имя монорепо) |

## Было

До 2026-12-26 в mobile стояло **`com.arcana.app`** (без «k») — см. решение rebrand 2026-12-23 «вне скоупа». По уточнению владельца продукта канонический id — **`com.arkana.app`**.

## После смены id

- В **Apple Developer** / **Google Cloud** создайте клиенты под **`com.arkana.app`** (старый `com.arcana.app` не подойдёт).
- На сервере: `APPLE_BUNDLE_ID`, `GOOGLE_PLAY_PACKAGE_NAME` в `webapp/.env` продакшена.
- Пересборка iOS/Android; на устройстве старая сборка с другим id — отдельное приложение.