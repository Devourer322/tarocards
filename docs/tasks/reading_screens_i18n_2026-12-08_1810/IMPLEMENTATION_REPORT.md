# Reading screens i18n — implementation report

## Scope
19 practice reading overlays + `BirthCityPickerModal` wired to `useReadingScreen(readingId)` or `readingsUi.common`.

## Pattern
- `const { common, screen } = useReadingScreen('<implemented-reading-id>');`
- UI copy from `messages.readingsUi` (`common`, `screens[readingId]`).

## i18n additions
- `tarot-three.verdict`, `tarot-yes-no.newSpread`, `tarot-relationship.newSpread` (ru + en).

## Left hardcoded (no screen keys)
- Tarot relationship: focus类型, position labels, «Тип связи», «Опиши ситуацию».
- Tarot yes/no: card slot labels, «Вердикт».
- Numerology destiny/soul/personality: explanatory paragraphs, spin labels, example placeholders.

## Notes
- Week/month forecast result caption uses `screen.resultLabel` instead of `reading.headline`.