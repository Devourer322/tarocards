# Architecture Context

## Где живут карты

```
webapp/public/tarot/<CardName>.jpg   ← расклады (78 + CardBacks)
webapp/public/assets/tarot/major/    ← декор лендинга
webapp/src/lib/tarot/cards.ts        ← пути major
webapp/src/lib/tarot/minor-arcana.ts ← пути minor
webapp/src/components/tarot/TarotCardVisual.tsx ← UI frame (gold border overlay)
```

## Зависимости UI

- Рамка в UI (`border-gold/35`) **дублирует** рамку на арте — при новой колоде решить: рамка только на JPG или только CSS.
- `object-cover` обрезает края — важные символы не у самого периметра.

## Документация стиля

- Задача new_style: `docs/tasks/new_style/`
- Эта задача: `docs/tasks/tarot_regen_serious_style_2026-12-21_2115/`