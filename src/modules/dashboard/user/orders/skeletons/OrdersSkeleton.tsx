import { BaseSkeleton } from "@/components/rest-os-ui/placeholder/skeletons/BaseSkeleton";

export function OrdersSkeleton() {
  return (
    <div className="space-y-5">
      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl bg-white p-4 shadow-sm shadow-zinc-900/[0.035] dark:bg-zinc-900/60 dark:shadow-black/15"
          >
            <div className="flex items-center justify-between">
              <BaseSkeleton className="h-2.5 w-16" />
              <BaseSkeleton className="h-4 w-4 rounded-full" />
            </div>
            <BaseSkeleton className="mt-3 h-7 w-12" />
            <BaseSkeleton className="mt-1.5 h-2.5 w-20" />
          </div>
        ))}
      </div>

      {/* Tab bar */}
      <div className="flex gap-2 border-b border-zinc-100 pb-0 dark:border-white/[0.04]">
        {Array.from({ length: 4 }).map((_, i) => (
          <BaseSkeleton key={i} className="h-8 w-24 rounded-full" />
        ))}
      </div>

      {/* Search + filter bar */}
      <div className="flex items-center gap-3">
        <BaseSkeleton className="h-9 flex-1 rounded-xl" />
        <BaseSkeleton className="h-9 w-28 rounded-xl" />
      </div>

      {/* Table rows */}
      <div className="overflow-hidden rounded-2xl shadow-sm shadow-zinc-900/[0.035] dark:shadow-black/15">
        <div className="border-b border-zinc-100 bg-zinc-50 px-5 py-3 dark:border-white/[0.04] dark:bg-zinc-900/40">
          <div className="flex gap-6">
            {[160, 40, 80, 80, 70, 70, 80].map((w, i) => (
              <BaseSkeleton key={i} className="h-3" style={{ width: w }} />
            ))}
          </div>
        </div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-6 border-b border-zinc-100 px-5 py-4 last:border-0 dark:border-white/[0.04]"
          >
            <div className="flex items-center gap-3" style={{ width: 160 }}>
              <BaseSkeleton className="h-10 w-10 shrink-0 rounded-xl" />
              <BaseSkeleton className="h-3.5 w-24" />
            </div>
            <BaseSkeleton className="h-3 w-8" />
            <BaseSkeleton className="h-3 w-16" />
            <BaseSkeleton className="h-3 w-16" />
            <BaseSkeleton className="h-5 w-16 rounded-full" />
            <BaseSkeleton className="h-3 w-16" />
            <BaseSkeleton className="h-3 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}
