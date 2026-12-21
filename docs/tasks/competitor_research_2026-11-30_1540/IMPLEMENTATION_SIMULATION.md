# IMPLEMENTATION_SIMULATION — мысленный прогон волны 1

**Дата:** 2026-11-30  
**Сценарий:** пользователь с Google auth, первый визит.

---

## Шаг 0 — Текущее состояние

1. Открывает `/`, выбирает «Карта дня» → расклад без birth data.
2. `astro-natal` требует ввода в форме сеанса (не сохраняется в профиле глобально — проверить в UI; gap подтверждён как продуктовый).

---

## Шаг 1 — Birth profile (симуляция)

1. После первого сохранённого расклада — мягкий CTA: «Сохрани дату рождения для персональных прогнозов».
2. `/profile`: поля birthDate, birthTime (optional), city → geocode → lat/lon/timezone.
3. API `PATCH /api/users/me` расширяется или `POST /api/birth-profiles`.
4. **Проверка:** пользователь без времени — флаг `approximateMoon: true` в астрологических ответах.

---

## Шаг 2 — Personal day + transit (симуляция)

1. Утром пользователь открывает «День арканы» (новый hub):
   - Карта дня (existing API).
   - Personal day number из profile.
   - 3 транзита (новый calculator) + короткий AI paragraph (один вызов).
2. Один `Practice` типа `DAILY_BRIEFING` или три связанных ID с общим `correlationId` в meta.

**Неизвестное:** timezone пользователя — брать из профиля или browser.

---

## Шаг 3 — Share + follow-up

1. На `/history/[id]` кнопки «Скачать текст» / «Поделиться».
2. Follow-up: textarea → `POST .../follow-up` → append к practice или child records.

**Edge:** follow-up на устаревшую модель OpenAI — хранить `promptVersion` в practice.

---

## Шаг 4 — Валидация успеха (метрики)

| Метрика | Цель (гипотеза) |
|---------|-----------------|
| % users with birth profile | >30% за 60 дней |
| DAU daily tarot + briefing | +20% к DAU tarot-daily |
| Share clicks / saves | измерять, baseline 0 |
| Follow-up per reading | <0.5 avg (контроль cost) |

---

## Отклонённые в симуляции пути

- Сразу SVG wheel — блокирует mobile release; отложено на P1.
- Синастрия без invite flow — нужен второй человек; позже «пригласить партнёра» с privacy.