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
              aria-pressed={isActive}
              className={`shrink-0 inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                isActive
                  ? "border-primary/25 bg-primary/10 font-semibold text-primary"
                  : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-primary"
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

      <div className="flex h-11 w-full shrink-0 items-center rounded-lg border border-border bg-card px-3 transition-colors focus-within:border-primary/50 sm:w-[320px]">
        <Icon
          icon="solar:magnifer-linear"
          className="size-5 shrink-0 text-muted-foreground"
        />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search articles..."
          className="h-10 w-full rounded-md border-0 bg-transparent pr-2 text-sm text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </div>
    </div>
  );
}
