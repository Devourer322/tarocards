# IMPLEMENTATION_SIMULATION (вариант A)

## Шаги разработки

1. **`profile/dashboard.ts`**
   - `type ProfileStats = { total; byType; lastPractice; triedTypes: Set }`
   - `deriveProfileStats(practices: PublicPractice[]): ProfileStats`
   - `pickNextRecommendation(stats, user: PublicUser): { titleKey; readingId?; practiceId; reason }`

2. **`ProfilePageClient` refactor**
   - Поднять `fetchPractices` на уровень страницы (или хук `useUserPractices`).
   - Условный layout: `user ? <DashboardLayout /> : <GuestCard />`.
   - Передать `practices` в preview и в stats.

3. **Компоненты**
   - `ProfileDashboardRail.tsx` — sticky, props: user, stats, onQuickAction.
   - `ProfileRecommendationCard.tsx` — один CTA, вызывает `requestDirectReading`.
   - `PracticeHistoryPreview.tsx` — slice(0,5), footer Link `/history`.

4. **i18n**
   - Расширить `Messages.profile` ~15 ключей (plan labels, stats, recommendation templates, viewAllHistory).

5. **Стили**
   - `max-w-6xl mx-auto`, `gap-8 lg:gap-10`.
   - Rail: `hidden lg:block lg:sticky lg:top-28 lg:self-start`.

6. **Валидация**
   - Ручной проход: guest, free с 0 credits, free с историей, PLUS.
   - Playwright visual: desktop + mobile profile (если auth fixture есть).

## Псевдокод layout

```tsx
<main className="container ...">
  <ProfilePageHeader />
  {user ? (
    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="space-y-8">
        <ProfileIdentityRow user={user} />
        <ProfileRecommendationCard {...reco} />
        <PracticeHistoryPreview practices={practices} />
      </div>
      <ProfileDashboardRail user={user} stats={stats} className="..." />
    </div>
  ) : (
    <GuestSignInCard />
  )}
</main>
```

## Open questions для пользователя

1. Утверждаем **вариант A** или хотите tabs (C)?
2. На `/profile` убираем полный список истории в пользу preview?
3. Нужен ли блок «редактировать дату рождения» уже в волне 1 (потребует API)?