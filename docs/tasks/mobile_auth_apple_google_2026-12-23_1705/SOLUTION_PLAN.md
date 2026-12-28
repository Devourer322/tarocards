# Solution plan — что нужно сделать

## A. Google (донастройка, без нового кода в идеале)

### A1. Google Cloud Console

Один проект, **три** OAuth client (минимум для mobile Android):

| Тип | Зачем | Поля |
|-----|-------|------|
| **Web application** | Сайт + `webClientId` для Android Google Sign-In | Origins + redirect как в [google-oauth-local.md](../../../features/google-oauth-local.md) |
| **Android** | idToken с `aud` = Android client id | Package: `com.arkana.app`, SHA-1 **debug** и **release** |
| **iOS** (если Google на iPhone) | iOS Google Sign-In | Bundle ID: `com.arkana.app` |

SHA-1 debug (Windows, из `mobile/android`):

```cmd
cd /d d:\arcana\mobile\android
gradlew.bat signingReport
```

Скопировать `SHA1` из `Variant: debug` → Credentials → Android client.

### A2. `webapp/.env.local`

```env
AUTH_GOOGLE_ID=123456789-xxxx.apps.googleusercontent.com
AUTH_GOOGLE_SECRET=GOCSPX-...
# Audience для idToken с телефона (Android client id, НЕ web id):
AUTH_GOOGLE_ANDROID_CLIENT_ID=123456789-yyyy.apps.googleusercontent.com
AUTH_SECRET=...
DATABASE_URL=...
MOBILE_AUTH_ENABLED=true
MOBILE_JWT_SECRET=...   # если ещё не задан — отдельный секрет для JWT mobile
AUTH_URL=http://localhost:3000
```

**Не** класть `AUTH_SECRET` в `AUTH_GOOGLE_ID` (ваш текущий warning в логе).

### A3. `mobile/.env`

```env
API_BASE_URL=http://127.0.0.1:3000
# Тот же Web client id, что AUTH_GOOGLE_ID:
GOOGLE_WEB_CLIENT_ID=123456789-xxxx.apps.googleusercontent.com
# iOS (OAuth client типа iOS, bundle com.arkana.app):
GOOGLE_IOS_CLIENT_ID=123456789-zzzz.apps.googleusercontent.com
```

На iOS `GoogleSignin.configure()` вызывается только перед входом через Google (не при старте), чтобы гостевой режим работал без plist.

После правки: пересборка JS-бандла / APK, `adb reverse` для USB.

### A4. Проверка

1. `GET /api/auth/providers` — google в JSON.
2. Профиль в приложении → Google → в логе webapp `POST /api/mobile/auth/google 200`.
3. Если 401 Invalid token — несовпадение `aud`: добавьте Android client id в `AUTH_GOOGLE_ANDROID_CLIENT_ID`.

---

## B. Sign in with Apple (новая разработка)

### B1. Учётки и деньги

- **Apple Developer Program** (оплачиваемая организация/физлицо).
- Mac + Xcode для iOS-сборки и capability.

### B2. developer.apple.com

1. **Identifiers → App ID** `com.arkana.app` → включить **Sign In with Apple**.
2. **Keys** → новый ключ с Sign In with Apple → скачать `.p8` (один раз), записать **Key ID**.
3. **Identifiers → Services ID** (для web NextAuth, если нужен вход на сайте):
   - Service ID, domain + return URL вида `https://your-domain/api/auth/callback/apple`.
4. Запомнить **Team ID**.

### B3. Env webapp (после реализации кода)

```env
AUTH_APPLE_ID=com.arcana.service          # Services ID (web)
AUTH_APPLE_SECRET=...                     # client secret из .p8 (генерируется периодически для NextAuth)
# Для verify mobile identity token:
APPLE_BUNDLE_ID=com.arkana.app
APPLE_TEAM_ID=XXXXXXXXXX
APPLE_KEY_ID=XXXXXXXXXX
APPLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
```

Для **только mobile native** достаточно verify JWT от Apple с `aud` = bundle id; Service ID + NextAuth — если нужен тот же Apple на webapp.

### B4. Код (оценка задачи реализации)

1. Prisma migrate + `appleId`.
2. `verify-apple-id-token.ts` + `POST /api/mobile/auth/apple` (зеркало google route).
3. `loginWithAppleIdentityToken` в `mobile/src/api/client.ts`.
4. `@invertase/react-native-apple-authentication` + Pod install.
5. Xcode: Target → Signing & Capabilities → **Sign In with Apple**.
6. `AuthContext.signInWithApple`, кнопка в `ProfileScreen` (на Android скрыть или не показывать).
7. Опционально: NextAuth Apple provider для браузера.

### B5. Поведение аккаунтов

- Тот же merge гостя, что у Google (`Authorization: Bearer` текущей сессии).
- Apple может скрыть email (`privaterelay@icloud.com`) — хранить как обычный email, не требовать повторного ввода.
- Связка Google + Apple на одного пользователя — по email (как уже для Google merge), осторожно с коллизиями.

---

## C. Рекомендуемый порядок работ

1. **Сначала Google** — только Console + env, проверка на Android (быстрый win).
2. **Затем Apple backend** — schema + verify + `/api/mobile/auth/apple`.
3. **Затем iOS UI** + TestFlight.
4. **Потом** Apple на web (NextAuth), если нужен паритет с сайтом.

---

## D. Что нужно от вас до старта кодинга Apple

- [ ] Есть ли активная подписка Apple Developer?
- [ ] Нужен ли Apple **только в mobile** или и на **webapp**?
- [ ] Продакшен-домен для OAuth redirect (Apple/Google не любят чистый localhost в production).
- [ ] Release keystore SHA-1 для Google (если уже планируете Play Internal Testing).