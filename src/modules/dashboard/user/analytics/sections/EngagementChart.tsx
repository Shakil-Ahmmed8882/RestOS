"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { Icon } from "@iconify/react";
import type {
  BlogsDailyPoint,
  CommentsDailyPoint,
} from "@/modules/dashboard/user/analytics/types";
import { fmtShortDate } from "@/modules/dashboard/user/analytics/utils/format";

type Props = {
  blogs: BlogsDailyPoint[] | null | undefined;
  comments: CommentsDailyPoint[] | null | undefined;
};

export function EngagementChart({ blogs, comments }: Props) {
  const b = blogs ?? [];
  const c = comments ?? [];

  const merged = b.map((row, i) => ({
    date: row?.date ?? c[i]?.date ?? "",
    blogs: row?.count ?? 0,
    comments: c[i]?.count ?? 0,
  }));

  const hasData = merged.some((r) => (r.blogs ?? 0) + (r.comments ?? 0) > 0);

  return (
    <div className="dash-card p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <h3 className="text-base font-semibold leading-5 text-foreground">Engagement</h3>
          <p className="text-sm leading-5 text-muted-foreground">Blogs & comments per day</p>
        </div>
      </div>

      <div className="mt-4 h-64">
        {!hasData ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <span className="mb-1 grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Icon icon="solar:chart-2-bold-duotone" className="h-6 w-6" />
            </span>
            <p className="text-sm leading-5">No engagement in this range yet.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={merged} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="date"
                tickFormatter={fmtShortDate}
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "var(--muted-foreground)" }}
              />
              <YAxis
                fontSize={12}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
                tick={{ fill: "var(--muted-foreground)" }}
              />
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
              <Line
                type="monotone"
                dataKey="comments"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="blogs"
                stroke="hsl(var(--primary) / 0.7)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
