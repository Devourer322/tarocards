# DISCOVERY_REPORT — mobile visuals vs web

**Task ID:** `cycle_mobile-app-parity-we_448991`  
**Date:** 2026-12-22  
**Phase:** DISCOVERY

---

## Симптом

После прохождения практики в mobile отображаются `headline` и `summary` (текст AI), без карт таро, рун, чисел, луны, созвездий и прочих иллюстраций, которые видны в web-процессе чтения.

---

## Факты по коду

### Mobile UI — только текст

`mobile/src/screens/PracticeScreen.tsx`:

- Вызывает `buildReadingContext` → `generateReading` → `savePractice`.
- В state попадают только `headline` и `summary` (`gen.text`).
- **`resultExtras` и структурированный `context` не сохраняются и не рендерятся.**
- Компонент `Image` в mobile используется только для аватара профиля.

### Web UI — отдельные экраны чтения

| Категория | Примеры компонентов | Источник картинки/визуала |
|-----------|---------------------|---------------------------|
| Таро | `TarotCardVisual.tsx`, `YesNoReading.tsx`, … | `card.image` → `/tarot/*.jpg` из `public/` |
| Руны | `RuneStoneVisual.tsx`, `ThreeRuneReading.tsx` | Unicode `symbol` + CSS/анимация; не raster |
| Нумерология | `DailyNumberReading.tsx` | Анимация цифр + `ASSETS.mystic.numerology(id)` |
| Астрология | `MoonPhaseVisual.tsx`, `ConstellationVisual.tsx`, `NatalChartVisual.tsx` | SVG + данные из `@/lib/astrology/*` |
| Каталоги | `MysticFlipCard.tsx`, landing | `webapp/src/lib/assets.ts` → `/assets/mystic/...` |

### API `POST /api/readings/context`

Файл: `webapp/src/lib/readings/build-reading-context.ts`

**Есть `resultExtras` (пригодно для mobile):**

- Таро: `cards[]` с `cardId`, `cardName`, `meaning`, позициями.
- Руны (three, question): `runes[]` / `rune` с `symbol`.
- Кельтский крест: `positions[]` с `cardId`.

**Пустой context (mobile не получает визуальные идентификаторы с сервера):**

- `num-daily`, `rune-daily`, `astro-moon` → `{ context: {} }` без `resultExtras`.

На web для этих id расчёт на клиенте:

- `getDailyNumber()` — `webapp/src/lib/numerology/daily-number.ts`
- `getDailyRune()` — `webapp/src/lib/runes/daily-rune.ts`
- Лунный календарь — компоненты в `webapp/src/components/astrology/`

**В `resultExtras` нет полей `image` / `imageUrl`** — только id и имена; web резолвит путь через локальные модули (`getTarotCardById`).

### Ассеты

| Тип | Расположение | Формат путей |
|-----|--------------|--------------|
| Колода Rider-Waite (чтения) | `webapp/public/tarot/` | `/tarot/00-TheFool.jpg` |
| Маркетинг / mystic каталог | `webapp/public/assets/` | через `ASSETS` + `withBasePath` |
| Руны в сессии | — | символ в шрифте, не JPG |

Для React Native `Image` с `uri: "/tarot/foo.jpg"` **не работает** — нужен абсолютный URL: `${API_BASE_URL}/tarot/foo.jpg` или локальный `require()`.

### Объём mobile (на момент discovery)

`mobile/src/` — 17 файлов: навигация, API, auth, экраны без визуального слоя. В цикле RN W2 в «Не в W2» указаны i18n и push, **визуалы не планировались в той волне**.

---

## Root cause (сводка)

| # | Причина | Тип |
|---|---------|-----|
| RC1 | Волна W2 реализовала data/API-поток без UI-паритета с web readings | План / scope |
| RC2 | `PracticeScreen` игнорирует `resultExtras` | Implementation gap |
| RC3 | Нет shared резолвера URL/метаданных карт для native | Architecture gap |
| RC4 | «Дневные» практики на web клиентские; API context пустой | Data contract gap |
| RC5 | Астрология/нумерология на web в основном SVG/React, не портированы в RN | Component gap |

Это **не** баг «битых ссылок» или кеша браузера: изображения в mobile **не запрашиваются**, потому что UI их не рисует.

---

## Гипотезы, проверенные и отклонённые

| Гипотеза | Результат |
|----------|-----------|
| API не отдаёт id карт | Частично ложно: для таро/рун id есть в `resultExtras` |
| `public/tarot` недоступен с эмулятора | Вторично: даже при доступности mobile не строит URL |
| JWT блокирует статику | Статика Next обычно без auth; не корневая причина отсутствия UI |

---

## Definition of Done (Discovery)

- [x] Сравнение web vs mobile по слоям UI и API
- [x] Root cause с привязкой к файлам
- [x] Разделение raster (таро) vs procedural (руны/SVG)

**Status:** DISCOVERY COMPLETE — переход к ARCHITECTURE