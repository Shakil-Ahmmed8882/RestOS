"use client";

import { DataBoundary } from "@/components/rest-os-ui/layouts/wrapper/DataBoundary";
import { PageHeader } from "@/modules/dashboard/shared/sections/PageHeader";
import { usePurchasedList } from "@/modules/dashboard/user/purchases/hooks/usePurchasedList";
import { PurchasesFilterTabs } from "@/modules/dashboard/user/purchases/sections/PurchasesFilterTabs";
import { PurchasesList } from "@/modules/dashboard/user/purchases/sections/PurchasesList";
import { PurchasesStatsRow } from "@/modules/dashboard/user/purchases/sections/PurchasesStatsRow";
import { PurchasesSkeleton } from "@/modules/dashboard/user/purchases/skeletons/PurchasesSkeleton";

export function PurchasedListHomeLayout() {
  const purchases = usePurchasedList();

  return (
    <>
      <PageHeader
        title="Purchases"
        description="Every payment you’ve made, with quick links to receipts and reorders."
      />
      <DataBoundary
        isLoading={purchases.isLoading}
        isError={purchases.isError}
        onReset={() => purchases.refetch()}
        skeleton={<PurchasesSkeleton />}
      >
        <div className="space-y-5">
          <PurchasesStatsRow purchases={purchases} />
          <div className="flex flex-col gap-3 rounded-2xl bg-card p-3 shadow-sm shadow-zinc-900/[0.025] sm:flex-row sm:items-center sm:justify-between sm:px-4 dark:shadow-black/10">
            <h2 className="text-base font-semibold tracking-tight text-foreground">Activity</h2>
            <PurchasesFilterTabs purchases={purchases} />
          </div>
          <PurchasesList purchases={purchases} />
        </div>
      </DataBoundary>
    </>
  );
}
