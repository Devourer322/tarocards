# Переосмысление страницы профиля (ЛК)

**Дата:** 2026-12-09  
**M7 Session (runtime):** `task_сделать-базовый-расклад-доступ_3635` (reuse; рекомендуется новый `profile_lk_redesign` при имплементации)  
**Тип:** UX / product discovery → концепции (код не начат)  
**Канонический UI:** `webapp/src/app/profile/`

## Цель

Страница `/profile` ощущается пустой: узкая колонка, карточка аккаунта и блок истории без контекста, подсказок и «хаба» для возврата в продукт. Нужны варианты расширения ЛК, в т.ч. с вертикальной dashboard-панелью справа.

## Артефакты M7

| # | Файл | Статус |
|---|------|--------|
| 1 | [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md) | ✅ |
| 2 | [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md) | ✅ |
| 3 | [SOLUTION_PLAN.md](./SOLUTION_PLAN.md) | ✅ |
| 4 | [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md) | ✅ |
| 5 | [IMPLEMENTATION_SIMULATION.md](./IMPLEMENTATION_SIMULATION.md) | ✅ |
| 6 | [RISK_MITIGATION.md](./RISK_MITIGATION.md) | ✅ |
| 7 | [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) | ✅ волна 1 |

## Рекомендация (кратко)

**Вариант A — «Dashboard 2 колонки»** (основной контент слева, sticky rail справа): максимум пользы из уже имеющихся `PublicUser` + `GET /api/practices` без нового бэкенда в первой волне.

Детали и альтернативы B–D: [SOLUTION_PLAN.md](./SOLUTION_PLAN.md).