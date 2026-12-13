import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import type { FoodItem } from "@/modules/dashboard/admin/food/types/food.types";
import { formatBDT } from "@/lib/currency";

type Props = {
  food: FoodItem;
  onViewDetails: () => void;
};

export function FoodCard(props: Props) {
  const { food, onViewDetails } = props;
  const foodName = food.foodName || food.name || "Unknown";
  const foodImage = food?.foodImage || food.image;
  const rating = food.averageRating || food.rating || 0;
  const orderCount = food.orders || 0;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-sm shadow-zinc-900/[0.04] transition-shadow hover:shadow-md hover:shadow-zinc-900/[0.08] dark:shadow-black/20">
      {/* Image - Fixed height */}
      <div className="relative h-48 shrink-0 bg-muted">
        <BaseImage src={foodImage ?? null} alt={foodName} sizes="(min-width: 1024px) 30vw, 100vw" imgClass="transition-transform duration-300 hover:scale-105" />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3 flex-1 flex flex-col">
        <div className="flex-1">
          <h4 className="font-semibold text-sm truncate">{foodName}</h4>
          <p className="text-xs text-muted-foreground line-clamp-1 mt-1">{food.foodCategory || food.category}</p>
        </div>

        {/* Rating and Orders */}
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
          <Icon icon="solar:star-bold" className="h-4 w-4 text-primary" />
            <span className="font-medium">{rating.toFixed(1)}</span>
          </div>
          <span className="text-muted-foreground">{orderCount} orders</span>
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-2 shadow-[0_-1px_0_0_rgba(24,24,27,0.06)] dark:shadow-[0_-1px_0_0_rgba(255,255,255,0.04)]">
          <span className="font-semibold text-sm">{formatBDT(food.price)}</span>
          <Button size="sm" variant="ghost" onClick={onViewDetails}>
            <Icon icon="solar:eye-linear" className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
