import { BaseSkeleton } from "@/components/rest-os-ui/placeholder/skeletons/BaseSkeleton";

export function CommentSkeleton() {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-card p-4 shadow-[0_1px_2px_rgba(15,23,42,0.02)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.08)] sm:gap-4 sm:p-5">
      <BaseSkeleton className="h-10 w-10 rounded-full" />
      <div className="flex-1 space-y-3 pt-1">
        <div className="flex items-center gap-2">
          <BaseSkeleton className="h-4 w-28" />
          <BaseSkeleton className="h-3 w-16" />
        </div>
        <BaseSkeleton className="h-4 w-full" />
        <BaseSkeleton className="h-4 w-4/5" />
        <div className="flex items-center gap-4 pt-1">
          <BaseSkeleton className="h-4 w-12" />
          <BaseSkeleton className="h-4 w-12" />
          <BaseSkeleton className="h-4 w-20" />
        </div>
      </div>
    </div>
  );
}

export function CommentsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-6">
      {Array.from({ length: count }).map((_, i) => (
        <CommentSkeleton key={i} />
      ))}
    </div>
  );
}
