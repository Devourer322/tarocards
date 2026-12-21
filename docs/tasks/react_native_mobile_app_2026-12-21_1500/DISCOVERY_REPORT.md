# DISCOVERY_REPORT — React Native mobile для arcana

**Phase:** DISCOVERY  
**Date:** 2026-12-21

---

## Что уже есть в проекте

| Область | Факт | Путь |
|---------|------|------|
| Канонический UI + API | Next.js App Router | `webapp/` |
| Практики (19) | `implemented-readings.ts` | `webapp/src/lib/practices/` |
| REST API | 7 handlers | `webapp/src/app/api/**/route.ts` |
| Auth | NextAuth v5, JWT session, Google + optional Telegram | `webapp/src/auth.ts` |
| Защищённые API | `getSessionUser()` из cookie | `webapp/src/lib/auth/session.ts` |
| i18n RU/EN | messages + readings | `webapp/src/i18n/` |
| DB | PostgreSQL + Prisma | `prisma/schema.prisma` |
| Внешний клиент (прецедент) | Telegram Mini App | `docs/features/telegram-mini-app.md` |

### Существующие API endpoints (mobile-relevant)

| Method | Path | Auth |
|--------|------|------|
| GET | `/api/health` | нет |
| GET/POST | `/api/auth/[...nextauth]` | NextAuth |
| GET | `/api/users/me` | session |
| GET/POST | `/api/practices` | session |
| GET | `/api/practices/[id]` | session |
| POST | `/api/readings/generate` | session |
| POST | `/api/readings/tarot-daily` | session |

**Вывод:** доменная логика на сервере уже пригодна как BFF. Клиенту не нужен Prisma/OpenAI напрямую.

---

## Пробел: мобильная авторизация

Поиск по `webapp` не выявил `Authorization: Bearer` или отдельных mobile-токенов. Все защищённые маршруты завязаны на **HTTP-only cookies** NextAuth.

Для React Native:

- Cookie-сессия в нативном `fetch` **возможна**, но хрупка (OAuth redirect, CSRF, хранение cookies, разные домены).
- Паттерн, согласованный с «полным решением»: **дополнительный слой** — короткоживущий access JWT + refresh token, выдаваемый после проверенного Google id_token (или Telegram initData в будущем).

Аналогия с Telegram: отдельный вход → тот же `User` в БД → та же форма публичного пользователя (`PublicUser`).

---

## Альтернативы (исследованы)

| Вариант | Плюсы | Минусы | Вердикт |
|---------|-------|--------|---------|
| **A. RN CLI + отдельный JWT API** | Чистый native UX, предсказуемый networking | Доработка `webapp` | **Выбран** |
| B. WebView всего webapp | Быстрый старт | Плохой UX, OAuth в WebView, не «приложение» | Отклонён |
| C. Expo managed | Быстрее onboarding | Пользователь явно просил **CLI** | Отклонён |
| D. Capacitor оболочка над web | Переиспользование UI | Не RN, другой стек | Вне scope |
| E. Дублировать API на отдельном сервисе | — | Два бэкенда, рассинхрон | Отклонён |

---

## React Native CLI (внешний контекст)

- Официальный путь: `@react-native-community/cli` + шаблон с TypeScript.
- **New Architecture** (Fabric/TurboModules) — по умолчанию в новых шаблонах; нативные модули Google Sign-In потребуют совместимости.
- **Windows:** разработка и эмулятор Android; для iOS — Xcode только на macOS.
- Версии RN/React — **проверить через Context7** перед `init` (датасет отстаёт от декабря 2026).

---

## Зависимости окружения (dev)

| Компонент | Назначение |
|-----------|------------|
| Node LTS | CLI, Metro |
| JDK 17 | Android Gradle |
| Android Studio + SDK | эмулятор, сборка |
| `webapp` на `localhost:3000` | API в dev (`10.0.2.2` с эмулятора) |
| Google Cloud OAuth client | **Android** + **Web** client ids для native sign-in |

---

## Риски discovery

| Риск | Уровень | Комментарий |
|------|---------|-------------|
| Нет mobile auth на API | 🔴 | Блокер для профиля/практик |
| 19 экранов практик | 🟡 | Большой UI-объём; идти волнами |
| Общий i18n | 🟡 | Monorepo package — отдельная задача |
| iOS без Mac | 🟡 | Только Android до появления CI/Mac |
| ChromaDB M7 offline | 🟢 | Не блокирует разработку |

---

## Вывод discovery

Начинать с **монорепо `mobile/` + тонкий API-клиент + проектирование mobile auth в `webapp`**. Первый инкремент: health, login, `/api/users/me`, одна простая практика (например `tarot-daily`).

---

**Status:** DISCOVERY COMPLETE