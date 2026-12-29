# Risk Mitigation

| Риск | Уровень | Митигация |
|------|---------|-----------|
| Нет Apple Developer / .p8 | 🔴 | Не начинать iOS UI; backend можно разрабатывать с mock-тестами verify |
| `aud` ≠ `com.arkana` | 🔴 | Env `APPLE_BUNDLE_ID`; сверка с `PRODUCT_BUNDLE_IDENTIFIER` |
| Коллизия email Google ↔ Apple | 🟡 | Та же стратегия, что `authenticateGoogleForMobile`; логировать merge; не создавать второго user |
| Hide My Email | 🟡 | Сохранять relay-email; не требовать «настоящий» email |
| Дубликат задачи 2026-12-23 | 🟢 | Этот цикл — исполнение; старый README остаётся историей |
| Команды без разрешения пользователя | 🟡 | Миграции, pod, gradle — только после явного «можно выполнять» |
| Web без Apple при iOS с Apple | 🟢 | Допустимо для Store; зафиксировать в INDEX если осознанно |

## Критерии готовности (Definition of Done)

- [ ] На iOS в профиле гостя видны **Google и Apple**
- [ ] Успешный вход выдаёт JWT и снимает гостевой бейдж
- [ ] `POST /api/mobile/auth/apple` покрыт теми же security checks, что Google
- [ ] Миграция применена там, где крутится API
- [ ] IMPLEMENTATION_REPORT.md заполнен