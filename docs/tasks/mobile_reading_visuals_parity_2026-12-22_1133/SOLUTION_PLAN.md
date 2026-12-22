# SOLUTION_PLAN — визуальный паритет mobile (v2 — bundled assets)

**Task ID:** `cycle_mobile-app-parity-we_448991`  
**Date:** 2026-12-22 (пересмотр 14:39)  
**Phase:** SOLUTION

---

## Принцип (уточнение по фидбеку)

- **Растровые картинки (таро, mystic-каталог и т.п.)** — те же файлы, что в `webapp/public/`, **копируются в `mobile/` и бандлятся Metro**. Без `Image { uri: API_BASE_URL + ... }` и без `GET /api/media/*`.
- **По API** остаётся только то, что уже есть для логики расклада: `context` / `resultExtras` с `cardId`, `runeId`, позициями — это не «доставка картинок», а фиксация выпавших карт для AI и отображения **правильного локального файла**.
- **Руны** — символы в UI (как на web), копировать JPG не нужно.
- **Астрология / анимации числа дня** — порт `lib` + RN SVG / текст; raster только где на web реально лежит jpg в `public/assets/mystic/`.

---

## Track 1 — Синхронизация файлов с web

**Источник (канон):**

| Назначение | Путь в webapp |
|------------|----------------|
| Колода для чтений | `webapp/public/tarot/*.jpg` (+ `CardBacks.jpg`) |
| Mystic / каталог (по необходимости) | `webapp/public/assets/mystic/**` |
| Декор major webp (лендинг) | `webapp/public/assets/tarot/**` — только если нужны те же превью в mobile |

**Назначение в mobile:**

`mobile/assets/readings/tarot/` — зеркало имён файлов из `card.image` (`/tarot/00-TheFool.jpg` → `assets/readings/tarot/00-TheFool.jpg`).

**Автоматизация:** `mobile/scripts/sync-reading-assets.mjs` — копирует из `webapp/public/tarot` (и опционально mystic) при `npm run mobile:sync-assets` в корневом или `mobile/package.json`. В README — «после обновления колоды на web запустить sync».

Размер APK: ~79 файлов JPG — приемлемо для divination app.

---

## Track 2 — Локальный резолвер карт (без сети)

1. **`mobile/src/lib/tarot/tarotImageSources.ts`** — карта `cardId` → `require('../../../assets/readings/tarot/....jpg')`.  
   Имена файлов берутся из того же соответствия, что `webapp/src/lib/tarot/cards.ts` (один раз сгенерировать скриптом или вручную поддерживать при смене колоды).

2. **`getTarotImageSource(cardId)`** — для `Image source={...}`.

3. **`TAROT_CARD_BACK`** — `require` на `CardBacks.jpg`.

Не тянуть весь `dailyMeaning` в mobile: для подписей достаточно `cardName` из уже существующего `resultExtras`.

---

## Track 3 — UI

1. `TarotCardImage.tsx` — только `source={getTarotImageSource(cardId)}`.
2. `ReadingResultPanel.tsx` — по `resultExtras` из ответа `buildReadingContext` (без новых полей `imagePath` на сервере).
3. `PracticeScreen.tsx` — хранить `resultExtras`, рендерить панель над текстом.

---

## Track 4 — Практики без `resultExtras` на сервере

Для **`num-daily`**, **`rune-daily`**, **`astro-moon`** (и аналогичных «клиентских» на web):

- **Не** расширять API ради картинок.
- Скопировать/вынести чистые функции из `webapp/src/lib/numerology/daily-number.ts`, `lib/runes/daily-rune.ts`, `lib/astrology/moon-calendar.ts` в `mobile/src/lib/...` (или будущий shared-пакет W3) и считать визуал **на устройстве** так же, как web.
- AI по-прежнему через `generate` с пустым или минимальным `context`, как сейчас.

---

## Track 5 — Паритет по категориям (приёмка)

| Практика | Визуал v1 |
|----------|-----------|
| tarot-* | Локальные JPG + подписи из `resultExtras` |
| rune-* | Glyph + имя (`symbol` из API или local daily) |
| num-* | Цифра + при необходимости локальный mystic jpg из sync |
| astro-moon | SVG/фаза из портированного lib |
| astro-natal и пр. | Поэтапно |

Анимации flip — v2.

---

## Порядок внедрения

1. `sync-reading-assets` + папка `mobile/assets/readings/tarot/`
2. `tarotImageSources.ts` + `TarotCardImage` + wiring `PracticeScreen` для 5 таро
3. Runes panel (symbol)
4. Порт daily number/rune/moon libs в mobile
5. Mystic jpgs sync по мере нужды для нум/астро-каталога

---

## Отклонено (v1 плана)

- ❌ `mediaUrl(API_BASE_URL)` для карт таро
- ❌ `GET /api/media/tarot-card/:id`
- ❌ Обязательное поле `imagePath` в `resultExtras`

---

**Status:** SOLUTION REVISED — bundled assets