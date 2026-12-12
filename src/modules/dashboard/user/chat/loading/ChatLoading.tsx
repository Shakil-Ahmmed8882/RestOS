export function ChatLoading() {
  return (
    <div className="grid h-[calc(100dvh-7rem)] min-h-[34rem] grid-cols-1 overflow-hidden rounded-2xl bg-card ring-1 ring-zinc-200/60 dark:ring-white/[0.04] md:grid-cols-[17rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)_18rem]">
      <div className="hidden space-y-4 p-5 md:block">
        <div className="h-8 w-28 animate-pulse rounded-lg bg-silk" />
        <div className="h-10 animate-pulse rounded-xl bg-silk" />
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="flex gap-3 rounded-xl p-3">
            <div className="h-10 w-10 animate-pulse rounded-full bg-primary/10" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-3 w-2/3 animate-pulse rounded bg-silk" />
              <div className="h-3 w-full animate-pulse rounded bg-silk" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-col p-5">
        <div className="flex items-center gap-3 pb-5">
          <div className="h-10 w-10 animate-pulse rounded-full bg-primary/10" />
          <div className="space-y-2">
            <div className="h-4 w-24 animate-pulse rounded bg-silk" />
            <div className="h-3 w-36 animate-pulse rounded bg-silk" />
          </div>
        </div>
        <div className="flex-1 space-y-4 py-8">
          <div className="h-12 w-3/5 animate-pulse rounded-2xl bg-silk" />
          <div className="ml-auto h-10 w-2/5 animate-pulse rounded-2xl bg-primary/10" />
          <div className="h-14 w-2/3 animate-pulse rounded-2xl bg-silk" />
        </div>
        <div className="h-11 animate-pulse rounded-full bg-silk" />
      </div>
      <div className="hidden space-y-4 p-5 xl:block">
        <div className="h-3 w-16 animate-pulse rounded bg-silk" />
        <div className="h-5 w-28 animate-pulse rounded bg-silk" />
        <div className="h-10 animate-pulse rounded-xl bg-silk" />
        <div className="h-10 animate-pulse rounded-xl bg-silk" />
      </div>
    </div>
  );
}
