"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { BaseImage } from "@/components/common/BaseImage";
import { SaveButton } from "@/modules/saves";
import type { FoodItem } from "@/modules/food/types/food.types";

const DEFAULT_FOOD_IMAGE =
  "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600&h=400&fit=crop";

export function FoodCard({ food }: { food: FoodItem }) {
  if (!food) return null;

  const displayName = food?.name || food?.foodName || "Untitled Dish";
  const displayImage = food?.image || food?.foodImage || DEFAULT_FOOD_IMAGE;
  const displayRating = Number(food?.averageRating ?? food?.rating ?? 0);
  const orders = food?.orders;
  const category = food?.category || food?.foodCategory;
  const prepTime = food?.preparationTime;
  const price = food?.price ?? 0;
  const discountPercent = food?.discountPercent ?? 0;
  const discountedPrice =
    discountPercent > 0
      ? Math.round(price - (price * discountPercent) / 100)
      : price;
  const detailHref = `/food-details/${food?._id ?? ""}`;

  return (
    <div className="group relative h-full overflow-hidden rounded-2xl bg-card ring-1 ring-zinc-200/60 transition-shadow hover:shadow-md dark:ring-white/[0.04]">
      <Link
        href={detailHref}
        aria-label={displayName}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      />

      <div className="relative flex h-full flex-col">
        <div className="relative h-44 w-full overflow-hidden sm:h-48">
          <BaseImage
            src={displayImage}
            alt={displayName}
            fill
            containerClassName="h-full w-full"
            className="object-cover outline outline-1 -outline-offset-1 outline-black/10 transition-transform duration-300 group-hover:scale-105 dark:outline-white/10"
          />

          {discountPercent > 0 && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold text-primary-foreground shadow-sm">
              <Icon icon="solar:tag-price-bold" className="h-3 w-3" />
              {discountPercent}% OFF
            </span>
          )}
        </div>

        <div className="absolute right-3 top-3 z-20">
          <SaveButton type="food" itemId={food?._id ?? ""} variant="icon" size="md" />
        </div>

        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="line-clamp-2 min-h-12 text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
              {displayName}
            </h3>
            <div className="flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-1">
              <Icon icon="solar:star-bold" className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-semibold text-foreground">
                {displayRating.toFixed(1)}
              </span>
              {typeof orders === "number" && (
                <span className="text-xs text-muted-foreground">({orders})</span>
              )}
            </div>
          </div>

          {/* Meta row — only renders fields the server actually returned */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            {typeof prepTime === "number" && prepTime > 0 && (
              <span className="inline-flex items-center gap-1">
                <Icon icon="solar:clock-circle-linear" className="h-3.5 w-3.5" />
                {prepTime} min
              </span>
            )}
            {category && (
              <>
                {typeof prepTime === "number" && prepTime > 0 && <span>•</span>}
                <span className="inline-flex items-center gap-1">
                  <Icon icon="solar:hamburger-menu-linear" className="h-3.5 w-3.5" />
                  {category}
                </span>
              </>
            )}
            {food?.isVeg && (
              <>
                <span>•</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
                  <Icon icon="solar:leaf-bold" className="h-3.5 w-3.5" />
                  Veg
                </span>
              </>
            )}
          </div>

          {/* Price — dynamic. Shows discounted + struck-through original when applicable */}
          <div className="mt-auto flex items-baseline gap-2 pt-3 shadow-[inset_0_1px_0_rgba(24,24,27,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <span className="text-lg font-bold text-primary">
              ৳{discountedPrice}
            </span>
            {discountPercent > 0 && (
              <span className="text-xs text-muted-foreground line-through">
                ৳{price}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
