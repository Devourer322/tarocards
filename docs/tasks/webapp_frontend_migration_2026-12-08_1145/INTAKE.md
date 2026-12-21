# INTAKE: Миграция функционала arcana на фронтенд webapp

**Task ID:** `cycle_-arcana-webapp-auth-_408333`  
**Date:** 2026-12-08  
**Phase:** INTAKE

---

## Task Description

Перенести текущий пользовательский функционал портала **Аркана** (19 интерактивных практик, AI-толкования, авторизация Google/Telegram, лимиты, сохранение в историю, личные страницы) с legacy-фронтенда в корне репозитория на новый фронтенд в каталоге **`webapp/`**, не ломая существующий backend и данные.

---

## Context

| Слой | Расположение | Состояние |
|------|----------------|-----------|
| Продукт (логика) | `src/lib/*`, `src/hooks/*`, API routes | Работает, RU UI, mystic-тема |
| Legacy UI | `src/components/*`, `src/app/page.tsx` | Полный функционал |
| Новый UI | `webapp/src/*` | Лендинг + статические каталоги (таро-ссылки ведут на несуществующие `/reading/*`, `/sign-in`) |
| Документация | `INDEX.md`, `docs/features/*` | Описывает legacy-маршруты |

`webapp` — отдельное Next-приложение (Next 15, Tailwind 3, EN-маркетинг). Корень — Next 16 + Prisma + NextAuth + OpenAI.

---

## Success Criteria

- [ ] Все **19** практик из `PracticePickerModal` / `resolve-reading.ts` доступны из `webapp` с тем же поведением (draw, AI, сохранение).
- [ ] Auth: Google + Telegram Mini App; сессия видна в `webapp`; защищённые API отвечают с cookie.
- [ ] Страницы `/profile`, `/history`, `/my-readings`, `/history/[id]` (или эквиваленты в дизайне webapp) с паритетом данных.
- [ ] Лимит `availablePractice` и модалки auth/limit работают.
- [ ] Реплей «карта дня» в истории.
- [ ] Legacy UI можно отключить без потери продукта (feature flag или удаление маршрутов после cutover).
- [ ] Документирован деплой (единый origin для cookie).

---

## Constraints

- **NO HOTFIXES** — только согласованная архитектура и поэтапный перенос.
- Не использовать shadcn.
- Backend-контракты API сохраняем; breaking changes только с версионированием.
- Два разных стека (Next 15/16, Tailwind 3/4) — учитывать при выборе shared-кода.

---

## Open Questions

1. **Язык UI:** оставить RU как в legacy, локализовать webapp под RU, или двуязычность?
2. **Деплой:** один домен (proxy) vs два поддомена (потребует иной схемы auth)?
3. **Контент webapp:** секции Pricing/FAQ с клонa aitarot — продуктовые или заглушки до оплаты?
4. **Маппинг раскладов:** десятки slug в `landing-data.ts` (`/reading/love-future`) — сужаем до 19 arcana id или расширяем backend?
5. **Судьба корневого `src/app/page.tsx`:** редирект на webapp или удаление после merge?

---

## Definition of Done (Intake)

- [x] Задача сформулирована
- [x] Контекст описан
- [x] Критерии успеха определены
- [x] Открытые вопросы зафиксированы

**Status:** INTAKE COMPLETE → DISCOVERY