# Мобильное приложение arcana (React Native CLI)

**Создано:** 2026-12-21 15:00  
**M7 cycle ID:** `cycle_-arcana-react-native_227660`  
**Статус:** W2 — 19 практик, feature-complete для dev. См. [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md).

## Цель

Нативный клиент **iOS / Android** для тех же практик и профиля, что и `webapp/`, с общим бэкендом (Route Handlers + Prisma + PostgreSQL).

## Ключевые решения (черновик, утверждаются на реализации)

| Тема | Решение |
|------|---------|
| Стек клиента | **React Native CLI** (не Expo managed), TypeScript, New Architecture по умолчанию шаблона |
| Расположение | Каталог **`mobile/`** в корне монорепо |
| API | HTTPS к деплою `webapp` (`/api/health`, `/api/users/me`, `/api/practices`, `/api/readings/*`) |
| Auth | Расширение бэкенда: сессия NextAuth (web) + **Bearer JWT для mobile** (см. `SOLUTION_PLAN.md`) |
| UI / i18n | Фаза 1 — RU; переиспользование текстов через вынос `packages/shared-i18n` или копия JSON — фаза 2 |

## Документы цикла M7

1. [INTAKE.md](./INTAKE.md)
2. [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md)
3. [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md)
4. [SOLUTION_PLAN.md](./SOLUTION_PLAN.md)
5. [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md)
6. [IMPLEMENTATION_SIMULATION.md](./IMPLEMENTATION_SIMULATION.md)
7. [RISK_MITIGATION.md](./RISK_MITIGATION.md)
8. [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md)
9. [WAVE_MVP_COMPLETE.md](./WAVE_MVP_COMPLETE.md) — Track C (5 практик)
10. [WAVE2_COMPLETE.md](./WAVE2_COMPLETE.md) — 19 практик + `/api/readings/context`

## Следующий шаг (нужно ваше «да» на команды)

1. Проверка окружения: Node, JDK 17, Android SDK, переменные `ANDROID_HOME`.
2. `npx @react-native-community/cli init ArcanaMobile` в `mobile/` (имя пакета уточнить).
3. Корневые npm-скрипты `mobile:dev:android` и документация `mobile/README.md`.