import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";

import type { FoodItem } from "@/modules/dashboard/admin/food/types/food.types";
import { formatBDT } from "@/lib/currency";

type Props = {
  foods: FoodItem[];
  onViewDetails: (foodId: string) => void;
  onEdit: (foodId: string) => void;
  onDelete: (foodId: string, foodName: string) => void;
  isDeleting: boolean;
};

export function FoodGrid(props: Props) {
  const { foods, onViewDetails, onEdit, onDelete, isDeleting } = props;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {foods.map((food) => {
        const foodName = food.foodName || food.name || "Unknown";
        const foodImage = food?.foodImage || food.image;
        const rating = food.averageRating || food.rating || 0;

        return (
          <div key={food._id} className="flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-sm shadow-zinc-900/[0.04] transition-shadow hover:shadow-md hover:shadow-zinc-900/[0.08] dark:shadow-black/20">
            {/* Image - Fixed height */}
            <div className="relative h-48 shrink-0 bg-muted">
              {foodImage ? <BaseImage src={foodImage} alt={foodName} sizes="(min-width: 1024px) 30vw, 100vw" imgClass="transition-transform duration-300 hover:scale-105" /> : (
                <div className="flex h-full w-full items-center justify-center">
                  <Icon icon="solar:image-broken-linear" className="h-12 w-12 text-muted-foreground/40" />
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4 space-y-3 flex-1 flex flex-col">
              <div className="flex-1">
                <h4 className="font-semibold text-sm truncate">{foodName}</h4>
                <p className="text-xs text-muted-foreground">{food.foodCategory || food.category}</p>

                {food.description && <p className="text-xs text-muted-foreground line-clamp-2 mt-2">{food.description}</p>}
              </div>

              {/* Rating if available */}
              {rating > 0 && (
                <div className="flex items-center gap-2 text-xs">
                  <Icon icon="solar:star-bold" className="h-4 w-4 text-primary" />
                  <span className="font-medium">{rating.toFixed(1)}</span>
                  <span className="text-muted-foreground">({food.reviewCount || 0} reviews)</span>
                </div>
              )}

              {/* Price and Actions */}
              <div className="flex items-center justify-between pt-2 shadow-[0_-1px_0_0_rgba(24,24,27,0.06)] dark:shadow-[0_-1px_0_0_rgba(255,255,255,0.04)]">
                <span className="font-semibold text-sm">{formatBDT(food.price)}</span>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onViewDetails(food._id)}
                    title="View details"
                    className="focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <Icon icon="solar:eye-linear" className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onEdit(food._id)}
                    title="Edit food"
                    className="focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <Icon icon="solar:pen-2-linear" className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onDelete(food._id, foodName)}
                    disabled={isDeleting}
                    title="Delete food"
                    className="focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <Icon icon="solar:trash-bin-trash-linear" className="h-4 w-4 text-muted-foreground transition-colors hover:text-primary" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
