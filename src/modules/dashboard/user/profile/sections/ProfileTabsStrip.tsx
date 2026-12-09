"use client";

import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { PROFILE_TABS, type ProfileStats, type ProfileTabKey } from "../types";

type Props = {
  active: ProfileTabKey;
  stats: ProfileStats;
  onChange: (tab: ProfileTabKey) => void;
};

function countFor(tab: ProfileTabKey, stats: ProfileStats): number {
  switch (tab) {
    case "blogs":
      return stats?.blogsCount ?? 0;
    case "saved":
      return stats?.savedCount ?? 0;
    case "orders":
      return stats?.ordersCount ?? 0;
    case "comments":
      return stats?.commentsCount ?? 0;
  }
}

// Container uses `overflow-x-auto overflow-y-hidden` + `scrollbar-hidden` so
// horizontal panning still works but no vertical scrollbar bleeds through.
export function ProfileTabsStrip(props: Props) {
  const { active, stats, onChange } = props;

  return (
    <div className="overflow-y-hidden shadow-[inset_0_-1px_0_hsl(var(--muted-foreground)/0.12)]">
      <div className="flex items-stretch gap-0.5 sm:gap-1 overflow-x-auto overflow-y-hidden scrollbar-hidden">
        {PROFILE_TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={cn(
                "relative inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-4",
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon
                icon={tab.icon}
                className={cn("size-4", isActive ? "text-primary" : "")}
              />
              <span>{tab.label}</span>
              <span
                className={cn(
                  "inline-flex items-center justify-center rounded-full px-1.5 min-w-[20px] h-5 text-[11px] font-semibold tabular-nums",
                  isActive ? "bg-primary/10 text-primary" : "bg-silk-with-hover text-muted-foreground",
                )}
              >
                {countFor(tab.id, stats)}
              </span>
              <span
                className={cn(
                  "absolute left-2 right-2 bottom-0 h-[2px] rounded-full transition-opacity",
                  isActive ? "bg-primary opacity-100" : "opacity-0",
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
