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

  return (
    <Container className="py-10">
      <header className="mb-8 rounded-3xl bg-card px-6 py-5 ring-1 ring-zinc-200/60 dark:ring-white/[0.04]">
        <h1 className="text-3xl font-bold tracking-tight">Your cart</h1>
        <p className="mt-1 text-sm text-muted-foreground">{items.length} item{items.length === 1 ? "" : "s"}</p>
      </header>

      <ShowIf
        condition={items.length > 0}
        fallback={
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-card px-5 py-16 text-center ring-1 ring-zinc-200/60 dark:ring-white/[0.04]">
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
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <CartItemsList />
          <CartSummary />
        </div>
      </ShowIf>
    </Container>
  );
}
