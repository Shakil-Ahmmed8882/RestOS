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
        <div className="rounded-2xl bg-primary/5 px-5 py-4 text-sm text-primary">Couldn't load your blogs. <button type="button" onClick={retry} className="font-semibold underline">Retry</button></div>
      ) : (
        <NoResultFoundWrapper data={rows} title={empty.title} description={empty.description}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {rows.map((blog) => blog?._id ? <MyBlogCard key={blog._id} blog={blog} /> : null)}
          </div>
        </NoResultFoundWrapper>
      )}
      {rows.length > 0 && <p className="text-center text-xs text-muted-foreground">Showing {rows.length}{total > rows.length ? ` of ${total}` : ""} blogs</p>}
      <InfiniteScrollSentinel onIntersect={loadMore} enabled={hasMore && listStatus === "idle"} className="flex min-h-12 items-center justify-center py-4 text-xs text-muted-foreground">
        {listStatus === "loading" && <><Icon icon="solar:refresh-linear" className="mr-1.5 h-3.5 w-3.5 animate-spin" />Loading more blogs…</>}
      </InfiniteScrollSentinel>
      {listStatus === "error" && rows.length > 0 && <button type="button" onClick={retry} className="w-full py-3 text-xs font-semibold text-primary">Couldn’t load more blogs. Retry</button>}
      {!hasMore && rows.length > 0 && <p className="py-3 text-center text-xs text-muted-foreground">You’re all caught up.</p>}
    </div>
  );
}
