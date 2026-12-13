"use client";

import { Icon } from "@iconify/react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function BlogsSearchBar(props: Props) {
  const { value, onChange } = props;
  return (
    <div className="relative flex-1 rounded-2xl bg-card p-1 shadow-sm shadow-zinc-900/[0.025] dark:shadow-black/10">
      <Icon
        icon="solar:magnifer-linear"
        className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search blogs by title or category"
        placeholder="Search blogs by title or category..."
        className="h-10 w-full rounded-xl border-0 bg-zinc-100/80 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/35 dark:bg-white/[0.055]"
      />
    </div>
  );
}
