# Логотип v2 — «Врата арканы»

## Концепция
Замена полумесяца/звезды в круге: **открытая карта-арка** (портал) и звезда-ключ над проёмом. Золотая линия, фиолетовое свечение, фон `#0a0118` на плитках.

## Действия
1. Новый исходник → `webapp/public/assets/brand/icon-source.jpg`
2. `npm run brand:sync-icons` — logo, favicon, Android/iOS, эталон `new_style`
3. Подпись **АРКАНА** по-прежнему на лаунчере и `logo.png` (см. `composeBrandTile`)

## Повтор
Править `icon-source.jpg` или положить новый файл → `npm run brand:sync-icons`. Mobile launcher — пересборка debug APK.

## Архив
`docs/tasks/brand_logo_v2_gateway_2026-12-22_1834/icon-source.jpg`