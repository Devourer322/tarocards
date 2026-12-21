# Манифест изображений

Колонка **Deploy** — путь от корня `webapp/public`.  
Колонка **Эталон** — файл в этой задаче.

## Бренд

| Эталон | Deploy |
|--------|--------|
| `current/assets/brand/logo.png` | `assets/brand/logo.png` |
| `current/assets/brand/preview.png` | `assets/brand/preview.png` |
| `current/assets/brand/creem.png` | `assets/brand/creem.png` |

Регистрация путей: `webapp/src/lib/assets.ts`, OG — `webapp/src/app/layout.tsx`.

---

## Таро — маркетинг (`ASSETS.tarot`)

| Эталон | Deploy |
|--------|--------|
| `current/assets/tarot/card-back.webp` | `assets/tarot/card-back.webp` |
| `current/assets/tarot/major/00-fool.webp` | `assets/tarot/major/00-fool.webp` |
| `current/assets/tarot/major/17-star.webp` | `assets/tarot/major/17-star.webp` |
| `current/assets/tarot/major/18-moon.webp` | `assets/tarot/major/18-moon.webp` |
| `current/assets/tarot/major/19-sun.webp` | `assets/tarot/major/19-sun.webp` |
| `current/assets/tarot/scenarios/celtic-cross.webp` | `assets/tarot/scenarios/celtic-cross.webp` |
| `current/assets/tarot/scenarios/daily.webp` | `assets/tarot/scenarios/daily.webp` |
| `current/assets/tarot/scenarios/general.webp` | `assets/tarot/scenarios/general.webp` |
| `current/assets/tarot/scenarios/love-connection.webp` | `assets/tarot/scenarios/love-connection.webp` |
| `current/assets/tarot/scenarios/love-feelings.webp` | `assets/tarot/scenarios/love-feelings.webp` |
| `current/assets/tarot/scenarios/love-future.webp` | `assets/tarot/scenarios/love-future.webp` |
| `current/assets/tarot/scenarios/love-reconciliation.webp` | `assets/tarot/scenarios/love-reconciliation.webp` |
| `current/assets/tarot/scenarios/monthly.webp` | `assets/tarot/scenarios/monthly.webp` |
| `current/assets/tarot/scenarios/options.jpg` | `assets/tarot/scenarios/options.jpg` |
| `current/assets/tarot/scenarios/seasonal.webp` | `assets/tarot/scenarios/seasonal.webp` |
| `current/assets/tarot/scenarios/year-ahead.webp` | `assets/tarot/scenarios/year-ahead.webp` |
| `current/assets/tarot/scenarios/yearly.webp` | `assets/tarot/scenarios/yearly.webp` |
| `current/assets/tarot/scenarios/yes-no.webp` | `assets/tarot/scenarios/yes-no.webp` |

---

## Колода таро (расклады)

Все файлы: `current/tarot-deck/<name>.jpg` → `tarot/<name>.jpg`

### Старшие арканы

`00-TheFool.jpg`, `01-TheMagician.jpg`, `02-TheHighPriestess.jpg`, `03-TheEmpress.jpg`, `04-TheEmperor.jpg`, `05-TheHierophant.jpg`, `06-TheLovers.jpg`, `07-TheChariot.jpg`, `08-Strength.jpg`, `09-TheHermit.jpg`, `10-WheelOfFortune.jpg`, `11-Justice.jpg`, `12-TheHangedMan.jpg`, `13-Death.jpg`, `14-Temperance.jpg`, `15-TheDevil.jpg`, `16-TheTower.jpg`, `17-TheStar.jpg`, `18-TheMoon.jpg`, `19-TheSun.jpg`, `20-Judgement.jpg`, `21-TheWorld.jpg`

### Рубашка

`CardBacks.jpg` → URL `/tarot/CardBacks.jpg`

### Младшие арканы

Для каждой масти `Cups`, `Wands`, `Swords`, `Pentacles`: `01` … `14` (файлы `Cups01.jpg` … `Pentacles14.jpg`).

Полный перечень — содержимое папки `current/tarot-deck/` (79 файлов).

---

## Нумерология

`current/assets/mystic/numerology/{id}.jpg` → `assets/mystic/numerology/{id}.jpg`

IDs: `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `11`, `22`, `33`

---

## Астрология

`current/assets/mystic/astrology/{id}.jpg` → `assets/mystic/astrology/{id}.jpg`

IDs: `aries`, `taurus`, `gemini`, `cancer`, `leo`, `virgo`, `libra`, `scorpio`, `sagittarius`, `capricorn`, `aquarius`, `pisces`

---

## Китайский зодиак

`current/assets/horoscope/chinese-zodiac/{id}.jpg` → `assets/horoscope/chinese-zodiac/{id}.jpg`

IDs: `rat`, `ox`, `tiger`, `rabbit`, `dragon`, `snake`, `horse`, `goat`, `monkey`, `rooster`, `dog`, `pig`