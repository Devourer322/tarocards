# Arkana — иконка «мраморная муза» и переименование бренда

**Дата:** 2026-12-23 11:00

## Цель

- Использовать `webapp/public/assets/brand/Иконка ARKANA_ мраморная муза в золоте.png` как источник launcher / favicon / logo.
- Латинское имя продукта на сайте (EN): **Arkana** (вместо Arcana). RU: **Аркана** (без изменений).

## Вне скоупа

- Папка репозитория `arcana`, термины таро *Major/Minor Arcana*. (Bundle id mobile с 2026-12-26: **`com.arkana.app`** — см. [BUNDLE_ID.md](../mobile_ios_build_2026-12-25_2341/BUNDLE_ID.md).)

## Команда

```bash
npm run brand:sync-icons
```

Источник (приоритет): `icon-source-raw.png` → `icon-source-raw.jpg` → файл музы в `assets/brand/`.