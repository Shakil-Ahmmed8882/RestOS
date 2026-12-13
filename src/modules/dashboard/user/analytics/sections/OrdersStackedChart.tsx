"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import type { OrdersDailyPoint } from "@/modules/dashboard/user/analytics/types";
import { dailyDateRange, fmtShortDate } from "@/modules/dashboard/user/analytics/utils/format";

type Props = { data: OrdersDailyPoint[] | null | undefined; days?: number };

export function OrdersStackedChart({ data, days = 30 }: Props) {
  const rows = data?.length
    ? data
    : dailyDateRange(days).map((date) => ({ date, pending: 0, confirmed: 0, canceled: 0, totalPrice: 0 }));
  const hasActivity = (data ?? []).some(
    (r) => (r?.pending ?? 0) + (r?.confirmed ?? 0) + (r?.canceled ?? 0) > 0,
  );

  return (
    <div className="dash-card p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <h3 className="text-base font-semibold leading-5 text-foreground">Orders per day</h3>
          <p className="text-sm leading-5 text-muted-foreground">Confirmed, pending & cancelled</p>
        </div>
      </div>

      <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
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
                cursor={{ fill: "color-mix(in srgb, var(--muted-foreground) 8%, transparent)" }}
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
              <Bar dataKey="confirmed" stackId="s" fill="hsl(var(--primary) / 0.8)" radius={[2, 2, 0, 0]} />
              <Bar dataKey="pending" stackId="s" fill="hsl(var(--primary))" fillOpacity={0.55} />
              <Bar dataKey="canceled" stackId="s" fill="hsl(var(--primary))" fillOpacity={0.2} radius={[0, 0, 2, 2]} />
            </BarChart>
          </ResponsiveContainer>
      </div>
      {!hasActivity && <p className="mt-2 text-center text-xs text-muted-foreground">No orders in this range yet.</p>}
    </div>
  );
}
