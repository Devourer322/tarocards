# Профиль: вход через Apple (Sign in with Apple)

**Создано:** 2026-12-28 23:45  
**M7 session:** `task_профиль-mobile-обязательно-2-к_3609`  
**Статус:** фаза 1 реализована — см. [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md)

## Цель

На экранах профиля (mobile iOS — обязательно; webapp — по продукту) дать второй способ входа **Sign in with Apple** рядом с Google, с тем же merge гостя и выдачей mobile JWT.

## Связанные материалы

| Документ | Назначение |
|----------|------------|
| [mobile_auth_apple_google_2026-12-23_1705](../mobile_auth_apple_google_2026-12-23_1705/README.md) | Первичный discovery Apple+Google |
| [tarocards/INDEX.md](../../../INDEX.md) | Mobile auth: `/api/mobile/auth/*`, bundle `com.arkana` |

## Артефакты M7

1. [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md)
2. [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md)
3. [SOLUTION_PLAN.md](./SOLUTION_PLAN.md)
4. [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md)
5. [IMPLEMENTATION_SIMULATION.md](./IMPLEMENTATION_SIMULATION.md)
6. [RISK_MITIGATION.md](./RISK_MITIGATION.md)
7. [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) — заполняется после кода

## Блокеры до кодинга (нужны от вас)

- [ ] Активная подписка **Apple Developer** и доступ к Keys (.p8)
- [ ] Решение: Apple **только iOS** или также **webapp** (NextAuth Apple + Services ID)
- [ ] Разрешение на команды (миграция Prisma, `pod install`, сборка iOS)