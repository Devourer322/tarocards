# Задача: ошибка Google auth (MissingSecret)

**Создано:** 2026-11-27 15:31 (UTC+3)

## Диагноз

Терминал: `MissingSecret`, `GET /api/auth/providers 500`.

Файлов `.env*` в репозитории нет (только `.env.example` добавлен).

## Действия в коде

- `.env.example` — шаблон переменных
- `docs/features/auth-environment.md` — инструкция
- `src/lib/auth/ensure-config.ts` — лог недостающих ключей в dev

## Действия пользователя

Заполнить `.env.local` и перезапустить dev.