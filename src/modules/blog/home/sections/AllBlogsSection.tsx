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
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            All Articles
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
            Find no-fail tools that will help designers build to last. Simplify
            design with our comprehensive and carefully vetted library from the
            start.
          </p>
        </div>
      </div>

      <BlogFilterBar
        search={search}
        onSearchChange={setSearch}
        filters={filters}
        active={filter}
        onSelect={setFilter}
      />

      <PendingBlogsStripSection search={search} />

      <div className="mt-7">
        {showSkeleton && <BlogListSkeleton count={6} />}

        {Boolean(error) && (
          <div className="rounded-2xl bg-primary/5 px-5 py-4 flex items-center justify-between">
            <div className="text-sm text-primary">
              {(error as any)?.data?.message ?? "Couldn't load articles."}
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
          <div className="rounded-2xl bg-card p-12 text-center ring-1 ring-zinc-200/60 dark:ring-white/[0.04]">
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
          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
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
