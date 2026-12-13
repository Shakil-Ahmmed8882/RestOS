"use client";

import { Icon } from "@iconify/react";
import { useCommentsSelector } from "../context/CommentsContext";

function formatCount(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

export function CommentsHeader() {
  const { commentCount, sort, setSort } = useCommentsSelector();
  const total = commentCount;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
        {total === null ? "Comments" : `Comments (${formatCount(total)})`}
      </h2>
      <div className="inline-flex rounded-full bg-silk p-1 text-sm">
        <button
          type="button"
          onClick={() => setSort("popular")}
          className={`inline-flex h-10 items-center gap-2 rounded-full px-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
            sort === "popular"
              ? "bg-white text-foreground shadow-sm dark:bg-zinc-700"
              : "text-muted-foreground hover:bg-black/[0.04] hover:text-foreground dark:hover:bg-white/[0.06]"
          }`}
        >
          <Icon icon="solar:graph-up-linear" className="h-3.5 w-3.5" />
          Popular
        </button>
        <button
          type="button"
          onClick={() => setSort("newest")}
          className={`inline-flex h-10 items-center gap-2 rounded-full px-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
            sort === "newest"
              ? "bg-white text-foreground shadow-sm dark:bg-zinc-700"
              : "text-muted-foreground hover:bg-black/[0.04] hover:text-foreground dark:hover:bg-white/[0.06]"
          }`}
        >
          <Icon icon="solar:notebook-bookmark-linear" className="h-3.5 w-3.5" />
          Newest
        </button>
      </div>
    </div>
  );
}
