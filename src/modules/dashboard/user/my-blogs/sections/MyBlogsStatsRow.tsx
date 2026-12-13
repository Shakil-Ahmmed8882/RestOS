"use client";

import { Icon } from "@iconify/react";
import type { useMyBlogs } from "@/modules/dashboard/user/my-blogs/hooks/useMyBlogs";

type Props = { blogs: ReturnType<typeof useMyBlogs> };

export function MyBlogsStatsRow({ blogs }: Props) {
  const { counts, isCountsLoading } = blogs;
  const ready = !isCountsLoading;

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
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="dash-card min-h-[142px] rounded-2xl p-4 sm:p-5"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              {stat.label}
            </p>
            <Icon icon={stat.icon} className="h-4 w-4 text-primary" />
          </div>
          <p className="mt-5 text-2xl font-bold tabular-nums tracking-tight text-foreground">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
