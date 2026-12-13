"use client";

import { Cell, Legend, Label, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { UserAnalyticsTotals } from "@/modules/dashboard/user/analytics/types";

type Props = { activity: UserAnalyticsTotals["activity"] | null | undefined };

export function ActivityDonut({ activity }: Props) {
  const slices = [
    { name: "Comments", value: activity?.commentsWritten ?? 0, fill: "hsl(var(--primary))" },
    { name: "Replies", value: activity?.repliesWritten ?? 0, fill: "hsl(var(--primary) / 0.7)" },
    { name: "Upvotes", value: activity?.votesCast?.upvote ?? 0, fill: "hsl(var(--primary) / 0.7)" },
    { name: "Downvotes", value: activity?.votesCast?.downvote ?? 0, fill: "hsl(var(--primary) / 0.35)" },
    { name: "Saves", value: activity?.savedBlogs ?? 0, fill: "hsl(var(--primary) / 0.5)" },
  ].filter((slice) => slice.value > 0);
  const hasActivity = slices.length > 0;
  const chartSlices = hasActivity
    ? slices
    : [{ name: "Activity", value: 1, fill: "color-mix(in srgb, var(--muted-foreground) 24%, var(--card))" }];

  return (
    <div className="dash-card min-h-[292px] p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold leading-5 text-foreground">Your activity</h3>
      </div>

      <div role="img" aria-label={hasActivity ? "Activity by type" : "Activity chart showing zero values"} className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartSlices}
              dataKey="value"
              nameKey="name"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={hasActivity ? 2 : 0}
              stroke="none"
            >
              {chartSlices.map((slice) => (
                <Cell key={slice.name} fill={slice.fill} />
              ))}
              {!hasActivity && <Label position="center" value="0" fill="var(--muted-foreground)" />}
            </Pie>
            {hasActivity ? (
              <>
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid color-mix(in srgb, var(--muted-foreground) 14%, var(--card))",
                    borderRadius: 10,
                    fontSize: 12,
                    color: "var(--foreground)",
                  }}
                  labelStyle={{ color: "var(--foreground)" }}
                  itemStyle={{ color: "var(--foreground)" }}
                />
                <Legend wrapperStyle={{ color: "var(--muted-foreground)", fontSize: 12 }} />
              </>
            ) : null}
          </PieChart>
        </ResponsiveContainer>
      </div>
      {!hasActivity && <p className="text-center text-xs text-muted-foreground">No activity in this period.</p>}
    </div>
  );
}
