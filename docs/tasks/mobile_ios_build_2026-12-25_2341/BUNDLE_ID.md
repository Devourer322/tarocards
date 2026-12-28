# Идентификаторы приложения Arkana

**Дата:** 2026-12-26

## Канон

| Поле | Значение |
|------|----------|
| Бренд (EN) | **Arkana** |
| Бренд (RU, на иконке) | **Аркана** (`CFBundleDisplayName` в iOS) |
| iOS Bundle ID | **`com.arkana`** (единый id с Play; см. [`mobile_bundle_id_com_arkana_2026-12-27_2045`](../mobile_bundle_id_com_arkana_2026-12-27_2045/README.md)) |
| Android `applicationId` | **`com.arkana`** |
| npm / RN project name | `ArcanaMobile` (шаблон `react-native init`, только для Metro/native module registry) |
| Xcode target / workspace | `ArcanaMobile` (переименование xcproj не обязательно для релиза) |
| Папка репозитория / npm root `name` | `arcana` (историческое имя монорепо) |

## Было

До 2026-12-26 в mobile было **`com.arcana.app`**. После rebrand и регистрации в Play Console канонический id — **`com.arkana`** (не `com.arkana.app`).

## После смены id

- В **Apple Developer** / **Google Cloud** создайте клиенты под **`com.arkana`** (старые `com.arcana.app` / `com.arkana.app` не подойдут).
- На сервере: `APPLE_BUNDLE_ID`, `GOOGLE_PLAY_PACKAGE_NAME` в `webapp/.env` продакшена.
- Пересборка iOS/Android; на устройстве старая сборка с другим id — отдельное приложение.