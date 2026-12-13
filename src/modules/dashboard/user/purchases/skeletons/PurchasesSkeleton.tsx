import { BaseSkeleton } from "@/components/rest-os-ui/placeholder/skeletons/BaseSkeleton";

export function PurchasesSkeleton() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl bg-white p-4 shadow-sm shadow-zinc-900/[0.035] dark:bg-zinc-900/60 dark:shadow-black/15"
          >
            <BaseSkeleton className="h-3 w-16" />
            <BaseSkeleton className="mt-3 h-6 w-20" />
          </div>
        ))}
      </div>
      <div className="space-y-2 rounded-2xl bg-white p-3 shadow-sm shadow-zinc-900/[0.035] dark:bg-zinc-900/60 dark:shadow-black/15">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 rounded-xl px-3 py-3">
            <BaseSkeleton className="h-10 w-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <BaseSkeleton className="h-3.5 w-40" />
              <BaseSkeleton className="h-3 w-24" />
            </div>
            <BaseSkeleton className="h-3.5 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}
