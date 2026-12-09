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
        className="h-10 rounded-full bg-card pl-10 pr-3 text-foreground ring-1 ring-zinc-200/60 dark:ring-white/[0.04]"
      />
    </div>
  );
}
