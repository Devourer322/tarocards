# IMPLEMENTATION_SIMULATION — mobile visuals

**Task ID:** `cycle_mobile-app-parity-we_448991`  
**Date:** 2026-12-22  
**Phase:** SIMULATION

---

## Сценарий 1: tarot-three на Android emulator

**Предусловия:** `webapp` на `:3000`, `API_BASE_URL=http://10.0.2.2:3000`, guest login.

1. User открывает «Три карты», жмёт «Выполнить».
2. `PracticeScreen.run()`:
   - `buildReadingContext` → `{ resultExtras: { cards: [{ cardId, cardName, imagePath: "/tarot/..." }] } }`
   - `generateReading` → text
3. UI: над текстом — 3 `TarotCardImage` в ряд с подписями «Прошлое / Настоящее / Будущее».
4. Metro лог: HTTP GET `10.0.2.2:3000/tarot/17-TheStar.jpg` → 200.

**Стоп-условие:** 404 на `/tarot` — проверить что dev server отдаёт `public/tarot` (Next static).

---

## Сценарий 2: rune-daily после Track A

1. Context возвращает `resultExtras.rune.symbol`.
2. `ReadingResultPanel` показывает крупный glyph ᚠ и имя.
3. AI текст ниже — как сейчас.

**Риск:** до Track A — `resultExtras` пуст, панель показывает только placeholder «визуал недоступен» (не должно молча совпадать с текущим UX).

---

## Сценарий 3: неверный API_BASE_URL

1. User указал LAN IP, но firewall блокирует.
2. Карты: onError на `Image` → серая заглушка + имя карты из payload.
3. Текст generate может тоже упасть — существующая ошибка.

---

## Сценарий 4: production HTTPS

1. `API_BASE_URL=https://app.example.com`
2. `mediaUrl` строит `https://app.example.com/tarot/...`
3. Android cleartext не задействован.

---

## Чеклист файлов (ожидаемый diff)

| Файл | Действие |
|------|----------|
| `build-reading-context.ts` | +daily/moon +imagePath |
| `build-reading-context.test.ts` | +tests |
| `mobile/src/lib/mediaUrl.ts` | create |
| `mobile/src/components/reading/ReadingResultPanel.tsx` | create |
| `mobile/src/components/reading/TarotCardImage.tsx` | create |
| `PracticeScreen.tsx` | wire payload |

---

**Status:** SIMULATION COMPLETE — переход к RISK