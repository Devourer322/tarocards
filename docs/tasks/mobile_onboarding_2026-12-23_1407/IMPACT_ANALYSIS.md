# IMPACT_ANALYSIS

| Зона | Риск | Митигация |
|------|------|-----------|
| Существующие mobile-пользователи | Повторный онбординг при `onboardingCompletedAt = null` | SQL backfill в IMPLEMENTATION_REPORT для пользователей с `birth_date` |
| Web / NextAuth | Новые поля в `PublicUser` только read; web profile не ломается | Поля optional |
| Google merge guest | Имя из Google после онбординга | Онбординг до входа в Google или перезапись username только если «Гость …» — уже в `authenticateGoogleForMobile` |
| Миграция Prisma | Требует `prisma migrate` на сервере | Документировать команду |
| `tarot-daily` + cardId | Меняет контракт context API | Обратно совместимо: без `cardId` — как раньше |
| Premium UX | Онбординг даёт одну карту дня бесплатно | Только в wizard; каталог по-прежнему premium |