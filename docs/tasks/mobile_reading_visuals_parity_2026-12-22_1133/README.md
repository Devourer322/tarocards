# Mobile: визуальный паритет с web (таро, руны, нумерология, астрология)

**Создано:** 2026-12-22 11:33  
**M7 cycle ID:** `cycle_mobile-app-parity-we_448991`  
**Статус:** Discovery / Planning — реализация не начата

## Вопрос

Почему в мобильном приложении не выводятся изображения и визуалы практик так же, как в `webapp/`?

## Краткий ответ (root cause)

1. **Скоуп W2 mobile** — намеренно «тонкий» UI: `PracticeScreen` показывает только заголовок и AI-текст, без слоя чтения с картами/рунами/иллюстрациями (см. [WAVE2_COMPLETE.md](../react_native_mobile_app_2026-12-21_1500/WAVE2_COMPLETE.md)).
2. **Нет компонентов** — в `mobile/src/` отсутствуют аналоги `TarotCardVisual`, `RuneStoneVisual`, `MoonPhaseVisual`, `ConstellationVisual`, `NatalChartVisual` и каталогов карт.
3. **Данные с API неполные для «дневных» практик** — `build-reading-context` для `num-daily`, `rune-daily`, `astro-moon` возвращает `{ context: {} }`; на web расчёт и анимация идут **на клиенте**.
4. **Ассеты не скопированы в mobile** — на web картинки лежат в `webapp/public/tarot/`; в RN их нет в бандле (решение: **sync из web в `mobile/assets/`**, см. [SOLUTION_PLAN v2](./SOLUTION_PLAN.md), [ADR](./ADR_bundled_assets.md)).

## Документы цикла M7

1. [INTAKE.md](./INTAKE.md)
2. [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md)
3. [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md)
4. [SOLUTION_PLAN.md](./SOLUTION_PLAN.md)
5. [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md)
6. [IMPLEMENTATION_SIMULATION.md](./IMPLEMENTATION_SIMULATION.md)
7. [RISK_MITIGATION.md](./RISK_MITIGATION.md)
8. [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) — статус планирования

## Связанные задачи

- [react_native_mobile_app_2026-12-21_1500](../react_native_mobile_app_2026-12-21_1500/README.md) — базовый RN-клиент (W2)
- [mobile_landing_nav_2026-12-21_1808](../mobile_landing_nav_2026-12-21_1808/README.md) — навигация 4 вкладки