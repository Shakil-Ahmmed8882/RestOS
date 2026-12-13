"use client";

import { Icon } from "@iconify/react";
import { RevenueSparkline } from "../components/RevenueSparkline";
import type { OrderByStatus } from "@/modules/dashboard/admin/types/analytics.types";

type Props = {
  ordersByStatus?: OrderByStatus[];
};

const STATUSES = ["pending", "confirmed", "canceled"] as const;
const LABELS = ["Pending", "Confirmed", "Canceled"];

export function RevenueGrowthSection({ ordersByStatus }: Props) {
  const points = STATUSES.map((status) =>
    ordersByStatus?.find((item) => item.status === status)?.revenue ?? 0,
  );

  return (
    <div className="dash-card rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-foreground">Order value by status</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Total order amounts from the order API
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Order value
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-silk px-2.5 py-1 text-foreground">
            <Icon icon="solar:chart-square-linear" className="h-3.5 w-3.5" />
            All statuses
          </span>
        </div>
      </div>

      <RevenueSparkline points={points} labels={LABELS} />
    </div>
  );
}
