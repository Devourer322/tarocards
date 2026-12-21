# INTAKE: Мобильное приложение arcana (React Native CLI)

**Task ID:** `cycle_-arcana-react-native_227660`  
**Папка задачи:** `docs/tasks/react_native_mobile_app_2026-12-21_1500/`  
**Date:** 2026-12-21  
**Phase:** INTAKE → COMPLETE

---

## Task Description

Добавить к существующему веб-приложению **arcana** (`webapp/`) нативные клиенты **Android и iOS** на **React Native CLI**. Мобильное приложение — тот же продукт (практики, история, профиль, AI-интерпретации), без дублирования бизнес-логики на клиенте: сервер остаётся в Next.js.

---

## Context

- Канонический стек: Next.js 16, React 19, Prisma, NextAuth v5, 19 практик — см. `INDEX.md`, `MASTER_REFERENCE.md`.
- API уже сосредоточен в `webapp/src/app/api/` (7 route handlers).
- Авторизация сейчас **только через cookie-сессию NextAuth** (`getSessionUser()` → `auth()`); отдельного mobile/token API нет.
- Уже есть опыт встраивания внешнего клиента: Telegram Mini App (`docs/features/telegram-mini-app.md`) — отдельный провайдер входа, та же БД.
- Разработка на **Windows 10** — локально реалистичен **Android**; сборка **iOS** требует macOS или CI.

---

## Success Criteria

- [ ] В репозитории есть пакет **`mobile/`**, собираемый React Native CLI (Android debug как минимум).
- [ ] Приложение подключается к настроенному `API_BASE_URL` и проходит smoke: `GET /api/health`, экран «вход / профиль».
- [ ] Аутентифицированный пользователь может вызвать хотя бы одну практику с сохранением в историю (как в web).
- [ ] Документация: `mobile/README.md`, env-шаблон, обновление `INDEX.md`.
- [ ] План релиза в Store зафиксирован (отдельная подзадача, не блокирует MVP dev).

---

## Constraints

- **React Native CLI**, не Expo managed (допустимы отдельные нативные модули).
- **Без hotfix**: auth и лимиты практик — на сервере, не обходить на клиенте.
- Команды в терминале — **только с разрешения владельца репозитория**.
- Не использовать shadcn; визуал согласовать с текущим web (отдельный UI-kit для RN).
- Legacy `src/` не трогать.

---

## Non-Goals (эта итерация)

- Полный паритет всех 19 практик с web UI в первом спринте.
- In-app purchases / подписки (pricing на web есть, биллинг в Store — позже).
- Публикация в Google Play / App Store (только подготовка архитектуры и dev-сборки).
- Замена Telegram Mini App.

---

## Open Questions

| # | Вопрос | Варианты | Рекомендация |
|---|--------|----------|--------------|
| 1 | Первый способ входа в mobile | Google native / email magic link / только staging test user | **Google Sign-In** (как на web) + серверная выдача JWT |
| 2 | Общий код i18n с web | monorepo package vs дублирование | Начать с **API locale** + RU strings в mobile; пакет `shared-i18n` — волна 2 |
| 3 | Имя приложения и bundle id | `com.arcana.app` (пример) | Утвердить перед `init` |
| 4 | Целевой API URL для dev | эмулятор `10.0.2.2:3000` vs staging HTTPS | Локальный webapp + документированный `.env` |
| 5 | iOS в команде | есть Mac / только CI | Зафиксировать до релиза |

---

## Definition of Done (Intake)

- [x] Задача сформулирована
- [x] Контекст описан
- [x] Критерии успеха определены
- [x] Открытые вопросы зафиксированы

---

**Status:** INTAKE COMPLETE — переход к DISCOVERY