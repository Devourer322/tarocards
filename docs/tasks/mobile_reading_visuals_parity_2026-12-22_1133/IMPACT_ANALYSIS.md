# IMPACT_ANALYSIS — mobile reading visuals

**Task ID:** `cycle_mobile-app-parity-we_448991`  
**Date:** 2026-12-22  
**Phase:** IMPACT

---

## Затрагиваемые области

| Область | Изменения | Риск |
|---------|-----------|------|
| `webapp/src/lib/readings/build-reading-context.ts` | Расширение `resultExtras`, импорт daily/moon libs | 🟡 Регрессия AI context если поменять `context` shape |
| `webapp/src/lib/readings/build-reading-context.test.ts` | Новые кейсы | 🟢 |
| `mobile/src/screens/PracticeScreen.tsx` | State + layout | 🟡 |
| `mobile/src/components/reading/*` | Новые файлы | 🟢 |
| `packages/*` (опционально) | Shared metadata | 🟡 Scope creep |
| Web reading components | Без изменений в v1 если server отдаёт `imagePath` | 🟢 |

---

## Не затрагивается

- Prisma schema
- NextAuth / mobile JWT
- GitHub Pages export
- Legacy `src/`

---

## Поведение web

Расширение `build-reading-context` **не должно** ломать web: web overlays по-прежнему рисуют локально; API context используется mobile и потенциально TMA. Изменения — аддитивные поля в `resultExtras`.

---

## Производительность mobile

- Загрузка N JPG с origin при каждом чтении (celtic = 10 карт) — приемлемо по Wi‑Fi/LTE; v2: `react-native-fast-image` cache.
- SVG астрологии — лёгкие.

---

## Регрессии для мониторинга

- `npm run test:smoke` (webapp) после изменений context
- `build-reading-context.test.ts`
- Ручной прогон 5 таро + 3 rune на эмуляторе

---

**Status:** IMPACT COMPLETE — переход к SIMULATION