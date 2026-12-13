"use client";

import { Icon } from "@iconify/react";
import type { useMySaves } from "@/modules/dashboard/user/saved/hooks/useMySaves";

type Props = { saves: ReturnType<typeof useMySaves> };

export function SavedStatsRow({ saves }: Props) {
  const { counts, isCountsLoading } = saves;
  const ready = !isCountsLoading && !!counts;

  const stats = [
    {
      icon: "solar:bookmark-bold-duotone",
      label: "Total saved",
      value: ready ? String(counts?.total ?? 0) : "—",
    },
    {
      icon: "solar:document-text-bold-duotone",
      label: "Blogs",
      value: ready ? String(counts?.blog ?? 0) : "—",
    },
    {
      icon: "solar:chef-hat-bold-duotone",
      label: "Foods",
      value: ready ? String(counts?.food ?? 0) : "—",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="dash-card min-h-[104px] rounded-2xl p-3 sm:min-h-[126px] sm:p-4"
        >
          <div className="flex items-start justify-between gap-1">
            <p className="min-w-0 text-xs font-medium leading-4 text-muted-foreground sm:text-sm">
              {stat.label}
            </p>
            <Icon icon={stat.icon} className="h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" />
          </div>
          <p className="mt-3 text-xl font-bold tabular-nums tracking-tight text-foreground sm:mt-4 sm:text-2xl">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
