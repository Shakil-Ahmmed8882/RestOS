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
import type {
  BlogsDailyPoint,
  CommentsDailyPoint,
} from "@/modules/dashboard/user/analytics/types";
import { dailyDateRange, fmtShortDate } from "@/modules/dashboard/user/analytics/utils/format";

type Props = {
  blogs: BlogsDailyPoint[] | null | undefined;
  comments: CommentsDailyPoint[] | null | undefined;
  days?: number;
};

export function EngagementChart({ blogs, comments, days = 30 }: Props) {
  const b = blogs ?? [];
  const c = comments ?? [];
  const pointsByDate = new Map<string, { date: string; blogs: number; comments: number }>();
  b.forEach((row) => {
    if (!row?.date) return;
    pointsByDate.set(row.date, { date: row.date, blogs: row.count ?? 0, comments: 0 });
  });
  c.forEach((row) => {
    if (!row?.date) return;
    const point = pointsByDate.get(row.date) ?? { date: row.date, blogs: 0, comments: 0 };
    point.comments = row.count ?? 0;
    pointsByDate.set(row.date, point);
  });
  const merged = pointsByDate.size > 0
    ? [...pointsByDate.values()].sort((left, right) => left.date.localeCompare(right.date))
    : dailyDateRange(days).map((date) => ({ date, blogs: 0, comments: 0 }));
  const hasActivity = merged.some((row) => row.blogs + row.comments > 0);

  return (
    <div className="dash-card p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <h3 className="text-base font-semibold leading-5 text-foreground">Engagement</h3>
          <p className="text-sm leading-5 text-muted-foreground">Blogs & comments per day</p>
        </div>
      </div>

      <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={merged} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="color-mix(in srgb, var(--muted-foreground) 14%, transparent)" />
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
                domain={[0, (max: number) => Math.max(max, 1)]}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--card)",
                  border: "1px solid color-mix(in srgb, var(--muted-foreground) 8%, var(--card))",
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
      </div>
      {!hasActivity && <p className="mt-2 text-center text-xs text-muted-foreground">No engagement in this range yet.</p>}
    </div>
  );
}
