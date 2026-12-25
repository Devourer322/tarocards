# RISK_MITIGATION

| Уровень | Риск | Митигация | Статус |
|---------|------|-----------|--------|
| 🟡 | Миграция не применена → runtime ошибка Prisma | CHECKLIST в IMPLEMENTATION_REPORT | Открыто до migrate |
| 🟢 | Дублирование zodiac/destiny | Явный комментарий sync с webapp | Принято |
| 🟢 | Расхождение cardId и assets | Выбор только из `ALL_TAROT_CARD_IDS` | Принято |
| 🟡 | Повтор онбординга для старых пользователей | Опциональный SQL backfill | По решению ops |