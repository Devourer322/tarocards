# Процедурные «ассеты» (не в `current/`)

Эти элементы участвуют в дизайне, но **не скопированы** как файлы — их меняют в коде или генерируют отдельно (SVG, Lottie, и т.д.).

## Руны — каталог (24 шт.)

| ID | Глиф | Источник |
|----|------|----------|
| fehu … othala | ᚠ … ᛟ | `webapp/src/lib/runes-data.ts` |

Визуал оборота: `StylizedStarPattern` + `buildStarPattern(\`rune-${id}\`, 5)`.

## Руны — расклад

`webapp/src/components/runes/RuneStoneVisual.tsx` — SVG-камень, градиенты, анимация framer-motion.

## Созвездия (нумерология / астрология / руны без JPG на лице)

`webapp/src/lib/star-pattern.ts` — детерминированная геометрия для flip.

## Фон сайта

`webapp/src/components/landing/CosmicBackdrop.tsx` + `webapp/src/lib/backdrop-stars.ts` — растровые карты + CSS звёзды.

## Прелоадер раскладов

`webapp/src/components/reading/ReadingPreparation.tsx` — для runes fallback-камень (не картинка).

---

При переходе рун на растровый каталог см. §7 в [GENERATION_BRIEF.md](./GENERATION_BRIEF.md).