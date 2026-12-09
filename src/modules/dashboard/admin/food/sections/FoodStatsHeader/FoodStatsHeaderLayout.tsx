"use client";

import { Icon } from "@iconify/react";
import { useGetAllUsersQuery } from "@/redux/featureApi/userApi";
import { useGetAllFoodsQuery } from "@/redux/featureApi/foodApi";

export function FoodStatsHeaderLayout() {
  const { data: usersData } = useGetAllUsersQuery(undefined);
  const { data: foodsData } = useGetAllFoodsQuery({ limit: "1" });

  const users = Array.isArray((usersData as any)?.data) ? (usersData as any).data : [];
  const foodsMeta = (foodsData as any)?.meta;

  const totalUsers = users.length || 0;
  const totalFoods = foodsMeta?.total || 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {/* Users Card */}
      <div className="rounded-2xl bg-card p-5 ring-1 ring-zinc-200/60 dark:ring-white/[0.04]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Total Users
            </p>
            <p className="mt-2 text-3xl font-bold text-foreground">
              {totalUsers}
            </p>
          </div>
          <div className="rounded-xl bg-primary/10 p-3">
            <Icon icon="solar:users-group-rounded-linear" className="h-6 w-6 text-primary" />
          </div>
        </div>
      </div>

      {/* Foods Card */}
      <div className="rounded-2xl bg-card p-5 ring-1 ring-zinc-200/60 dark:ring-white/[0.04]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Menu Items
            </p>
            <p className="mt-2 text-3xl font-bold text-foreground">
              {totalFoods}
            </p>
          </div>
          <div className="rounded-xl bg-primary/10 p-3">
            <Icon icon="solar:bag-2-linear" className="h-6 w-6 text-primary" />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="rounded-2xl bg-card p-5 ring-1 ring-zinc-200/60 dark:ring-white/[0.04]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Categories
            </p>
            <p className="mt-2 text-3xl font-bold text-foreground">
              10+
            </p>
          </div>
          <div className="rounded-xl bg-primary/10 p-3">
            <Icon icon="solar:layers-linear" className="h-6 w-6 text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}
