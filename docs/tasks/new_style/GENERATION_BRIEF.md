# Бриф: что генерировать заново

Единый визуальный язык для всего пакета: зафиксировать в начале (референс-борд, палитра из будущего `globals.css`). Все каталожные карточки — **один aspect и стиль рамки**, чтобы `MysticFlipCard` не ломался.

---

## 1. Бренд

| Файл (эталон → deploy) | Назначение | Рекомендации |
|------------------------|------------|--------------|
| `current/assets/brand/logo.png` → `webapp/public/assets/brand/logo.png` | Header, footer | Квадрат/иконка + читаемость на `#050010`, прозрачный PNG |
| `preview.png` | Open Graph (`layout.tsx`) | ~1200×630, текст/лого по центру |
| `creem.png` | Блок оплаты Creem | Как сейчас по смыслу — логотип партнёра |

**Не генерировать:** аватары пользователей (URL с OAuth/Telegram).

---

## 2. Колода таро (расклады)

**Deploy:** `webapp/public/tarot/`  
**Эталон:** `current/tarot-deck/`  
**Код:** `webapp/src/lib/tarot/cards.ts`, `minor-arcana.ts` — поле `image` = `/tarot/<имя>.jpg`

### Обязательно сохранить имена

- Старшие арканы: `00-TheFool.jpg` … `21-TheWorld.jpg` (22 файла)
- Младшие: `Cups01.jpg`–`Cups14.jpg`, `Wands01`–`14`, `Swords01`–`14`, `Pentacles01`–`14` (56 файлов)
- Рубашка расклада: **`CardBacks.jpg`** (`TAROT_CARD_BACK` в `webapp/src/lib/tarot/types.ts`)

### Технические требования

- Соотношение сторон **2:3** (как сейчас в `TarotCardVisual` — `object-cover` в rounded rect)
- Одинаковый размер по колоде (например 600×900 или выше для retina)
- Рубашка и лицо — один «пип» (border radius в UI наложит рамку)

### Дублирование рубашки

Сейчас **две** рубашки:

| Файл | Где используется |
|------|------------------|
| `/tarot/CardBacks.jpg` | Flip в раскладах, preparation |
| `/assets/tarot/card-back.webp` | `CosmicBackdrop`, `HeroTarotFan` |

При редизайне лучше **свести к одному мастер-файлу** и экспортировать webp + jpg, либо генерировать пару в одном стиле.

---

## 3. Таро — маркетинг и декор

**Deploy:** `webapp/public/assets/tarot/`  
**Эталон:** `current/assets/tarot/`

| Подпапка | Файлы | Генерация |
|----------|-------|-----------|
| `major/` | `00-fool.webp`, `17-star.webp`, `18-moon.webp`, `19-sun.webp` | Декор hero/backdrop (можно crop из новой колоды или отдельные арты) |
| `card-back.webp` | Рубашка для фона | См. §2 |
| `scenarios/` | `general`, `yes-no`, `celtic-cross`, `love-*`, `daily`, `monthly`, `seasonal`, `year-ahead`, `yes-no`, `yearly` (webp), `options.jpg` | **Миниатюры раскладов** на лендинге (~квадрат, обрезка `object-cover` в `ReadingScenarioButton`) |

Список имён сценариев дублируется в `webapp/scripts/download-assets.mjs` и `landing-data.ts`.

---

## 4. Каталог нумерологии

**Deploy:** `webapp/public/assets/mystic/numerology/{id}.jpg`  
**Эталон:** `current/assets/mystic/numerology/`  
**IDs:** `1`–`9`, `11`, `22`, `33` (12 шт.)  
**Код:** `webapp/src/lib/numerology-data.ts`

- Flip-card: лицо с **цифрой/символом** + иллюстрация; оборот — текст из i18n (без картинки)
- Стиль рамки согласовать с астрологией и китайским зодиаком (`globals.css` → `.mystic-card-glyph-face`)

---

## 5. Каталог астрологии (знаки Зодиака)

**Deploy:** `webapp/public/assets/mystic/astrology/{id}.jpg`  
**Эталон:** `current/assets/mystic/astrology/`  
**IDs:** `aries`, `taurus`, `gemini`, `cancer`, `leo`, `virgo`, `libra`, `scorpio`, `sagittarius`, `capricorn`, `aquarius`, `pisces`

---

## 6. Китайский зодиак

**Deploy:** `webapp/public/assets/horoscope/chinese-zodiac/{id}.jpg`  
**Эталон:** `current/assets/horoscope/chinese-zodiac/`  
**IDs:** `rat`, `ox`, `tiger`, `rabbit`, `dragon`, `snake`, `horse`, `goat`, `monkey`, `rooster`, `dog`, `pig`

**Важно:** в CSS для этих JPG задан zoom `.horoscope-card-art { transform: scale(1.28) }` — при генерации закладывать **безопасные поля** по краям или после смены артов подправить CSS.

---

## 7. Руны (опционально — сейчас без растров)

Сейчас:

- Каталог `/runes`: Unicode-глиф + `StylizedStarPattern` (`runes-data.ts`)
- Расклады: `RuneStoneVisual.tsx` (SVG)

Если в новом дизайне нужны **картинки**:

| Что | Кол-во | Предлагаемый deploy |
|-----|--------|---------------------|
| Каталог Elder Futhark | 24 | `webapp/public/assets/mystic/runes/{id}.jpg` |
| Камень / текстура (опционально) | 1–3 | spritesheet или фон для SVG |

Потребуются правки: `runes-data.ts`, `assets.ts`, возможно `RuneStoneVisual.tsx`. Эталонов в `current/` нет — только описание в [PROCEDURAL_ASSETS.md](./PROCEDURAL_ASSETS.md).

---

## 8. Что сознательно не входит в этот пакет

- Шрифты WOFF2 (`webapp/src/app/fonts/`)
- SVG-созвездия (`star-pattern.ts`, `StylizedStarPattern.tsx`)
- Favicon (если появится — отдельно)
- Дефолтные `next.svg`, `vercel.svg` в `public/` — не продуктовые

---

## Чеклист приёмки нового набора

- [ ] Все имена из [MANIFEST.md](./MANIFEST.md) на месте
- [ ] Колода: 78 лиц + `CardBacks.jpg`
- [ ] OG `preview.png` обновлён
- [ ] Лендинг: 13 scenario thumbs отображаются без артефактов обрезки
- [ ] Каталоги: flip на `/runes`, `/numerology`, `/astrology`, `/horoscope`
- [ ] Расклад таро: flip любой карты из колоды
- [ ] Visual/smoke тесты