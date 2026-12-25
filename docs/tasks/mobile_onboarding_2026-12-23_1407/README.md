# Mobile onboarding (обязательный) — M7

**Создано:** 2026-12-23 14:07  
**M7 session:** `cycle_-mobile-user-_068403`  
**Статус:** реализация в коде

## Цель

Обязательный онбординг в `mobile/` для новых (и не завершивших) пользователей:

1. Дата рождения + приблизительное время суток  
2. Имя (отображаемое имя → `username`)  
3. Персональный экран: солнечный знак, стихия, число судьбы  
4. Выбор карты дня из трёх рубашек → интерпретация → сохранение в историю  

Пропуск и выход в основное приложение до завершения **запрещены**.

## Артефакты M7

| # | Файл |
|---|------|
| 1 | [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md) |
| 2 | [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md) |
| 3 | [SOLUTION_PLAN.md](./SOLUTION_PLAN.md) |
| 4 | [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md) |
| 5 | [IMPLEMENTATION_SIMULATION.md](./IMPLEMENTATION_SIMULATION.md) |
| 6 | [RISK_MITIGATION.md](./RISK_MITIGATION.md) |
| 7 | [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) |

## Ключевые точки интеграции

- **DB:** `User.birthTimeApprox`, `User.onboardingCompletedAt`  
- **API:** `PATCH /api/users/me` (Bearer)  
- **Mobile:** `RootNavigator` → стек `Onboarding` при `!onboardingCompletedAt`  
- **Таро:** `POST /api/readings/context` с `input.cardId` для `tarot-daily`