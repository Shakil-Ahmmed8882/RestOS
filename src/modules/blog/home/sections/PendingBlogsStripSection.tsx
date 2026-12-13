"use client";

import { Icon } from "@iconify/react";
import { useGetAllBlogsQuery } from "@/redux/featureApi/blogApi";
import { useAppSelector } from "@/redux/hooks";
import { DragScrollRow } from "@/components/rest-os-ui/scroll/DragScrollRow";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import type { BlogItem } from "@/modules/blog/types/blog.types";
import { ShowIf } from "@/components/common/ShowIf";

/**
 * Shows the logged-in user's own pending submissions just below the
 * blog filter bar. Renders nothing when the user has none.
 *
 * The query filters by `user` (server rewrites to `author.user`) and
 * `status=pending`, so we never see other people's pending posts.
 */
export function PendingBlogsStripSection({search}: {search: string}) {
  const user = useAppSelector((s) => s?.auth?.user);

  const args = user?.id
    ? [
        { name: "status", value: "pending" },
        { name: "user", value: user.id },
        { name: "limit", value: "10" },
        { name: "sort", value: "-createdAt" },
      ]
    : undefined;

  const { data, isLoading } = useGetAllBlogsQuery(args, { skip: !user?.id });

  if (!user?.id) return null;

  const list = (data as any)?.data;
  const items: BlogItem[] = Array.isArray(list) ? list : [];

  if (!isLoading && items.length === 0) return null;

  return (

    <ShowIf condition={!search.trim()}>
    <section className="mt-4 w-full rounded-2xl bg-zinc-100/75 p-4 dark:bg-white/[0.025] sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200/70 text-muted-foreground dark:bg-zinc-800">
            <Icon
              icon="solar:hourglass-line-linear"
              className="h-4 w-4"
            />
          </span>
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Pending review
            </h3>
            <p className="text-sm leading-5 text-muted-foreground">
              Your stories show up here while an admin reviews them.
            </p>
          </div>
        </div>
        {items.length > 0 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
            {items.length} pending
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 3 }).map((_, i) => (
            <PendingCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <DragScrollRow>
          {items.map((b) =>
            b?._id ? <PendingCard key={b._id} blog={b} /> : null,
          )}
        </DragScrollRow>
      )}
    </section>
    </ShowIf>
  );
}

function PendingCard({ blog }: { blog: BlogItem }) {
  return (
    <div className="group relative w-[280px] shrink-0 overflow-hidden rounded-2xl bg-card shadow-[0_1px_2px_rgba(15,23,42,0.025)] sm:w-[320px] dark:shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
      <div className="relative h-[125px] overflow-hidden">
        <BaseImage
          src={blog?.image}
          alt={blog?.title}
          className="h-full w-full"
          imgClass="transition-transform duration-300 group-hover:scale-105 object-cover !object-top"
          sizes="300px"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold !text-white">
          <Icon icon="solar:hourglass-line-linear" className="h-3.5 w-3.5 !text-white" />
          Pending
        </span>
      </div>
      <div className="space-y-2 p-4">
        <p className="line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-6 text-foreground">
          {blog?.title ?? "Untitled"}
        </p>
        <p className="line-clamp-1 text-sm text-muted-foreground">
          {blog?.category ?? "—"}
        </p>
      </div>
    </div>
  );
}

function PendingCardSkeleton() {
  return (
    <div className="w-[280px] shrink-0 overflow-hidden rounded-2xl bg-card shadow-sm sm:w-[320px]">
      <div className="h-[125px] w-full animate-pulse bg-muted" />
      <div className="space-y-2 p-4">
        <div className="h-3 w-4/5 animate-pulse rounded bg-muted" />
        <div className="h-3 w-3/5 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
