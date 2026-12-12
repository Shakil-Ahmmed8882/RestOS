"use client";

import { useState } from "react";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { FoodFilterProvider } from "@/modules/food/providers/FoodFilterProvider";
import { FoodSearchBar } from "@/modules/food/sections/food-list/FoodSearchBar";
import {
  FoodSidebar,
  FoodSidebarContent,
} from "@/modules/food/sections/food-list/FoodSidebar";
import { FoodGrid } from "@/modules/food/sections/food-list/FoodGrid";
import { FoodBlogCtaSection } from "@/modules/food/sections/FoodBlogCtaSection";
import { SideDrawer } from "@/components/rest-os-ui/drawer/SideDrawer";

export function FoodHomeLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-silk text-foreground scrollbar-thin">
        <FoodFilterProvider>
          <FoodSearchBar
            showFilterTrigger
            onOpenFilters={() => setDrawerOpen(true)}
          />

          <div className="grid w-full grid-cols-1 items-start gap-5 px-4 pb-12 sm:px-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-6 xl:px-8 2xl:px-10">
            <aside className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-4">
              <FoodBlogCtaSection layout="responsive" />
              <div className="sticky top-24 z-20 hidden self-start lg:block lg:w-full">
                <FoodSidebar />
              </div>
            </aside>

            <main className="min-w-0">
              <FoodGrid />
            </main>
          </div>

          {/* Mobile / tablet filter drawer */}
          <SideDrawer
            open={drawerOpen}
            onOpenChange={setDrawerOpen}
            title="Filters"
            description="Refine your food results"
            side="left"
            widthClass="max-w-sm"
          >
            <FoodSidebarContent onApply={() => setDrawerOpen(false)} />
          </SideDrawer>
        </FoodFilterProvider>
      </div>
    </ErrorBoundary>
  );
}
