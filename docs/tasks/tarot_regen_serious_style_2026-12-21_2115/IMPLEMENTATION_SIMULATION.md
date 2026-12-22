# Implementation Simulation

## Сценарий: пользователь выбирает B (гравюра)

1. Собрать locked prompt: palette + border spec + «Dore engraving, no cartoon».
2. Сгенерировать Moon (животные + башни) — проверить, что волк/пёс не милые.
3. Сгенерировать Devil, Sun — крайние по тону.
4. Ручной review в браузере: `/readings/tarot-three` с подстановкой файлов в `public/tarot/` (временно).
5. Пакетная генерация 78 → optipng/jpegoptim или export webp для marketing.
6. Обновить `docs/tasks/new_style/current/tarot-deck/` + MANIFEST checklist.

## Откат

Сохранить текущий `webapp/public/tarot/` в `current/tarot-deck/` (уже есть копия в docs).