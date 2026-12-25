# Risk mitigation

| Риск | Митигация |
|------|-----------|
| Подделка покупки | Verify только на сервере; dev bypass только при `NODE_ENV=development` + `MOBILE_IAP_DEV_VERIFY=true` |
| Replay transaction | Unique index `platform + transactionId` |
| SKU не настроены в Store | UI показывает ошибку загрузки цен; каталог API возвращает статичные метаданные |
| PRO после PLUS | Сервер выставляет больший tier (PRO > PLUS) |
| Web Creem vs Store | Разные каналы; один `subscriptionPlan` в БД — последняя успешная верификация Store обновляет план |