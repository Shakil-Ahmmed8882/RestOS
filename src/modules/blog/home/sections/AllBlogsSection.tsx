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
    <section id="latest" className="mx-auto max-w-[1280px] scroll-mt-24 px-4 pb-16 pt-12 sm:px-6 sm:pt-14 lg:px-8 lg:pb-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold leading-[1.35] tracking-[-0.025em] text-foreground sm:text-[26px]">
            Latest stories
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Fresh ideas, useful kitchen know-how, and stories from the RestOS community.
          </p>
        </div>
        <span className="border-b-2 border-primary pb-2 text-sm font-semibold text-foreground">Newest first</span>
      </div>

      <BlogFilterBar
        search={search}
        onSearchChange={setSearch}
        filters={filters}
        active={filter}
        onSelect={setFilter}
      />

      <PendingBlogsStripSection search={search} />

      <div className="mt-7 border-t border-border/70 pt-7">
        {showSkeleton && <BlogListSkeleton count={6} />}

        {Boolean(error) && (
          <div className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4">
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
          <div className="rounded-xl border border-border bg-card p-12 text-center">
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
    </section>
  );
}
