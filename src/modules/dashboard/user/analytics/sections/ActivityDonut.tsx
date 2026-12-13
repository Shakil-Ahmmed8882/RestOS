"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Icon } from "@iconify/react";
import type { UserAnalyticsTotals } from "@/modules/dashboard/user/analytics/types";

type Props = { activity: UserAnalyticsTotals["activity"] | null | undefined };

export function ActivityDonut({ activity }: Props) {
  const a = activity;
  const slices = [
    { name: "Comments", value: a?.commentsWritten ?? 0, fill: "hsl(var(--primary))" },
    { name: "Replies", value: a?.repliesWritten ?? 0, fill: "hsl(var(--primary) / 0.7)" },
    { name: "Upvotes", value: a?.votesCast?.upvote ?? 0, fill: "hsl(var(--primary) / 0.7)" },
    { name: "Downvotes", value: a?.votesCast?.downvote ?? 0, fill: "hsl(var(--primary) / 0.35)" },
    { name: "Saves", value: a?.savedBlogs ?? 0, fill: "hsl(var(--primary) / 0.5)" },
  ].filter((s) => s.value > 0);

  return (
    <div className="dash-card min-h-[292px] p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold leading-5 text-foreground">Your activity</h3>
      </div>

      <div className="mt-4 h-64">
        {slices.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <Icon icon="solar:chat-square-bold-duotone" className="h-8 w-8 text-primary/60" />
            <p className="text-sm leading-5">No activity yet. Comment, vote, or save a blog.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={slices}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                stroke="none"
              >
                {slices.map((s) => (
                  <Cell className="dark:!text-white" key={s.name} fill={s.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "var(--background)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                  color: "var(--foreground)",
                }}
                labelStyle={{ color: "var(--foreground)" }}
                itemStyle={{ color: "var(--foreground)" }}
              />
              <Legend wrapperStyle={{ color: "var(--muted-foreground)", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
