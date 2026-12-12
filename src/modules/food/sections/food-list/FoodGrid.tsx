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
import type { FoodSortValue } from "@/modules/food/types/food.types";

const SORT_OPTIONS: { label: string; value: FoodSortValue }[] = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top rated", value: "rating" },
  { label: "Fastest prep", value: "fastest" },
];

export function FoodGrid() {
  const { isLoading, isFetching, accumulate } = useFoods();
  const { filters, setCategory, setSort } = useFoodFilter();
  const { data: filterOptions } = useGetFoodFilterOptionsQuery();

  const gridRef = useRef<HTMLDivElement>(null);
  const items = accumulate ? accumulate() : [];
  const categories = filterOptions?.categories ?? [];

  return (
    <section className="min-w-0 rounded-2xl bg-card p-4 shadow-sm sm:p-6" aria-labelledby="food-results-heading">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            Discover
          </p>
          <h2
            id="food-results-heading"
            className="mt-1 text-xl font-bold tracking-tight text-foreground sm:text-2xl"
          >
            Find your next favourite dish
          </h2>
        </div>
        <label className="inline-flex h-9 items-center gap-2 rounded-full bg-silk-with-hover px-3 text-xs text-muted-foreground">
          <span className="sr-only">Sort foods</span>
          <Icon icon="solar:sort-by-time-linear" className="h-4 w-4" />
          <select
            value={filters.sort}
            onChange={(event) => setSort(event.target.value as FoodSortValue)}
            className="max-w-[10rem] appearance-none border-0 bg-transparent pr-1 text-xs font-medium text-foreground outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {categories.length > 0 && (
        <div className="mb-5 flex min-w-0 gap-2 overflow-x-auto pb-1 scrollbar-hidden" aria-label="Filter by food category">
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={filters.category === "all"}
            className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors ${
              filters.category === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-silk-with-hover text-foreground hover:text-primary"
            }`}
          >
            <Icon icon="solar:widget-linear" className="h-3.5 w-3.5" />
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setCategory(category)}
              aria-pressed={filters.category === category}
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors ${
                filters.category === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-silk-with-hover text-foreground hover:text-primary"
              }`}
            >
              <Icon icon="solar:hamburger-menu-linear" className="h-3.5 w-3.5" />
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
