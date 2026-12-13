"use client";

import { cn } from "@/lib/utils";
import type { usePurchasedList } from "@/modules/dashboard/user/purchases/hooks/usePurchasedList";
import type { PurchasesFilter } from "@/modules/dashboard/user/purchases/types";

type Props = {
  purchases: ReturnType<typeof usePurchasedList>;
};

const TABS: { key: PurchasesFilter; label: string }[] = [
  { key: "completed", label: "Purchased" },
  { key: "pending", label: "Awaiting payment" },
  { key: "all", label: "All attempts" },
];

export function PurchasesFilterTabs(props: Props) {
  const { purchases } = props;
  const { filter, setFilter, counts, isCountsError } = purchases;

  const countFor = (key: PurchasesFilter) => {
    if (!counts || isCountsError) return "—";
    if (key === "completed") return counts.completed;
    if (key === "pending") return counts.pending;
    return counts.all;
  };

  return (
    <div className="flex flex-wrap items-center gap-1 rounded-full bg-silk-with-hover p-1">
      {TABS.map((tab) => {
        const active = tab.key === filter;
        return (
          <button
            key={tab.key}
            type="button"
            aria-pressed={active}
            onClick={() => setFilter(tab.key)}
            className={cn(
              "relative inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span>{tab.label}</span>
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[10px] tabular-nums",
                active ? "bg-primary-foreground/20 text-primary-foreground" : "bg-zinc-200/60 text-muted-foreground dark:bg-white/[0.06]",
              )}
            >
              {countFor(tab.key)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
