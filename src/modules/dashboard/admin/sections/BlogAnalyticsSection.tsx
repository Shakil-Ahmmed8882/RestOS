"use client";

import { Card } from "@/components/ui/card";
import { StatCard } from "@/modules/dashboard/shared/sections/StatCard";
import { LineChartLayout } from "@/components/rest-os-ui/charts/line-chart/LineChartLayout";
import { DataBoundary } from "@/components/rest-os-ui/layouts/wrapper/DataBoundary";
import { BaseSkeleton } from "@/components/rest-os-ui/placeholder/skeletons/BaseSkeleton";
import { useGetAnalyticsMatrixQuery } from "@/redux/featureApi/analyticsApi";
import type { AnalyticsMatrix } from "../types/analytics.types";
import type { LineSeries, LineSeriesStyleMap } from "@/components/rest-os-ui/charts/line-chart/types";

function BlogAnalyticsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="dash-card space-y-3 rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <BaseSkeleton className="h-10 w-10 rounded-xl" />
              <BaseSkeleton className="h-3 w-24" />
            </div>
            <BaseSkeleton className="h-7 w-24" />
          </div>
        ))}
      </div>
      <Card className="dash-card space-y-3 p-5 sm:p-6">
        <BaseSkeleton className="h-4 w-40" />
        <BaseSkeleton className="h-3 w-24" />
        <BaseSkeleton className="h-56 w-full" />
      </Card>
    </div>
  );
}

export function BlogAnalyticsSection() {
  const { data, isLoading, isError, refetch } = useGetAnalyticsMatrixQuery();
  return (
    <DataBoundary
      isLoading={isLoading}
      isError={isError}
      onReset={() => refetch()}
      skeleton={<BlogAnalyticsSkeleton />}
    >
      <BlogAnalyticsContent matrix={data?.data} />
    </DataBoundary>
  );
}

function BlogAnalyticsContent({ matrix }: { matrix?: AnalyticsMatrix }) {
  const series: LineSeries<"engagement", string>[] = [
    {
      id: "engagement",
      label: "Engagement",
      data: (matrix?.engagementByDay ?? []).map((point) => ({
        x: point.date,
        y: point.count,
      })),
    },
  ];
  const styles: LineSeriesStyleMap<"engagement"> = {
    engagement: {
      color: "hsl(var(--primary))",
      curveType: "monotone",
      fillUnder: true,
      fillOpacity: 0.1,
      strokeWidth: 2,
    },
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total posts" value={matrix?.totalBlogs ?? 0} icon="solar:document-text-bold-duotone" tone="primary" />
        <StatCard label="Total comments" value={matrix?.totalComments ?? 0} icon="solar:chat-square-bold-duotone" tone="primary" />
        <StatCard label="Total votes" value={matrix?.totalVotes ?? 0} icon="solar:like-bold-duotone" tone="primary" />
        <StatCard label="Saved posts" value={matrix?.totalBlogSaves ?? 0} icon="solar:bookmark-bold-duotone" tone="primary" />
      </div>
      <Card className="dash-card rounded-2xl p-5 sm:p-6">
        <h3 className="mb-1 text-base font-semibold">Engagement over time</h3>
        <p className="mb-5 text-sm text-muted-foreground">Last 30 days</p>
        <LineChartLayout
          series={series}
          styles={styles}
          dimensions={{ height: 224 }}
          xAxis={{ tickFormatter: (date) => date.slice(5) }}
          yAxis={{ domain: [0, "auto"], ticks: 4 }}
          tooltip={{ formatLabel: (date) => date, formatValue: (value) => `${value} actions` }}
        />
      </Card>
    </div>
  );
}
