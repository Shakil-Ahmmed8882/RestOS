"use client";

import { Icon } from "@iconify/react";
import { BaseInput } from "@/components/rest-os-ui/forms/BaseInput";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function FoodTableSearchBar(props: Props) {
  const { value, onChange } = props;
  return (
    <div className="relative w-full sm:max-w-xs">
      <Icon
        icon="solar:magnifer-linear"
        className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
      />
      <BaseInput
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search dishes..."
        className="h-10 rounded-full border-0 bg-card pl-10 pr-3 text-foreground shadow-sm shadow-zinc-900/[0.025] focus-visible:ring-2 focus-visible:ring-primary/35 dark:bg-white/[0.05] dark:shadow-black/10"
      />
    </div>
  );
}
