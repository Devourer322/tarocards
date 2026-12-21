# IMPLEMENTATION_SIMULATION

**Date:** 2026-12-08  
Когнитивная репетиция волны 0–2.

---

## Сценарий A: Dev, первый login

1. Dev поднимает backend `:3001`, webapp `:3000`.  
2. `next.config` rewrites `/api/users/me` → backend.  
3. Пользователь жмёт Sign In → `signIn('google')` → `/api/auth/signin/google` на том же host `:3000` → rewrite → backend.  
4. Callback cookie `Set-Cookie` для host `:3000` — **должен** быть выставлен через proxy (проверить `AUTH_URL` / `NEXTAUTH_URL` = public origin webapp).

**Риск:** если `AUTH_URL` указывает на 3001, cookie на wrong host → **mitigation:** env только public URL webapp.

---

## Сценарий B: Карта дня

1. User authenticated, `availablePractice > 0`.  
2. CTA на лендинге → `requestPracticeAccess('tarot')` → picker → `tarot-daily`.  
3. Client `drawDailyCard()` из shared core.  
4. Overlay: flip animation (framer).  
5. `POST /api/readings/generate` с `{ cardId }` или tarot-daily route.  
6. Typewriter text.  
7. `POST /api/practices` с `buildTarotDailyResult`.  
8. `availablePractice` decrement в ответе → store update.

**Unknown:** overlay vs route `/reading/tarot-daily` — рекомендация **route-based** для шаринга URL и проще history, overlay для быстрого MVP волны 2.0.

---

## Сценарий C: История replay

1. `GET /api/practices` → list.  
2. Open `/history/[id]` → `GET /api/practices/[id]`.  
3. `isTarotDailyResult` → render replay without new AI call.

---

## Сценарий D: Лимит

1. `availablePractice === 0`.  
2. `requestPracticeAccess` → `PracticeLimitModal` (webapp styling).  
3. No POST practices → 403/PracticeLimitError if forced.

---

## Сценарий E: Cutover prod

1. Ingress: path `/api` → backend k8s service.  
2. webapp static/SSR service на `/`.  
3. Корневой marketing app выключен.  
4. Monitor 401 rate on `/api/readings/generate`.

---

## Чеклист «готово к кодингу волны 0»

- [ ] Подтверждён единый public URL  
- [ ] AUTH env согласован с webapp origin  
- [ ] Решение overlay vs dedicated routes для readings  
- [ ] RU vs EN для UI strings

**Status:** SIMULATION COMPLETE