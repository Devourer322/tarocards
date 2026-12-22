# RISK_MITIGATION — mobile visuals

**Task ID:** `cycle_mobile-app-parity-we_448991`  
**Date:** 2026-12-22  
**Phase:** RISK

---

| ID | Риск | Уровень | Митигация | Когда |
|----|------|---------|-----------|-------|
| R1 | Drift cardId ↔ image между web и server extras | 🟡 | Single source: `getTarotCardById` на сервере | Track A |
| R2 | Большой celtic cross — медленная загрузка | 🟢 | Lazy resize, FastImage cache v2 | После v1 |
| R3 | Дублирование `lib/tarot` в mobile bundle | 🟡 | Server-only `imagePath` в v1 | Track B |
| R4 | `num-daily` разный на web (client) и mobile (server) если даты/таймзоны | 🟡 | Использовать ту же UTC-логику что `getDailyNumber` | Track A + test |
| R5 | SVG порт натальной карты — недооценка | 🟡 | v1 таблица, v2 круг | Track D |
| R6 | Пользователь без сети — пустые картинки | 🟢 | Placeholder + текст; офлайн колода — отдельная задача | Backlog |

---

## Критические (блокеры до merge)

- 🔴 Нет: проблема scope, не production outage.

---

**Status:** RISK MITIGATION COMPLETE — готовность к IMPLEMENTATION