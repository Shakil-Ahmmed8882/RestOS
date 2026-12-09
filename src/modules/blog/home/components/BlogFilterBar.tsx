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
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {filters.map((f) => {
          const isActive = f === active;
          return (
            <button
              key={f}
              type="button"
              onClick={() => onSelect(f)}
              className={`shrink-0 inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-silk-with-hover text-foreground hover:text-primary"
              }`}
            >
              {f === ALL_FILTER && (
                <Icon
                  icon="solar:widget-5-linear"
                  className="h-3.5 w-3.5"
                />
              )}
              {f}
            </button>
          );
        })}
      </div>

      <div className="flex h-12 w-full shrink-0 items-center rounded-full bg-card px-3.5 ring-1 ring-zinc-200/60 transition-shadow focus-within:ring-2 focus-within:ring-primary/40 dark:ring-white/[0.04] sm:w-72">
        <Icon
          icon="solar:magnifer-linear"
          className="size-5 shrink-0 text-muted-foreground"
        />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search articles..."
          className="h-10 w-full rounded-full border-0 bg-transparent pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </div>
    </div>
  );
}
