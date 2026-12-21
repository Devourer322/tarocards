# RISK_MITIGATION — Telegram Mini App

| # | Риск | Уровень | Митигация |
|---|------|---------|-----------|
| R1 | Подделка initData | 🔴 Critical | Только server HMAC; не доверять `initDataUnsafe` |
| R2 | Утечка `TELEGRAM_BOT_TOKEN` | 🔴 Critical | Только server env; не `NEXT_PUBLIC_*` |
| R3 | Два аккаунта на одного человека | 🟡 Major | Документировать; MVP без merge; позже link-flow |
| R4 | Google OAuth в WebView | 🟡 Major | Скрыть Google в TMA; только TG auth |
| R5 | Нет HTTPS / неверный domain в BotFather | 🟡 Major | Чеклист деплоя в feature doc |
| R6 | Регрессия Google auth при правках callbacks | 🟡 Major | Раздельные ветки `account?.provider`; тест signIn Google |
| R7 | Replay старых initData | 🟢 Minor | `auth_date` + короткий TTL |
| R8 | Telegram меняет WebApp API | 🟢 Minor | Тонкая обёртка; фиксировать версию SDK в package.json |

## Rollback

- Feature flag `TELEGRAM_MINI_APP_ENABLED=false` — не регистрировать provider/route, не монтировать provider
- BotFather: отключить Web App URL

## Pre-implementation gates

- [ ] Подтверждён staging/production URL
- [ ] Решение по дубликатам аккаунтов (принято: параллельные записи в MVP)
- [ ] `existing_system_analysis` — выполнен (DISCOVERY)
- [ ] Context7 проверка выбранной библиотеки initData