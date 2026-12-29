# Discovery Report

## Запрос

Добавить на страницы профиля логику входа через Apple.

## Текущее состояние (2026-12-28)

### Mobile (`mobile/`)

| Элемент | Статус |
|---------|--------|
| `ProfileScreen` | Только кнопка «Войти через Google» для гостя |
| `AuthContext.signInWithGoogle` | Реализован → `POST /api/mobile/auth/google` |
| `signInWithApple` | **Нет** |
| Native Apple SDK | **Не** в `package.json` |
| Xcode capability Sign in with Apple | **Не проверено** в этом цикле (ожидается отсутствие) |
| Bundle ID | `com.arkana` (`ArcanaMobile.xcodeproj`) |

### Webapp (`webapp/`)

| Элемент | Статус |
|---------|--------|
| `/profile` для неавторизованных | Кнопка открывает `AuthModal` |
| `AuthModal` | Только Google (+ dev / Telegram в Mini App) |
| NextAuth | Google; провайдера Apple **нет** |
| Apple billing verify | Есть (`apple-store-auth`, IAP) — **не** identity login |

### Backend

| Элемент | Статус |
|---------|--------|
| `prisma` `User.googleId` | Есть, unique |
| `User.appleId` | **Нет** |
| `POST /api/mobile/auth/google` | Эталон для Apple |
| `authenticateGoogleForMobile` | Merge гостя по Bearer JWT |
| `verifyGoogleIdToken` | Эталон для Apple JWT verify |
| `POST /api/mobile/auth/apple` | **Нет** |

### Регуляторика Apple (4.8)

В iOS-приложении уже предлагается вход через Google. Для App Review на том же UI нужна кнопка **Sign in with Apple** (или подпадающее исключение — для Arkana исключение не применяется).

## Профильные точки UI

1. **Mobile:** `mobile/src/screens/ProfileScreen.tsx` — карточка гостя.
2. **Web:** `webapp/src/app/profile/ProfilePageClient.tsx` → `setAuthModalOpen(true)` → `AuthModal` (не отдельная кнопка Apple на профиле, но тот же пользовательский сценарий «войти с профиля»).

## Вывод

Реализация — **новая вертикаль** (schema + verify + API + RN + UI), не донастройка env. Google на профиле уже задаёт паттерн; Apple — зеркалирование с JWKS Apple и `appleId` в БД.

## Дубликаты

Повторный цикл к [mobile_auth_apple_google_2026-12-23_1705](../mobile_auth_apple_google_2026-12-23_1705/README.md); этот таск фокусируется на **профиле** и актуализирует bundle `com.arkana`.