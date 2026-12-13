import { BaseSkeleton } from "@/components/rest-os-ui/placeholder/skeletons/BaseSkeleton";

export function MyBlogCardSkeleton() {
  return (
    <article className="overflow-hidden rounded-2xl bg-card shadow-sm shadow-zinc-900/[0.035] dark:shadow-black/15">
      <BaseSkeleton className="aspect-[16/10] w-full rounded-none" />
      <div className="space-y-3 p-4">
        <BaseSkeleton className="h-4 w-11/12" />
        <BaseSkeleton className="h-3 w-2/3" />
        <div className="flex items-center justify-between pt-1">
          <BaseSkeleton className="h-3 w-20" />
          <div className="flex items-center gap-1.5">
            <BaseSkeleton className="h-7 w-7 rounded-full" />
            <BaseSkeleton className="h-7 w-7 rounded-full" />
          </div>
        </div>
      </div>
    </article>
  );
}

export function MyBlogsGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="rounded-2xl bg-card p-3 shadow-sm shadow-zinc-900/[0.025] dark:shadow-black/10">
      <div className="rounded-xl bg-silk-with-hover p-2 sm:p-3">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {Array.from({ length: count }).map((_, i) => (
            <MyBlogCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MyBlogsStatCardSkeleton() {
  return (
    <div className="min-h-[112px] rounded-2xl bg-card p-3 shadow-sm shadow-zinc-900/[0.035] sm:min-h-[142px] sm:p-5 dark:shadow-black/15">
      <div className="flex items-center justify-between">
        <BaseSkeleton className="h-3 w-16" />
        <BaseSkeleton className="h-4 w-4 rounded-full" />
      </div>
      <BaseSkeleton className="mt-3 h-6 w-12 sm:h-7" />
    </div>
  );
}

export function MyBlogsSkeleton() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <MyBlogsStatCardSkeleton key={i} />
        ))}
      </div>

      <div className="flex flex-wrap gap-2 rounded-2xl bg-card p-2 shadow-sm shadow-zinc-900/[0.025] dark:shadow-black/10">
        <BaseSkeleton className="h-9 w-24 rounded-xl" />
        <BaseSkeleton className="h-9 w-28 rounded-xl" />
        <BaseSkeleton className="h-9 w-24 rounded-xl" />
      </div>

      <div className="flex flex-col gap-3 rounded-2xl bg-card p-3 shadow-sm shadow-zinc-900/[0.025] sm:flex-row sm:items-center sm:justify-between sm:px-4 dark:shadow-black/10">
        <BaseSkeleton className="h-11 w-full max-w-sm rounded-xl" />
        <BaseSkeleton className="h-3 w-24" />
      </div>

      <MyBlogsGridSkeleton />
    </div>
  );
}
