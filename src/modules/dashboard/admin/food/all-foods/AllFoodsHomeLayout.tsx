"use client";

import { useCallback } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { DataBoundary } from "@/components/rest-os-ui/layouts/wrapper/DataBoundary";
import { useGetAnalyticsMatrixQuery } from "@/redux/featureApi/analyticsApi";
import {
  FoodActionsProvider,
  FoodActionsModalLayout,
} from "@/modules/dashboard/admin/food/sections/FoodActionsModal";
import { useAdminFoods } from "./hooks/useAdminFoods";
import { FoodStatsSection } from "./sections/FoodStatsSection";
import { RevenueGrowthSection } from "./sections/RevenueGrowthSection";
import { FoodsGridSection } from "./sections/FoodsGridSection";
import { TopSellingStripSection } from "./sections/TopSellingStripSection";
import type { FoodCacheRow } from "@/redux/featureApi/optimistic/food";
import type { FoodItem } from "@/modules/dashboard/admin/food/types/food.types";

function asFoodItem(row: FoodCacheRow): FoodItem {
  return {
    _id: row?._id,
    foodName: row?.foodName,
    name: row?.name,
    foodImage: row?.foodImage,
    image: row?.image,
    foodCategory: row?.foodCategory,
    category: row?.category,
    price: row?.price ?? 0,
    quantity: row?.quantity,
    orders: row?.orders,
    preparationTime: row?.preparationTime,
    averageRating: row?.averageRating,
    description: row?.description,
    made_by: row?.made_by,
    food_origin: row?.food_origin,
    createdAt: row?.createdAt,
    updatedAt: row?.updatedAt,
  };
}

export function AllFoodsHomeLayout() {
  const foods = useAdminFoods();
  const analytics = useGetAnalyticsMatrixQuery();
  const { prependItem, replaceItem, removeItem } = foods;

  const onCreated = useCallback(
    (row: FoodCacheRow) => prependItem(asFoodItem(row)),
    [prependItem],
  );
  const onUpdated = useCallback(
    (row: FoodCacheRow) =>
      replaceItem((f) => f._id === row?._id, asFoodItem(row)),
    [replaceItem],
  );
  const onDeleted = useCallback(
    (id: string) => removeItem((f) => f._id === id),
    [removeItem],
  );

  return (
    <FoodActionsProvider mutators={{ onCreated, onUpdated, onDeleted }}>
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            All foods
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Menu, orders and revenue at a glance.
          </p>
        </div>

        <TopSellingStripSection />
        <DataBoundary
          isLoading={analytics.isLoading}
          isError={analytics.isError}
          onReset={() => analytics.refetch()}
          skeleton={(
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="dash-card space-y-4 rounded-2xl p-5">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-8 w-32" />
                  </div>
                ))}
              </div>
              <div className="dash-card space-y-4 rounded-2xl p-5 sm:p-6">
                <Skeleton className="h-4 w-44" />
                <Skeleton className="h-44 w-full" />
              </div>
            </div>
          )}
        >
          <div className="space-y-5">
            <FoodStatsSection matrix={analytics.data?.data} />
            <RevenueGrowthSection ordersByStatus={analytics.data?.data?.ordersByStatus} />
          </div>
        </DataBoundary>
        <FoodsGridSection foods={foods} />
      </div>
      <FoodActionsModalLayout />
    </FoodActionsProvider>
  );
}
