export function PageHeaderSkeleton() {
  return (
    <main className="px-6 pt-16 pb-12 md:pt-28">
      <div className="mx-auto max-w-2xl">
        <div className="mb-10 text-center">
          <div className="mx-auto h-4 w-24 animate-pulse rounded bg-gold/15" />
          <div className="mx-auto mt-6 h-10 w-56 animate-pulse rounded-lg bg-gold/10" />
          <div className="mx-auto mt-4 h-5 w-full max-w-md animate-pulse rounded bg-gold/10" />
        </div>
        <div className="mx-auto h-48 max-w-sm animate-pulse rounded-2xl bg-gold/10" />
      </div>
    </main>
  );
}

export function HistoryDetailSkeleton() {
  return (
    <main className="px-6 pt-16 pb-12 md:pt-28">
      <div className="mx-auto h-40 max-w-sm animate-pulse rounded-2xl bg-gold/10" />
    </main>
  );
}