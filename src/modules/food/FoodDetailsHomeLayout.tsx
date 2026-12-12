"use client";

import { Container } from "@/components/layouts/Container";
import { FoodDetailsMain } from "@/modules/food/sections/food-details/FoodDetailsMain";
import { RelatedFoodsSection } from "@/modules/food/sections/food-details/related-foods/RelatedFoodsSection";

export function FoodDetailsHomeLayout({ id }: { id: string }) {
  return (
    <div className="min-h-screen text-foreground">
      <Container className="max-w-[1320px] space-y-5 px-4 pb-10 pt-[26px] sm:px-6 lg:px-8">
        <FoodDetailsMain id={id} />
        <RelatedFoodsSection id={id} />
      </Container>
    </div>
  );
}
