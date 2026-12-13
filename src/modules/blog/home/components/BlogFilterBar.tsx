"use client";

import { Icon } from "@iconify/react";
import { ALL_FILTER, type BlogFilter } from "../hooks/useBlogHome";
import { Input } from "@/components/ui/input";

type Props = {
  search: string;
  onSearchChange: (v: string) => void;
  filters: BlogFilter[];
  active: BlogFilter;
  onSelect: (f: BlogFilter) => void;
};

export function BlogFilterBar(props: Props) {
  const { search, onSearchChange, filters, active, onSelect } = props;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
      <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {filters.map((f) => {
          const isActive = f === active;
          return (
            <button
              key={f}
              type="button"
              onClick={() => onSelect(f)}
              aria-pressed={isActive}
              className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-black/[0.06] px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-white/[0.06] ${
                isActive
                  ? "bg-primary/10 font-semibold text-primary"
                  : "bg-card text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              {f === ALL_FILTER && (
                <Icon
                  icon="solar:widget-5-linear"
                  className="h-4 w-4"
                />
              )}
              {f}
            </button>
          );
        })}
      </div>

      <div className="flex h-12 w-full shrink-0 items-center rounded-xl border border-black/[0.06] bg-background px-3.5 transition-colors focus-within:border-primary/25 dark:border-white/[0.06] sm:w-[340px]">
        <Icon
          icon="solar:magnifer-linear"
          className="size-5 shrink-0 text-muted-foreground"
        />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search articles..."
          className="h-11 w-full rounded-md border-0 bg-transparent pr-2 text-sm text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </div>
    </div>
  );
}
