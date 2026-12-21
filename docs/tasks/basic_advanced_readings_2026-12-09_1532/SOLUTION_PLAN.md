# Solution Plan

1. Схема Prisma + `PublicUser.subscriptionPlan`.
2. `access-tier.ts` и интеграция в store/API practices.
3. UI лендинга: split categories + blur gate.
4. `SubscriptionUpsellModal` + i18n.
5. Practice picker → `requestDirectReading` (единые правила).
6. Документация и CYCLE_REGISTRY.

## Проверка
- Гость: general / yes-no / celtic открываются.
- Гость: blur на продвинутых, CTA на pricing.
- FREE user + `tarot-relationship` → upsell modal.
- PLUS user в БД: blur снят, relationship открывается, кредит не уменьшается.