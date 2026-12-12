"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { usePlaceOrderAndPay } from "@/modules/checkout/hooks/usePlaceOrderAndPay";
import { CheckoutLineItems } from "@/modules/checkout/sections/CheckoutLineItems";
import { CheckoutSummaryCard } from "@/modules/checkout/sections/CheckoutSummaryCard";
import { AlreadyOrderedModal } from "@/modules/checkout/sections/AlreadyOrderedModal";

export function ReviewAndPaySection() {
  const checkout = usePlaceOrderAndPay();

  if (checkout.items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <>
      <article className="mx-auto w-full max-w-[1040px] rounded-[20px] bg-white px-6 py-7 text-zinc-950 dark:bg-[#17171a] dark:text-[#f5f5f6] sm:px-10 sm:py-[35px]">
        <p className="text-[11px] font-semibold uppercase tracking-[.13em] text-zinc-500 dark:text-[#a3a3aa]">Checkout</p>
        <h1 className="mb-1 mt-[5px] text-[24px] font-semibold leading-tight tracking-[-.04em] sm:text-[27px]">Review and pay</h1>
        <p className="m-0 text-sm text-zinc-500 dark:text-[#a3a3aa]">Your order</p>
        <div className="mt-[18px] grid gap-6 sm:mt-[25px] sm:grid-cols-[1.3fr_.7fr] sm:gap-[70px]">
          <CheckoutLineItems checkout={checkout} />
          <CheckoutSummaryCard checkout={checkout} />
        </div>
      </article>

      <AlreadyOrderedModal
        open={checkout.showDuplicateModal}
        onOpenChange={(open) => { if (!open) checkout.closeDuplicateModal(); }}
        cartItems={checkout.items}
      />
    </>
  );
}

function EmptyCart() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-3xl bg-card px-5 py-16 text-center ring-1 ring-zinc-200/60 dark:ring-white/[0.04]">
      <Icon icon="solar:bag-cross-linear" className="h-14 w-14 text-primary/50" />
      <div>
        <h2 className="text-xl font-semibold">Nothing to check out</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Add a few dishes to your cart before heading here.
        </p>
      </div>
      <Button asChild className="focus-visible:ring-2 focus-visible:ring-primary/50">
        <Link href="/food">Browse menu</Link>
      </Button>
    </div>
  );
}
