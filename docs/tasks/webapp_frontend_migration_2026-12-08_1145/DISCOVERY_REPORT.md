# DISCOVERY_REPORT — legacy vs webapp

**Date:** 2026-12-08  
**Метод:** обход `src/`, `webapp/src/`, `INDEX.md`, API routes.

---

## 1. Legacy (корень `arcana/`, package `app`)

### Маршруты UI

| Path | Роль |
|------|------|
| `/` | Лендинг + все расклады в overlay (Hero → PracticePicker → *Reading) |
| `/profile` | Профиль (CSR) |
| `/history` | Список практик |
| `/my-readings` | Альтернативный список |
| `/history/[id]` | Деталь + реплей tarot-daily |

### API

| Endpoint | Назначение |
|----------|------------|
| `POST /api/readings/generate` | AI по `readingId` + context |
| `POST /api/readings/tarot-daily` | Карта дня (auth) |
| `GET/POST /api/practices` | Список / сохранение |
| `GET /api/practices/[id]` | Одна практика |
| `GET /api/users/me` | Текущий пользователь |
| `/api/auth/*` | NextAuth (Google, Telegram) |

### Практики (19 wired)

Источник: `src/components/ui/PracticePickerModal.tsx` → `AVAILABLE_READING_IDS`.

**Таро:** tarot-daily, tarot-three, tarot-yes-no, tarot-relationship, tarot-celtic  
**Нумерология:** num-daily … num-compatibility (5)  
**Астрология:** astro-today … astro-natal (6)  
**Руны:** rune-daily, rune-three, rune-question  

`rune-five` в каталоге `practices.ts`, но **не подключена**.

### Клиентский стек legacy

- zustand (`src/store/user.ts`) — auth modal, limit modal, post-login flow  
- framer-motion — карты, overlay  
- `usePersistPractice`, `useAiReadingText`, `useReadingPreparation`  
- Ассеты таро: `public/tarot/*.jpg` (78 + рубашка)

### Auth / лимиты

- `availablePractice` default 2 (Prisma)  
- Сохранение практики списывает 1  
- Telegram + Google (`docs/features/*`)

---

## 2. webapp (`webapp/`, package `web`)

### Маршруты (факт)

| Path | Содержание |
|------|------------|
| `/` | Лендинг (Hero, Readings, Pricing, FAQ…) |
| `/horoscope` | Китайский гороскоп (каталог flip-карт) |
| `/astrology` | 12 знаков (статический каталог) |
| `/numerology` | Числа 1–9 + master (статический каталог) |
| `/runes` | 24 руны (статический каталог) |

**Нет:** `/reading/*`, `/sign-in`, `/profile`, `/history`, API routes, prisma, auth.

### Навигация и CTA

- `site-nav.ts` — EN labels  
- Header: `Get Started` → `/reading/general`, `Sign In` → `/sign-in` (**404 сегодня**)  
- `landing-data.ts` — десятки ссылок `/reading/<slug>` под клон aitarot.pro (не совпадают с arcana `readingId`)

### Стек webapp

- Next **15.5.9**, React 19, Tailwind **3.4**  
- lucide-react, локальные шрифты + `@fontsource`  
- Playwright visual tests  
- Ассеты: `public/assets/` (CDN sync), **не** `public/tarot/`

### Зависимости (отсутствуют vs legacy)

| Пакет | Legacy | webapp |
|-------|--------|--------|
| next-auth | ✅ | ❌ |
| framer-motion | ✅ | ❌ |
| zustand | ✅ | ❌ |
| openai / prisma | server only | ❌ |

---

## 3. Разрыв (gap)

```mermaid
flowchart LR
  subgraph webapp_now [webapp сейчас]
    L[Landing EN]
    C[Static catalogs]
  end
  subgraph legacy_now [корень app]
    P[19 practices UI]
    A[API + DB + AI]
  end
  L -.->|broken links| X[/reading/*]
  C -.->|no API| A
  P --> A
```

| Область | Legacy | webapp | Gap |
|---------|--------|--------|-----|
| Интерактивные расклады | ✅ | ❌ | **полный перенос UI + hooks** |
| Auth | ✅ | заглушка link | **NextAuth client + session** |
| История | ✅ | ❌ | **новые страницы** |
| AI | server | — | **fetch к существующему API** |
| Таро JPEG | `public/tarot` | другие ассеты | **скопировать или CDN** |
| SEO | RU SSG + JSON-LD | EN landing | **политика локали** |
| Китайский гороскоп | ❌ | ✅ только в webapp | вне scope parity или новая практика |

---

## 4. Дублирование данных

| Данные | Legacy | webapp |
|--------|--------|--------|
| Таро колода | `src/lib/tarot/*` | нет |
| Руны | `src/lib/runes/*` | `runes-data.ts` (справочник UI) |
| Знаки | астрология readings | `astrology-data.ts` |
| Числа | нумерология readings | `numerology-data.ts` |

Справочники webapp — **декоративные каталоги**, не связаны с `readingId` и AI.

---

## 5. Вывод discovery

Миграция — это **не** «скопировать компоненты 1:1», а:

1. Зафиксировать **backend как источник истины** (API + lib для draw/validation).  
2. Построить в webapp **слой интеграции** (session, API client, practice orchestration).  
3. **Перерисовать** 19 flow под дизайн-систему webapp (или адаптировать legacy overlay под новый shell).  
4. Решить **origin/cookie** до любого auth-теста.  
5. Согласовать **каталог раскладов** на лендинге с реальными `practiceId`.

**Status:** DISCOVERY COMPLETE