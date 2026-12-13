"use client";

import { Icon } from "@iconify/react";
import type { useMyBlogs } from "@/modules/dashboard/user/my-blogs/hooks/useMyBlogs";

type Props = { blogs: ReturnType<typeof useMyBlogs> };

export function MyBlogsStatsRow({ blogs }: Props) {
  const { counts, isCountsLoading, isCountsError, hasStats } = blogs;
  const ready = !isCountsLoading && !isCountsError && hasStats;

  const stats = [
    {
      icon: "solar:document-text-bold-duotone",
      label: "Total",
      value: ready ? String(counts.all ?? 0) : "—",
    },
    {
      icon: "solar:check-circle-bold-duotone",
      label: "Approved",
      value: ready ? String(counts.approved ?? 0) : "—",
    },
    {
      icon: "solar:clock-circle-bold-duotone",
      label: "Pending",
      value: ready ? String(counts.pending ?? 0) : "—",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="dash-card min-h-[112px] rounded-2xl p-3 sm:min-h-[142px] sm:p-5"
        >
          <div className="flex items-start justify-between gap-1">
            <p className="min-w-0 text-xs font-medium leading-4 text-muted-foreground sm:text-sm">
              {stat.label}
            </p>
            <Icon icon={stat.icon} className="h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" />
          </div>
          <p className="mt-3 text-xl font-bold tabular-nums tracking-tight text-foreground sm:mt-5 sm:text-2xl">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
