"use client";

import { Icon } from "@iconify/react";
import { NoResultFoundWrapper } from "@/components/common/NoResultFoundWrapper";
import { MyBlogCard } from "@/modules/dashboard/user/my-blogs/sections/MyBlogCard";
import { MyBlogsGridSkeleton } from "@/modules/dashboard/user/my-blogs/skeletons/MyBlogsSkeleton";
import { InfiniteScrollSentinel } from "@/components/rest-os-ui/infinite-scroll";
import type { useMyBlogs } from "@/modules/dashboard/user/my-blogs/hooks/useMyBlogs";

type Props = { blogs: ReturnType<typeof useMyBlogs> };

export function MyBlogsGrid({ blogs }: Props) {
  const { rows, tab, search, showSkeleton, hasMore, loadMore, listStatus, retry, total } = blogs;
  if (showSkeleton) return <MyBlogsGridSkeleton />;
  const empty = search ? { title: "No matching blogs", description: "Try a different search term." }
    : tab === "approved" ? { title: "Nothing approved yet", description: "Once a blog is approved it'll show up here." }
    : tab === "pending" ? { title: "No pending blogs", description: "Blogs waiting on review will appear here." }
    : { title: "You haven't written any blogs yet", description: "Start sharing your stories and recipes with the community." };

  return (
    <div className="space-y-5">
      {listStatus === "error" && rows.length === 0 ? (
        <div className="rounded-2xl bg-card p-3 shadow-sm shadow-zinc-900/[0.025] dark:shadow-black/10">
          <div className="flex flex-col gap-3 rounded-xl bg-silk-with-hover px-4 py-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <span>Couldn&apos;t load your blogs.</span>
            <button type="button" onClick={retry} className="self-start rounded-full bg-zinc-100 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-zinc-200 sm:self-auto dark:bg-white/[0.07] dark:hover:bg-white/[0.12]">Retry</button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-card p-3 shadow-sm shadow-zinc-900/[0.025] dark:shadow-black/10">
          <div className="rounded-xl bg-silk-with-hover p-2 sm:p-3">
            <NoResultFoundWrapper data={rows} title={empty.title} description={empty.description}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {rows.map((blog) => blog?._id ? <MyBlogCard key={blog._id} blog={blog} /> : null)}
              </div>
            </NoResultFoundWrapper>
          </div>
        </div>
      )}
      {rows.length > 0 && (
        <div className="rounded-xl bg-card px-4 py-3 text-center text-xs text-muted-foreground shadow-sm shadow-zinc-900/[0.025] dark:shadow-black/10">
          Showing {rows.length}{total > rows.length ? ` of ${total}` : ""} blogs
          {!hasMore && listStatus === "idle" ? <p className="mt-1">You&apos;re all caught up.</p> : null}
        </div>
      )}
      <InfiniteScrollSentinel onIntersect={loadMore} enabled={hasMore && listStatus === "idle"} className="flex min-h-12 items-center justify-center py-4 text-xs text-muted-foreground">
        {listStatus === "loading" && <span className="inline-flex items-center rounded-full bg-card px-4 py-2.5 shadow-sm shadow-zinc-900/[0.025] dark:shadow-black/10"><Icon icon="solar:refresh-linear" className="mr-1.5 h-3.5 w-3.5 animate-spin" />Loading more blogs…</span>}
      </InfiniteScrollSentinel>
      {listStatus === "error" && rows.length > 0 && <button type="button" onClick={retry} className="mx-auto flex rounded-xl bg-card px-4 py-3 text-xs font-semibold text-foreground shadow-sm shadow-zinc-900/[0.025] transition-colors hover:bg-zinc-50 dark:shadow-black/10 dark:hover:bg-white/[0.05]">Couldn&apos;t load more blogs. Retry</button>}
    </div>
  );
}
