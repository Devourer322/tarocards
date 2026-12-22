# IMPLEMENTATION_REPORT — mobile visuals (planning)

**Task ID:** `cycle_mobile-app-parity-we_448991`  
**Date:** 2026-12-22  
**Phase:** IMPLEMENTATION (не выполнена — ожидает разрешения на код)

---

## Статус

| Track | Состояние |
|-------|-----------|
| M7 документация | ✅ Завершена |
| Track A — API/resultExtras | ⏳ Не начат |
| Track B — mobile UI (таро + руны glyph) | ✅ v1 |
| Sync assets + debug APK | ✅ `mobile:sync-assets`, `dist/arcana-mobile-debug.apk` |
| Track C — shared package | ⏳ Опционально |
| Track D — полный паритет 19 практик | ⏳ После A+B |

---

## Вывод discovery

Изображения не показываются, потому что **mobile W2 не реализовывал визуальный слой**: экран практики отображает только текст, а для части «дневных» практик API даже не возвращает данные для визуала (они считаются на web-клиенте).

---

## Рекомендуемый следующий шаг

1. Утверждён подход **bundled assets** (см. `ADR_bundled_assets.md`, SOLUTION v2).
2. Разрешить команды: `sync-reading-assets` (копия `webapp/public/tarot` → `mobile/assets/`), `tarotImageSources.ts`, UI в `PracticeScreen`.
3. API для картинок не трогать; daily rune/num — порт lib в mobile.

---

## Метрики успеха (после кода)

- PFV: пользователь видит карты/руны, а не «пустой» AI-ответ.
- RSR: контракт `resultExtras` + `imagePath` зафиксирован в тестах.

---

**Status:** PLANNING COMPLETE — implementation blocked on user approval for terminal work