"use client";

import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { CustomSuspense } from "@/components/common/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/common/NoResultFoundWrapper";
import { FoodCard } from "@/modules/food/sections/food-list/FoodCard";
import { useFoods } from "@/modules/food/hooks/useFoods";
import { useFoodFilter } from "@/modules/food/providers/FoodFilterProvider";
import { CardSkeletonV2List } from "@/components/rest-os-ui/placeholder/skeletons/CardSkeletons";
import { useGetFoodFilterOptionsQuery } from "@/redux/featureApi/foodApi";
import { FoodSearchBar } from "@/modules/food/sections/food-list/FoodSearchBar";

export function FoodGrid() {
  const { isLoading, isFetching, accumulate } = useFoods();
  const { filters, setCategory } = useFoodFilter();
  const { data: filterOptions } = useGetFoodFilterOptionsQuery();

  const gridRef = useRef<HTMLDivElement>(null);
  const items = accumulate ? accumulate() : [];
  const categories = filterOptions?.categories ?? [];

  return (
    <section className="min-w-0 rounded-2xl bg-card p-4 shadow-sm sm:p-6" aria-labelledby="food-results-heading">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="food-results-heading"
            className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
          >
            Find your next favourite dish
          </h2>
        </div>
        <div className="w-full min-w-0 sm:w-[clamp(16rem,35vw,36rem)]">
          <FoodSearchBar className="w-full" />
        </div>
      </div>

      {categories.length > 0 && (
        <div className="mb-6 flex min-w-0 gap-2.5 overflow-x-auto pb-2 scrollbar-hidden" aria-label="Filter by food category">
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={filters.category === "all"}
            className={`inline-flex h-10 shrink-0 items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors ${
              filters.category === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-silk-with-hover text-foreground hover:text-primary"
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setCategory(category)}
              aria-pressed={filters.category === category}
              className={`inline-flex h-10 shrink-0 items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors ${
                filters.category === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-silk-with-hover text-foreground hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      <CustomSuspense isLoading={isLoading || isFetching} fallback={<CardSkeletonV2List count={9} />}>
        <NoResultFoundWrapper data={items} title="No dishes match your filters" description="Try changing the search or category.">
          <AnimatePresence mode="wait">
            <motion.div
              ref={gridRef}
              key={filters.page}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5 2xl:grid-cols-3"
            >
              {items.map((food) => (
                <div key={food._id} className="food-card min-w-0">
                  <FoodCard food={food} />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </NoResultFoundWrapper>
      </CustomSuspense>
    </section>
  );
}
