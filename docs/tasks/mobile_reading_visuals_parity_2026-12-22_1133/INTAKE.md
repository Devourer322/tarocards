# INTAKE: визуальный паритет mobile ↔ web для практик

**Task ID:** `cycle_mobile-app-parity-we_448991`  
**Date:** 2026-12-22  
**Phase:** INTAKE

---

## Task Description

Пользователь видит в React Native-клиенте (`mobile/`) только формы ввода и текстовую интерпретацию после `POST /api/readings/generate`, тогда как в `webapp/` те же практики показывают карты таро, камни рун, числовые/лунные/зодиакальные визуалы и каталогные иллюстрации. Нужно объяснить причину и зафиксировать полное решение (не hotfix) в рамках M7.

---

## Context

- Канонический UI и ассеты: `webapp/`, статика в `webapp/public/tarot/`, `webapp/public/assets/`.
- Mobile W2: единый `PracticeScreen`, поток context → generate → save ([WAVE2_COMPLETE](../react_native_mobile_app_2026-12-21_1500/WAVE2_COMPLETE.md)).
- Сервер уже отдаёт `resultExtras` с `cardId`, `runeId`, `symbol` для части практик (`build-reading-context.ts`).
- INDEX.md: mobile «в разработке», feature-complete для dev по API, без визуальной волны.

---

## Success Criteria

- [ ] Для каждой категории (таро, руны, нумерология, астрология) описано, что именно показывает web и чего нет в mobile.
- [ ] Root cause задокументирован с отсылками к коду.
- [ ] План реализации покрывает данные, URL ассетов, UI-компоненты и «дневные» практики без server context.
- [ ] Критерии приёмки: после реализации пользователь видит те же ключевые визуалы (карты/руны/фазы/знаки), что и на web, при корректном `API_BASE_URL`.
- [ ] Риски (cleartext HTTP, размер бандла, офлайн) перечислены.

---

## Constraints

- Без hotfix: единая стратегия ассетов и переиспользование доменной логики webapp, не дублирование колоды в mobile вручную.
- React Native CLI (`mobile/`), не Expo managed; не shadcn.
- Пользователь ограничивает shell без явного разрешения — реализация кода отдельным шагом после утверждения плана.
- Документация в `docs/tasks/`.

---

## Open Questions

1. Приоритет анимаций (flip/framer) vs статичные картинки в v1 mobile?
2. Бандлить критичные ассеты в APK vs только CDN/API origin?
3. Нужен ли отдельный `GET /api/media/manifest` или достаточно `resolveMediaUrl(path)` на клиенте + расширение `resultExtras`?

---

## Definition of Done (Intake)

- [x] Задача сформулирована
- [x] Контекст описан
- [x] Критерии успеха определены
- [x] Открытые вопросы зафиксированы

**Status:** INTAKE COMPLETE — переход к DISCOVERY