# Architecture

```mermaid
flowchart LR
  subgraph mobile
    PremiumScreen
    IapService[lib/billing/iap.ts]
  end
  subgraph webapp
    Verify[POST /api/mobile/billing/verify]
    Catalog[GET /api/mobile/billing/catalog]
    StoreVerify[lib/billing/verify-store-purchase.ts]
    DB[(MobileStorePurchase + User)]
  end
  PremiumScreen --> IapService
  IapService -->|purchase| GoogleApple[Play / App Store]
  IapService -->|receipt| Verify
  Verify --> StoreVerify
  StoreVerify --> DB
```

| SKU (пример) | План |
|--------------|------|
| `arcana_plus_monthly` | PLUS |
| `arcana_plus_yearly` | PLUS |
| `arcana_pro_monthly` | PRO |
| `arcana_pro_yearly` | PRO |