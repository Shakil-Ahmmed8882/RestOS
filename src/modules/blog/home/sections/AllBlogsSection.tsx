"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { CommentsDrawer } from "@/modules/blog/comments";
import { BlogFilterBar } from "../components/BlogFilterBar";
import { BlogListCard } from "../components/BlogListCard";
import { BlogListSkeleton } from "../loading/placeholder/BlogListSkeleton";
import { useBlogHome } from "../hooks/useBlogHome";
import { PendingBlogsStripSection } from "./PendingBlogsStripSection";
import type { BlogItem } from "@/modules/blog/types/blog.types";
import { InfiniteScrollSentinel } from "@/components/rest-os-ui/infinite-scroll";

export function AllBlogsSection() {
  const {
    items,
    isLoading,
    error,
    refetch,
    search,
    setSearch,
    isSearchPending,
    filter,
    setFilter,
    filters,
    hasMore,
    loadMore,
    isFetching,
    listStatus,
    retry,
  } = useBlogHome();

  const [drawerBlog, setDrawerBlog] = useState<BlogItem | null>(null);

  const showSkeleton = (isLoading && items.length === 0) || isSearchPending;
  const isEmpty = !showSkeleton && items.length === 0 && !error;

  return (
    <section id="latest" className="scroll-mt-24 bg-zinc-50 dark:bg-background">
      <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pb-20">
        <div className="mb-4 w-full rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(15,23,42,0.035)] sm:p-6 dark:shadow-[0_1px_3px_rgba(0,0,0,0.16)]">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold leading-[1.35] tracking-[-0.025em] text-foreground sm:text-[26px]">
                Latest stories
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                Fresh ideas, useful kitchen know-how, and stories from the RestOS community.
              </p>
            </div>
            <span className="rounded-full bg-zinc-100 px-3.5 py-2 text-sm font-medium text-muted-foreground dark:bg-zinc-800">
              Newest first
            </span>
          </div>

          <BlogFilterBar
            search={search}
            onSearchChange={setSearch}
            filters={filters}
            active={filter}
            onSelect={setFilter}
          />
        </div>

        <PendingBlogsStripSection search={search} />

        <div className="mt-4 w-full rounded-2xl bg-zinc-100/75 p-4 dark:bg-white/[0.025] sm:p-5">
          {showSkeleton && <BlogListSkeleton count={6} />}

          {Boolean(error) && (
            <div className="flex items-center justify-between rounded-xl bg-card px-5 py-4 shadow-[0_1px_3px_rgba(15,23,42,0.035)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.16)]">
              <div className="text-sm text-muted-foreground">
                {(error as { data?: { message?: string } })?.data?.message ?? "Couldn't load articles."}
              </div>
              <button
                type="button"
                onClick={() => refetch()}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Retry
              </button>
            </div>
          )}

          {isEmpty && (
            <div className="rounded-xl bg-card p-12 text-center shadow-[0_1px_3px_rgba(15,23,42,0.035)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.16)]">
              <Icon
                icon="solar:document-text-linear"
                className="h-10 w-10 mx-auto mb-3 text-muted-foreground/40"
              />
              <p className="text-sm font-semibold text-foreground">
                No articles found
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {search
                  ? `No results for "${search}"`
                  : "Check back soon — new posts land here often."}
              </p>
            </div>
          )}

          {!showSkeleton && items.length > 0 && (
            <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((b) =>
                b?._id ? (
                  <BlogListCard
                    key={b._id}
                    blog={b}
                    onOpenComments={(blog) => setDrawerBlog(blog)}
                  />
                ) : null,
              )}
            </div>
          )}

          {items.length > 0 && (
            <InfiniteScrollSentinel
              onIntersect={loadMore}
              enabled={hasMore && listStatus === "idle"}
              className="flex min-h-12 items-center justify-center py-4 text-xs text-muted-foreground"
            >
              {listStatus === "loading" || isFetching ? "Loading more articles…" : null}
            </InfiniteScrollSentinel>
          )}
          {listStatus === "error" && items.length > 0 && (
            <div className="py-4 text-center">
              <button type="button" onClick={retry} className="text-xs font-semibold text-primary hover:underline">
                Couldn’t load more articles. Retry
              </button>
            </div>
          )}
        </div>

        <CommentsDrawer
          open={Boolean(drawerBlog?._id)}
          onOpenChange={(next) => {
            if (!next) setDrawerBlog(null);
          }}
          blogId={drawerBlog?._id ?? null}
          blogTitle={drawerBlog?.title}
        />
      </div>
    </section>
  );
}
