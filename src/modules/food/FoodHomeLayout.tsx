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
      <div className="min-h-screen bg-background text-foreground scrollbar-thin">
        <FoodFilterProvider>
          <FoodSearchBar
            showFilterTrigger
            onOpenFilters={() => setDrawerOpen(true)}
          />

          <div className="mx-auto flex w-full items-start gap-5 pb-12 lg:gap-8">
            {/* Desktop sidebar — only at lg and up */}
            <div className="sticky top-32 z-20 hidden self-start lg:block">
              <FoodSidebar />
            </div>

            <div className="min-w-0 flex-1">
              <div className="space-y-7 py-5 sm:space-y-8 sm:py-7">
                <FoodBlogCtaSection />
                <FoodGrid />
              </div>
            </div>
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
