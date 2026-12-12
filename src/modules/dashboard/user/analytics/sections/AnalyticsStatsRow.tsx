"use client";

import type { UserAnalytics } from "@/modules/dashboard/user/analytics/types";
import { fmtBDT, fmtCount } from "@/modules/dashboard/user/analytics/utils/format";

type Props = { analytics: UserAnalytics | null | undefined };

export function AnalyticsStatsRow({ analytics }: Props) {
  const totals = analytics?.totals;

  const stats = [
    {
      label: "Total spent",
      value: fmtBDT(totals?.payments?.totalSpent ?? 0),
      hint: `${fmtCount(totals?.payments?.successfulCount ?? 0)} payments`,
    },
    {
      label: "Orders placed",
      value: fmtCount(totals?.orders?.all ?? 0),
      hint: `${fmtCount(totals?.orders?.byStatus?.pending?.count ?? 0)} still pending`,
    },
    {
      label: "Blogs published",
      value: fmtCount(totals?.blogs?.all ?? 0),
      hint: `${fmtCount(totals?.blogs?.upvotesReceived ?? 0)} upvotes received`,
    },
    {
      label: "Saved blogs",
      value: fmtCount(totals?.activity?.savedBlogs ?? 0),
      hint: `${fmtCount(totals?.activity?.commentsWritten ?? 0)} comments written`,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="dash-card min-h-[132px] p-4 sm:p-5"
        >
          <p className="text-[11px] font-medium leading-5 tracking-wide text-muted-foreground uppercase">
            {stat.label}
          </p>
          <p className="mt-4 text-2xl font-bold tabular-nums tracking-tight text-foreground">
            {stat.value}
          </p>
          <p className="mt-2.5 text-[11px] text-muted-foreground">{stat.hint}</p>
        </div>
      ))}
    </div>
  );
}
