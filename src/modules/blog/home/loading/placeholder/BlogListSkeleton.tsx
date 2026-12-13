import { BaseSkeleton } from "@/components/rest-os-ui/placeholder/skeletons/BaseSkeleton";

export function BlogListCardSkeleton() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-black/[0.06] bg-card dark:border-white/[0.06]">
      <BaseSkeleton className="aspect-[2.2/1] w-full rounded-none bg-gray-200 dark:bg-gray-800" />
      <div className="space-y-3 p-5">
        <BaseSkeleton className="h-5 w-24 rounded-full bg-gray-200 dark:bg-gray-800" />
        <BaseSkeleton className="h-6 w-4/5 bg-gray-200 dark:bg-gray-800" />
        <BaseSkeleton className="h-4 w-full bg-gray-200 dark:bg-gray-800" />
        <BaseSkeleton className="h-4 w-3/4 bg-gray-200 dark:bg-gray-800" />
        <div className="mt-5 flex items-center gap-2 border-t border-black/[0.06] pt-4 dark:border-white/[0.06]">
          <BaseSkeleton className="h-7 w-7 rounded-full bg-gray-200 dark:bg-gray-800" />
          <BaseSkeleton className="h-4 w-24 bg-gray-200 dark:bg-gray-800" />
        </div>
      </div>
    </div>
  );
}

export function BlogListSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div role="status" aria-label="Loading stories" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <BlogListCardSkeleton key={i} />
      ))}
    </div>
  );
}
