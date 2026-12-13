"use client";

import { Icon } from "@iconify/react";
import { AuthInput } from "@/modules/auth/components/AuthInput";
import { useFoodFilter } from "@/modules/food/providers/FoodFilterProvider";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

/** Search input used in the food results header. */
export function FoodSearchBar({ className }: Props) {
  const { filters, setSearch } = useFoodFilter();

  return (
    <div className={cn("relative min-w-0", className)}>
      <Icon
        icon="solar:magnifer-linear"
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
      />
      <AuthInput
        value={filters.search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search dishes, cuisines, restaurants…"
        aria-label="Search dishes, cuisines, and restaurants"
        className="h-11 rounded-full border-0 bg-card pl-11 pr-4 text-sm shadow-sm focus-visible:ring-2 focus-visible:ring-primary/40"
      />
    </div>
  );
}

/** Compact filter access retained for phones beside the food results. */
export function FoodFilterTrigger({ onOpen }: { onOpen: () => void }) {
  const { hasActive } = useFoodFilter();

  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "relative inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors lg:hidden",
        hasActive
          ? "bg-primary text-primary-foreground"
          : "bg-silk-with-hover text-foreground",
      )}
      aria-label="Open filters"
    >
      <Icon icon="solar:filter-linear" className="h-4 w-4" />
      <span>Filters</span>
      {hasActive && <span className="ml-0.5 h-2 w-2 rounded-full bg-white/90" />}
    </button>
  );
}
