"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { BaseImage } from "@/components/common/BaseImage";
import { CustomSuspense } from "@/components/common/CustomSuspense";
import { useGetSingleFoodQuery } from "@/redux/featureApi/foodApi";
import { useAppDispatch } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/cartSlice";
import { useAuthGuard } from "@/modules/food/components/AuthGuard";
import { FoodDetailsSkeleton } from "@/components/rest-os-ui/placeholder/skeletons/FoodDetailsSkeleton";
import { SaveButton } from "@/modules/saves";

export function FoodDetailsMain({ id }: { id: string }) {
  const { data, isLoading } = useGetSingleFoodQuery(id);
  const food = data?.food;
  const [qty, setQty] = useState(1);
  const dispatch = useAppDispatch();
  const { requireAuth } = useAuthGuard();

  const displayName = food?.foodName || "Untitled Dish";
  const displayImage = food?.foodImage || "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&h=900&fit=crop";
  const maxQuantity = food?.quantity || 10;
  const quantity = food?.quantity ?? 0;
  const category = food?.foodCategory || "Uncategorized";
  const prepTime = food?.preparationTime;
  const rating = food?.averageRating ?? food?.rating ?? 0;

  const handleAddToCart = () => {
    if (!requireAuth() || !food) return;
    dispatch(addToCart({
      id: food._id,
      name: food.foodName,
      price: food.price,
      image: food.foodImage,
      quantity: qty,
    }));
    toast.success(`Added ${qty} × ${food.foodName} to cart`);
  };

  return (
    <CustomSuspense isLoading={isLoading} fallback={<FoodDetailsSkeleton />}>
      {food ? (
        <>
          <nav aria-label="Breadcrumb" className="mb-2.5 flex min-h-14 items-center gap-3 rounded-[18px] bg-card px-5 py-4 text-sm text-muted-foreground shadow-sm sm:px-6">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span aria-hidden="true" className="text-muted-foreground/60">/</span>
            <Link href="/food" className="hover:text-primary">Food</Link>
            <span aria-hidden="true" className="text-muted-foreground/60">/</span>
            <span aria-current="page" className="font-semibold text-foreground">{displayName}</span>
          </nav>

          <section className="overflow-hidden rounded-[18px] bg-card p-5 shadow-[0_10px_28px_rgba(34,22,29,0.045)]">
            <div className="grid items-stretch gap-7 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="relative min-h-[360px] overflow-hidden rounded-[17px] bg-muted sm:min-h-[450px] lg:min-h-[510px]">
                <BaseImage
                  src={displayImage}
                  alt={displayName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  containerClassName="absolute inset-0 h-full w-full"
                  className="object-cover"
                />
                <div className="absolute right-4 top-4">
                  <SaveButton type="food" itemId={food._id} variant="icon" size="lg" />
                </div>
              </div>

              <div className="flex flex-col items-start px-1 py-3 sm:px-3 sm:py-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">{category}</span>
                <h1 className="mt-2 text-[32px] font-bold leading-[1.08] tracking-[-0.05em] sm:text-[37px]">{displayName}</h1>

                <div className="my-4 flex w-full flex-wrap gap-x-3.5 gap-y-2 border-y border-foreground/[0.06] py-3 text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon icon="solar:star-bold" className="h-3.5 w-3.5 text-primary" />
                    {rating.toFixed(1)} <small>({food.reviews?.length ?? 0} reviews)</small>
                  </span>
                  {prepTime ? <span className="inline-flex items-center gap-1.5"><Icon icon="solar:clock-circle-linear" className="h-3.5 w-3.5 text-primary" />{prepTime} min</span> : null}
                  {food.food_origin ? <span className="inline-flex items-center gap-1.5"><Icon icon="solar:map-point-linear" className="h-3.5 w-3.5 text-primary" />{food.food_origin}</span> : null}
                </div>

                {food.description ? <p className="max-w-[360px] text-xs leading-[1.7] text-muted-foreground">{food.description}</p> : null}

                <div className="my-5 flex w-full items-center justify-between gap-3 rounded-[14px] bg-primary/[0.055] px-4 py-[15px]">
                  <div>
                    <small className="block text-[9px] text-muted-foreground">Price</small>
                    <strong className="mt-0.5 block text-[29px] leading-tight tracking-[-0.035em]">৳{food.price.toFixed(2)}</strong>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[10px] font-semibold ${quantity > 0 ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-muted text-muted-foreground"}`}>
                    <Icon icon={quantity > 0 ? "solar:check-circle-linear" : "solar:close-circle-linear"} className="h-3.5 w-3.5" />
                    {quantity > 0 ? `${quantity} in stock` : "Out of stock"}
                  </span>
                </div>

                <div className="flex w-full flex-wrap items-center gap-2">
                  <div className="flex h-[42px] items-center gap-3 rounded-full bg-muted/50 px-3 text-[11px]">
                    <button type="button" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty((value) => Math.max(1, value - 1))} className="text-muted-foreground disabled:opacity-40">−</button>
                    <span>{qty}</span>
                    <button type="button" aria-label="Increase quantity" disabled={qty >= maxQuantity} onClick={() => setQty((value) => Math.min(maxQuantity, value + 1))} className="text-muted-foreground disabled:opacity-40">+</button>
                  </div>
                  <Button onClick={handleAddToCart} disabled={quantity <= 0} className="h-[42px] rounded-full px-4 text-xs font-bold shadow-[0_8px_18px_rgba(255,66,145,0.14)]">
                    <Icon icon="solar:bag-3-linear" className="mr-1.5 h-4 w-4" />Add to Cart
                  </Button>
                  <SaveButton type="food" itemId={food._id} variant="default" size="md" className="h-[42px] rounded-full bg-primary/[0.07] px-4 text-xs font-bold text-primary hover:bg-primary/10" />
                </div>

              </div>
            </div>
          </section>

          <section aria-label="Food details" className="mt-2 rounded-[18px] bg-card px-5 py-5 shadow-[0_10px_28px_rgba(34,22,29,0.045)] sm:px-6 sm:py-6">
            <dl className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-4">
              <div className="grid gap-1.5"><dt className="text-sm text-muted-foreground">Category</dt><dd className="text-base font-semibold">{category}</dd></div>
              <div className="grid gap-1.5"><dt className="text-sm text-muted-foreground">Origin</dt><dd className="text-base font-semibold">{food.food_origin || "—"}</dd></div>
              <div className="grid gap-1.5"><dt className="text-sm text-muted-foreground">Made by</dt><dd className="text-base font-semibold">{food.made_by || "RestOS Kitchen"}</dd></div>
              <div className="grid gap-1.5"><dt className="text-sm text-muted-foreground">Preparation</dt><dd className="text-base font-semibold">{prepTime ? `${prepTime} min` : "—"}</dd></div>
            </dl>
          </section>

        </>
      ) : (
        <div className="rounded-lg bg-muted p-8 text-center">
          <Icon icon="solar:sad-smile-linear" className="mx-auto mb-3 h-12 w-12 text-muted-foreground" />
          <p className="text-lg font-semibold text-muted-foreground">Dish not found</p>
          <p className="mt-1 text-sm text-muted-foreground">This food item is no longer available.</p>
        </div>
      )}
    </CustomSuspense>
  );
}
