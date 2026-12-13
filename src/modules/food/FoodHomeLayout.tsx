"use client";

import { useState } from "react";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { FoodFilterTrigger } from "@/modules/food/sections/food-list/FoodSearchBar";
import {
  FoodSidebar,
  FoodSidebarContent,
} from "@/modules/food/sections/food-list/FoodSidebar";
import { FoodGrid } from "@/modules/food/sections/food-list/FoodGrid";
import { FoodBlogCtaSection } from "@/modules/food/sections/FoodBlogCtaSection";
import { SideDrawer } from "@/components/rest-os-ui/drawer/SideDrawer";
import { Container } from "@/components/layouts/Container";

export function FoodHomeLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <ErrorBoundary>
      <div className="pt-2 text-foreground scrollbar-thin">
        <Container className="flex justify-end pb-2 pt-0 lg:hidden">
          <FoodFilterTrigger onOpen={() => setDrawerOpen(true)} />
        </Container>
        <Container className="grid grid-cols-1 items-start gap-5 pb-12 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-6">
          <aside className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-4">
            <FoodBlogCtaSection layout="responsive" />
            <div className="sticky top-16 z-20 hidden max-h-[calc(100vh-4rem)] self-start overflow-y-auto overscroll-contain scrollbar-thin lg:block lg:w-full">
              <FoodSidebar />
            </div>
          </aside>

          <main className="min-w-0">
            <FoodGrid />
          </main>
        </Container>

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
      </div>
    </ErrorBoundary>
  );
}
