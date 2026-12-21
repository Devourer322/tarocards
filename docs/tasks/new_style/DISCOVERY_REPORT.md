# DISCOVERY — пакет регенерации ассетов

## Запрос

Папка с описанием того, что нужно сгенерировать заново, и с **текущими** изображениями продукта.

## Решение

`docs/tasks/asset_regeneration_pack_2026-12-21_1226/`:

- Документация: `README.md`, `GENERATION_BRIEF.md`, `MANIFEST.md`, `PROCEDURAL_ASSETS.md`
- Эталоны: `current/assets/` (57 файлов), `current/tarot-deck/` (79 файлов) — копия `webapp/public` на дату задачи

## Источники в коде

- `webapp/src/lib/assets.ts` — mystic, brand, tarot marketing
- `webapp/src/lib/tarot/types.ts` — `TAROT_CARD_BACK` = `/tarot/CardBacks.jpg`
- `webapp/src/lib/tarot/cards.ts` + `minor-arcana.ts` — пути JPG колоды
- `numerology-data.ts`, `astrology-data.ts`, `chinese-zodiac` — id → imageSrc

## Вне скоупа копирования

Аватары пользователей, шрифты, SVG рун, дефолтные иконки Next.js в `public/`.

*2026-12-21*