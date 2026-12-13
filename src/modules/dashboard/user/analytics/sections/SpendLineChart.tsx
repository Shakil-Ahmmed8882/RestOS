"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";
import { Icon } from "@iconify/react";
import type { SpendDailyPoint } from "@/modules/dashboard/user/analytics/types";
import { fmtBDT, fmtShortDate } from "@/modules/dashboard/user/analytics/utils/format";

type Props = { data: SpendDailyPoint[] | null | undefined };

export function SpendLineChart({ data }: Props) {
  const rows = data ?? [];
  const hasData = rows.some((r) => (r?.amount ?? 0) > 0);

  return (
    <div className="dash-card p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <h3 className="text-base font-semibold leading-5 text-foreground">Spending</h3>
          <p className="text-sm leading-5 text-muted-foreground">Last {rows.length} days</p>
        </div>
      </div>

      <div className="mt-4 h-64 text-primary">
        {!hasData ? (
          <EmptyChart message="No spending in this range yet." icon="solar:wallet-money-bold-duotone" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={rows} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="spendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="currentColor" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="currentColor" stopOpacity={0} />
                </linearGradient>
              </defs>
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
                tick={{ fill: "var(--muted-foreground)" }}
                tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : String(v))}
              />
              <Tooltip
                cursor={{ stroke: "currentColor", strokeOpacity: 0.2 }}
                contentStyle={{
                  background: "var(--background)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                  color: "var(--foreground)",
                }}
                labelStyle={{ color: "var(--foreground)" }}
                itemStyle={{ color: "var(--foreground)" }}
                formatter={(v: unknown) => [fmtBDT(Number(v)), "Spent"] as [string, string]}
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="currentColor"
                strokeWidth={2}
                fill="url(#spendFill)"
              />
              <Line type="monotone" dataKey="amount" stroke="currentColor" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

function EmptyChart({ message, icon }: { message: string; icon: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
      <Icon icon={icon} className="h-8 w-8 text-primary/60" />
            <p className="text-sm leading-5">{message}</p>
    </div>
  );
}
