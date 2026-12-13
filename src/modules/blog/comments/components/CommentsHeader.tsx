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
    <div className="flex items-center justify-between gap-3 flex-wrap">
      <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
        {total === null ? "Comments" : `Comments (${formatCount(total)})`}
      </h2>
      <div className="inline-flex rounded-full bg-zinc-100 p-1 text-xs dark:bg-zinc-800">
        <button
          type="button"
          onClick={() => setSort("popular")}
          className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
            sort === "popular"
              ? "bg-white text-foreground shadow-sm dark:bg-zinc-700"
              : "text-muted-foreground hover:bg-zinc-200/70 hover:text-foreground dark:hover:bg-zinc-700/70"
          }`}
        >
          <Icon icon="solar:graph-up-linear" className="h-3.5 w-3.5" />
          Popular
        </button>
        <button
          type="button"
          onClick={() => setSort("newest")}
          className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
            sort === "newest"
              ? "bg-white text-foreground shadow-sm dark:bg-zinc-700"
              : "text-muted-foreground hover:bg-zinc-200/70 hover:text-foreground dark:hover:bg-zinc-700/70"
          }`}
        >
          <Icon icon="solar:notebook-bookmark-linear" className="h-3.5 w-3.5" />
          Newest
        </button>
      </div>
    </div>
  );
}
