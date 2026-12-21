# RISK_MITIGATION

**Дата:** 2026-11-30

| Риск | Серьёзность | Митигация |
|------|-------------|-----------|
| Неточные транзиты / дома без Swiss Ephemeris | 🔴 | Библиотека с тестами против эталона; дисклеймер «не замена астрологу» |
| Рост расходов OpenAI (follow-up, briefing) | 🟡 | Лимиты per user/day; кэш транзит-текста на дату |
| Юридические claim «100% accurate» | 🟡 | Копирайт как у Astrolisa: insights, not predictions |
| GDPR / хранение birth data | 🟡 | Явное согласие, удаление в profile, минимизация полей |
| Копирование Co–Star social без moderation | 🟢 | Не брать в scope |
| Scope creep (63 типа карт) | 🔴 | Roadmap волнами P0→P1; отказ от electional в v1 |
| Регрессия истории при новых result types | 🟡 | Версионирование JSON result + миграции read-only |
| SEO thin content при angel numbers | 🟢 | Только качественные статьи, не 1000 auto pages |

## Критические предпосылки перед кодом P0

1. ADR в `CYCLE_REGISTRY.md`: выбор ephemeris library.
2. Отдельный M7 feature-цикл на `birth-profile` (не hotfix в profile page).
3. Playwright: сценарий daily briefing + history share.