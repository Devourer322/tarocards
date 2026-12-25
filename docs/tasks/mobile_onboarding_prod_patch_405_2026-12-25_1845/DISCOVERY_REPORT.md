# Discovery: онбординг mobile зависает на шаге «дата рождения»

**Симптом:** «Далее» → индикатор загрузки, шаг не меняется.  
**Клиент:** `com.arcana.app` → `PATCH /api/users/me` (`OnboardingScreen.goBirthNext`).

## Логи prod (nginx `/var/log/nginx/access.log`)

```
134.236.156.232 ... "PATCH /api/users/me HTTP/2.0" 405 0 "-" "com.arcana.app/1.0"
```

Повторы: 15:33:06, 15:33:10, 15:33:19, 15:33:21, 15:44:40, 15:44:47 (UTC).

Прямой запрос к Next на VPS:

```bash
curl -s -o /dev/null -w '%{http_code}' -X PATCH http://127.0.0.1:3000/api/users/me
# → 405
```

`GET /api/health`, `POST /api/mobile/auth/guest` — **200**.

## Причина

На сервере устаревший артефакт **`/opt/arcana/webapp/src/app/api/users/me/route.ts`** — **только `GET`** (19 строк).  
В репозитории уже есть **`PATCH`** (онбординг: `birthDate`, `birthTimeApprox`, `completeOnboarding`) — см. `webapp/src/app/api/users/me/route.ts`.

Next.js отвечает **405 Method Not Allowed** — тело пустое, клиент не сохраняет профиль, `setStep('name')` не вызывается.

## Не является

- Проблемой даты/времени в payload (запрос не доходит до валидации).
- Падением `arcana-web` (сервис active с 10:19 UTC; ранее был цикл 203/EXEC до фикса ExecStart).

## Исправление

Полный **release** актуального `webapp` на VPS: `scripts/deploy/arkanaru/release.sh` (rsync/git pull кода → `npm run build` → `systemctl restart arcana-web`).

После деплоя: `PATCH` без Bearer → **401** (не 405); с гостевым JWT → **200** + `{ user: { birthDate, ... } }`.