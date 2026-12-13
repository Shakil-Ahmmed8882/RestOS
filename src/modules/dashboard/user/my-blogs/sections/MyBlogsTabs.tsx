"use client";

import { cn } from "@/lib/utils";
import { Icon } from "@iconify/react";
import { MY_BLOG_TABS } from "@/modules/dashboard/user/my-blogs/types";
import type { useMyBlogs } from "@/modules/dashboard/user/my-blogs/hooks/useMyBlogs";

type Props = { blogs: ReturnType<typeof useMyBlogs> };

export function MyBlogsTabs({ blogs }: Props) {
  const { tab, handleTabChange, counts } = blogs;

  return (
    <div className="flex flex-wrap gap-1 rounded-2xl bg-card p-1 shadow-sm shadow-zinc-900/[0.025] dark:shadow-black/10">
      {MY_BLOG_TABS.map((t) => {
        const active = t.key === tab;
        const n = counts[t.key];
        return (
          <button
            key={t.key}
            type="button"
            aria-pressed={active}
            onClick={() => handleTabChange(t.key)}
            className={cn(
              "relative inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:rounded-full after:transition-colors",
              active
                ? "text-primary after:bg-primary"
                : "text-muted-foreground after:bg-transparent hover:text-foreground",
            )}
          >
            <Icon icon={t.icon} className="h-4 w-4" />
            {t.label}
            {n !== undefined && (
              <span
                className={cn(
                  "inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums",
                  active
                    ? "bg-silk-with-hover text-primary"
                    : "bg-zinc-100 text-muted-foreground dark:bg-white/[0.06]",
                )}
              >
                {n}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
