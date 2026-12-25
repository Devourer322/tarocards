# Mobile IAP: Plus / Pro (Google Play + App Store)

**Создано:** 2026-12-23 18:50  
**Статус:** Реализация v1 (экран, react-native-iap, API verify)

## Документы M7

1. [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md)
2. [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md)
3. [SOLUTION_PLAN.md](./SOLUTION_PLAN.md)
4. [RISK_MITIGATION.md](./RISK_MITIGATION.md)
5. [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md)

## Быстрый старт

```cmd
cd /d d:\arcana\webapp
npm run db:push
cd /d d:\arcana\mobile
npm install
```

Создайте подписки в Play Console / App Store Connect с SKU из `webapp/src/lib/billing/mobile-store-catalog.ts`.