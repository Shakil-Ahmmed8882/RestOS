"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { Container } from "@/components/layouts/Container";
import { Button } from "@/components/ui/button";
import { ShowIf } from "@/components/common/ShowIf";
import { useAppSelector } from "@/redux/hooks";
import { CartItemsList } from "@/modules/cart/sections/CartItemsList";
import { CartSummary } from "@/modules/cart/sections/CartSummary";

export function CartLayout() {
  const items = useAppSelector((s) => s.cart.items);
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-background">
      <Container className="py-8 sm:py-10">
        <header className="mb-5 flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-card px-5 py-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:mb-7 sm:px-7 sm:py-7 dark:shadow-[0_1px_3px_rgba(0,0,0,0.16)]">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Your cart</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">Review your selected dishes before checkout.</p>
          </div>
          <span className="inline-flex items-center rounded-full bg-silk px-4 py-2 text-sm font-medium text-foreground">
            {itemCount} item{itemCount === 1 ? "" : "s"}
          </span>
        </header>

        <ShowIf
          condition={items.length > 0}
          fallback={
            <div className="flex flex-col items-center gap-6 rounded-3xl bg-card px-5 py-16 text-center shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:py-20 dark:shadow-[0_1px_3px_rgba(0,0,0,0.16)]">
              <Icon icon="solar:bag-cross-linear" className="h-16 w-16 text-primary/50" />
              <div>
                <h2 className="text-xl font-semibold">Your cart is empty</h2>
                <p className="mt-1 text-sm text-muted-foreground">Add a few delicious dishes to get started.</p>
              </div>
              <Button asChild className="focus-visible:ring-2 focus-visible:ring-primary/50">
                <Link href="/food">Browse menu</Link>
              </Button>
            </div>
          }
        >
          <div className="rounded-3xl bg-zinc-100/75 p-3 dark:bg-white/[0.025] sm:p-4">
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-6">
              <CartItemsList />
              <CartSummary />
            </div>
          </div>
        </ShowIf>
      </Container>
    </div>
  );
}
