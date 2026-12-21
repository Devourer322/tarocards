# Architecture Context

## Ключевые модули
- `webapp/src/lib/readings/access-tier.ts` — tier, gate, complimentary/unlimited.
- `webapp/src/store/user.ts` — `requestDirectReading`, `requestLandingReading`.
- `webapp/src/components/landing/ReadingsSection.tsx` + `AdvancedReadingsBlur.tsx`.
- `webapp/src/lib/db/practices.ts` — не списывать кредит для basic и для Plus/Pro.

## Поток (лендинг)
1. Core cards → `requestLandingReading` → basic → сразу оверлей расклада.
2. Advanced (blur) → клик по карточке заблокирован overlay; CTA `/#pricing`.
3. Plus/Pro user → blur снят, карточки как core.

## Prisma
`User.subscriptionPlan` enum `SubscriptionPlan` default `FREE`.