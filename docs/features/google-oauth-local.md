# Google OAuth — локальная настройка (webapp)

Файл env: **`webapp/.env.local`** (не корневой шаблон без значений).

---

## 1. Google Cloud Console

1. Откройте [Google Cloud Console](https://console.cloud.google.com/).
2. Создайте проект или выберите существующий.
3. **APIs & Services → OAuth consent screen**
   - User type: **External** (для личного теста).
   - Заполните App name, support email.
   - **Test users** — добавьте **ваш** Gmail (пока приложение в статусе Testing).
4. **APIs & Services → Credentials → Create Credentials → OAuth client ID**

### OAuth client ID — поля формы

| Поле | Значение |
|------|----------|
| Application type | **Web application** |
| Name | Любое (например `Arcana local`) |

**Authorized JavaScript origins** (кнопка Add URI):

```
http://localhost:3000
```

Если Next запускается на **3001**, добавьте ещё:

```
http://localhost:3001
```

**Authorized redirect URIs** (Add URI):

```
http://localhost:3000/api/auth/callback/google
```

Для порта 3001:

```
http://localhost:3001/api/auth/callback/google
```

5. **Create** → скопируйте **Client ID** и **Client secret**.

Изменения могут применяться от 5 минут до нескольких часов (обычно сразу на localhost).

---

## 2. `webapp/.env.local`

```env
AUTH_SECRET=длинная_случайная_строка
AUTH_GOOGLE_ID=xxxxx.apps.googleusercontent.com
AUTH_GOOGLE_SECRET=GOCSPX-xxxxx
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/arcana
AUTH_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
OPENAI_API_KEY=...
```

`AUTH_SECRET` (PowerShell):

```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

Или Node:

```cmd
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

**Важно:** `AUTH_URL` и redirect URI в Google должны совпадать с **фактическим** портом (`next dev` в логе).

---

## 3. База данных

Без рабочего `DATABASE_URL` OAuth и dev login **не создают пользователя** — в логе Prisma `Authentication failed`, `/api/users/me` вернёт 401.

### Вариант A: Docker (рекомендуется)

```cmd
cd /d d:\arcana
docker compose up -d postgres
```

В `webapp/.env.local`:

```env
DATABASE_URL=postgresql://arcana:arcana@127.0.0.1:5433/arcana
```

### Схема в БД

```cmd
cd /d d:\arcana\webapp
npm run db:push
```

`db:push` подхватывает `DATABASE_URL` из **`webapp/.env.local`** (не из пустого шаблона и не из корневого `.env`).

Проверка: http://localhost:3000/api/health — поле `"database": "ok"`. Если `"unreachable"` и `databaseHint` про Authentication failed при **запущенном** контейнере:

1. Остановите `npm run dev` полностью и запустите снова (Prisma в dev кэширует старый `DATABASE_URL`).
2. Убедитесь, что в `DATABASE_URL` те же user/password, что в `docker-compose.yml` (`arcana` / `arcana`).
3. Если том создавался с другими паролями: `docker compose down -v`, затем снова `up -d postgres` (данные в томе удалятся).
4. На Windows в `docker-compose.yml` по умолчанию **5433:5432** — в `.env.local` укажите `@127.0.0.1:5433`, не 5432. Проверка: `cd webapp && npm run db:check`.

---

## 4. Запуск и проверка

```cmd
cd /d d:\arcana
npm run dev
```

- Браузер: http://localhost:3000 (или порт из лога).
- Откройте http://localhost:3000/api/auth/providers — в JSON должен быть `google`.
- Get Started → **Войти через Google** → аккаунт из Test users.

---

## 5. Dev-вход без Google (только локально)

Если OAuth ещё не готов, но нужен PostgreSQL:

```env
AUTH_DEV_LOGIN=true
NEXT_PUBLIC_AUTH_DEV_LOGIN=true
AUTH_SECRET=любой_секрет_32_символа
DATABASE_URL=...
```

Перезапустите `npm run dev`. В модалке появится кнопка **«Войти как тестовый пользователь (dev)»** — создаётся пользователь в БД без Google.

**Никогда не включайте** `AUTH_DEV_LOGIN` в production.

Проверка Plus/Pro на аккаунте **Dev Tester** (после хотя бы одного dev-входа):

```bash
cd webapp
npm run db:dev-premium
```

Другой план: `node scripts/set-dev-subscription.mjs PLUS` или `FREE`. Обновите страницу — сессия подтягивает `subscription_plan` из PostgreSQL.

См. также: [auth-environment.md](./auth-environment.md).

---

## 6. Типичные ошибки

| Симптом | Причина |
|---------|---------|
| `MissingSecret` / 500 на `/api/auth/session` | Нет `AUTH_SECRET` в **webapp/.env.local** или не перезапущен `npm run dev` |
| `Server error` после Google | Часто нет БД или неверный `AUTH_GOOGLE_ID` (должен быть из Console, вид `123….apps.googleusercontent.com`) |
| Dev login: callback 200, но вы не «вошли» | `DATABASE_URL` остался шаблоном `USER:PASSWORD` — см. §3 |
| `ClientFetchError: server configuration` | Те же env/secret; откройте лог терминала `[auth]` |

Секреты из чата или скриншотов лучше **сменить** (`AUTH_SECRET`, новый Client secret в Google).