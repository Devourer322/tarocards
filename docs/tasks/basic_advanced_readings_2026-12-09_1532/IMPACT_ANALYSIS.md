# Impact Analysis

| Область | Влияние |
|---------|---------|
| Лендинг Readings | Изменён layout и копирайт subtitle |
| Auth/session | Новое поле в JWT/session |
| Сохранение практик | Basic не тратят кредит; Plus/Pro безлимит |
| Picker практик | Те же gate, что и прямой старт |
| Smoke tests | Могут требовать обновления, если завязаны на auth для tarot-three |

Регрессия: numerology/astrology/runes — tier `standard`, поведение как раньше (вход + кредит).