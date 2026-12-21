# WAVE 1 — отчёт реализации

**Date:** 2026-12-08  
**Gate:** login → (save на волне 2) → history → tarot-daily replay

## Чеклист

| # | Задача | Статус |
|---|--------|--------|
| 1.1 | `/profile` | ✅ |
| 1.2 | `/history`, `/history/[id]` | ✅ |
| 1.3 | `usePersistPractice` + `lib/api/practices.ts` | ✅ (используется с волны 2) |
| 1.4 | Реплей tarot-daily — `TarotDailyReplay` | ✅ |
| 1.5 | `createPrivatePageMetadata` (noindex) | ✅ |

## Файлы

- `webapp/src/lib/tarot/*` — колода для реплея  
- `webapp/src/components/history/PracticeHistoryList.tsx`  
- `webapp/src/components/tarot/TarotDailyReplay.tsx`  
- Навигация: History / Profile в header  

## Dev note (ECONNREFUSED)

Ошибка `Failed to proxy http://localhost:3001` — **backend не запущен**. В отдельном терминале:

```cmd
cd /d d:\arcana
npm run dev:backend
```

`AUTH_URL` в корневом `.env.local` = `http://localhost:3000`.

## Следующее

Волна 2 — порт интерактивных таро-раскладов + привязка `usePersistPractice`.