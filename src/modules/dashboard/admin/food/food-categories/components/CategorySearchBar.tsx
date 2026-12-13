"use client";

import { Icon } from "@iconify/react";
import { BaseInput } from "@/components/rest-os-ui/forms/BaseInput";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function CategorySearchBar(props: Props) {
  const { value, onChange } = props;
  return (
    <div className="relative flex-1 max-w-md rounded-2xl bg-card p-1 shadow-sm shadow-zinc-900/[0.025] dark:shadow-black/10">
      <Icon
        icon="solar:magnifer-linear"
        className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
      />
      <BaseInput
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search categories..."
        className="h-10 rounded-xl border-0 bg-zinc-100/80 pl-10 pr-3 shadow-none dark:bg-white/[0.055]"
      />
    </div>
  );
}
