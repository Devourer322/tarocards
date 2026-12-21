# RISK_MITIGATION

| Риск | Уровень | Митигация |
|------|---------|-----------|
| Пользователи не найдут полную историю | 🟡 | Явная кнопка «Вся история», пункт nav History без изменений |
| Перегруз виджетами | 🟡 | Волна 1: не больше 5 блоков на main + 4 в rail |
| Пустой профиль (0 practices) | 🟢 | Empty state в recommendation + onboarding copy |
| Несогласованность premium CTA | 🟡 | Использовать те же `setSubscriptionUpsellModalOpen` / `/#pricing` |
| Дублирование API calls | 🟢 | Один fetch на странице; History page отдельно |
| Sticky rail на коротком viewport | 🟢 | `overflow-y-auto` на rail, не на всей странице |
| i18n пропуски | 🟡 | Чеклист en/ru в PR |
| Scope creep (settings, PATCH user) | 🔴 | Вынести в волну 2; зафиксировать в task README |

🔴 **Не начинать** натальную карту / чат в рамках этой задачи — только ЛК-хаб.