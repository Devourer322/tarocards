# IMPACT_ANALYSIS — mobile

**Phase:** IMPACT  
**Date:** 2026-12-21

---

## Затрагиваемые области

| Область | Изменение | Риск регрессии |
|---------|-----------|----------------|
| `webapp/src/lib/auth/session.ts` | Новый путь auth (Bearer) | 🟡 Средний — web должен остаться на cookies |
| `webapp/src/app/api/**` | Передача `request` в session helper | 🟡 |
| `prisma/schema.prisma` | Опционально `MobileRefreshToken` | 🟢 Миграция additive |
| Корневой `package.json` | Скрипты mobile | 🟢 |
| `.gitignore` | Android/iOS артефакты | 🟢 |
| `INDEX.md`, `MASTER_REFERENCE.md` | Документация | 🟢 |
| **Новый** `mobile/` | Весь RN проект | 🟢 Изолирован |

**Не затрагивается:** legacy `src/`, GitHub Pages static export (mobile не в CI Pages).

---

## Web regression matrix

| Сценарий | Ожидание |
|----------|----------|
| Google login в браузере | Без изменений |
| Telegram Mini App | Без изменений |
| `GET /api/users/me` без Bearer, с cookie | 200 |
| `POST /api/readings/generate` без токена | 401 |
| Случайный невалидный Bearer | 401, не падение сервера |

---

## Безопасность

| Тема | Митигация |
|------|-----------|
| JWT theft на устройстве | Keychain, короткий TTL access, rotation refresh |
| Google idToken replay | Одноразовая проверка aud/iss/exp на сервере |
| Cleartext HTTP в dev | Только debug build |
| CORS | Mobile не использует CORS; web CORS не меняем |

---

## Производительность

- Дополнительная нагрузка: JWT verify на каждый API call — negligible vs AI/DB.
- Размер репозитория: + native проекты; не коммитить build artifacts.

---

## Команда / процессы

- Нужны Android SDK на машинах разработчиков.
- Code review: отдельно web auth и mobile UI.

---

**Status:** IMPACT COMPLETE