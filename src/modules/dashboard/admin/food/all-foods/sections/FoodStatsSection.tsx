"use client";

import { StatCard } from "../components/StatCard";
import { formatBDT } from "@/lib/currency";
import type { AnalyticsMatrix } from "@/modules/dashboard/admin/types/analytics.types";

type Props = {
  matrix?: Pick<AnalyticsMatrix, "totalOrders" | "availableFoods" | "totalRevenue">;
};

export function FoodStatsSection(props: Props) {
  const { matrix } = props;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard
        icon="solar:bag-3-linear"
        label="Total orders"
        value={(matrix?.totalOrders ?? 0).toLocaleString("en-BD")}
      />
      <StatCard
        icon="solar:dish-linear"
        label="Active dishes"
        value={(matrix?.availableFoods ?? 0).toLocaleString("en-BD")}
      />
      <StatCard
        icon="solar:wallet-money-linear"
        label="Paid revenue"
        value={formatBDT(matrix?.totalRevenue, 0)}
      />
    </div>
  );
}
