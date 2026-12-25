# Solution plan

## Store consoles

### Google Play
- Package: `com.arcana.app`
- Products: **subscriptions**, IDs = SKU из каталога
- License testers для sandbox

### Apple
- Bundle ID: `com.arcana.app`
- Auto-Renewable Subscriptions в той же группе
- Product IDs **совпадают** с Android (удобно) или задать mapping в каталоге

## Env (webapp `.env.local`)

| Переменная | Назначение |
|------------|------------|
| `GOOGLE_PLAY_PACKAGE_NAME` | `com.arcana.app` |
| `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` | JSON service account (Play Android Developer API) |
| `APPLE_BUNDLE_ID` | `com.arcana.app` |
| `APPLE_ISSUER_ID` | App Store Connect API |
| `APPLE_KEY_ID` | Key ID |
| `APPLE_PRIVATE_KEY` | `.p8` contents with `\n` |
| `MOBILE_IAP_DEV_VERIFY` | `true` только локально — без вызова Google/Apple (не prod) |

## Mobile

- `react-native-iap`: подписки, listeners, `finishTransaction` после успешного verify.
- Экран **Premium** в stack navigator.
- Профиль + upsell → `navigate('Premium')`.

## DB

`MobileStorePurchase` — уникальность `(platform, transactionId)` против повторного зачёта.