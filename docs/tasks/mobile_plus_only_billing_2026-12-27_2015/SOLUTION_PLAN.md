# SOLUTION_PLAN

1. `PREMIUM_BADGE` → `Plus`; `PREMIUM_BLOCK` без упоминания Pro.
2. `MOBILE_STORE_PRODUCTS` — 4 продукта Plus, поле `months: 1 | 3 | 6 | 12`.
3. Legacy product id mapping в `planFromMobileStoreProductId`.
4. `PremiumScreen` — список периодов, без Pro.
5. Mobile strings / Profile / `isPremiumLocked` — опора на `requiresPremium` и бейдж Plus.