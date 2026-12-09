"use client";

import { Icon } from "@iconify/react";
import { BaseImage } from "@/components/common/BaseImage";
import { Button } from "@/components/ui/button";
import { removeFromCart, updateQuantity } from "@/redux/slices/cartSlice";
import type { usePlaceOrderAndPay } from "@/modules/checkout/hooks/usePlaceOrderAndPay";

type Props = {
  checkout: ReturnType<typeof usePlaceOrderAndPay>;
};

export function CheckoutLineItems(props: Props) {
  const { checkout } = props;
  const { items, dispatch } = checkout;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-semibold tracking-tight">Your items</h2>
        <span className="text-xs text-muted-foreground">
          {items.length} item{items.length === 1 ? "" : "s"}
        </span>
      </div>

      <ul className="space-y-2.5">
        {items.map((item) => {
          const lineTotal = item.price * item.quantity;
          return (
            <li
              key={item.id}
              className="relative grid grid-cols-[64px_minmax(0,1fr)_auto] grid-rows-2 items-center gap-x-3 gap-y-2 rounded-2xl bg-card p-3 ring-1 ring-zinc-200/60 dark:ring-white/[0.04] sm:flex sm:gap-4 sm:p-4"
            >
              <BaseImage
                src={item.image ?? null}
                alt={item.name}
                fill
                sizes="72px"
                containerClassName="col-start-1 row-span-2 h-16 w-16 shrink-0 rounded-xl bg-muted sm:h-[72px] sm:w-[72px]"
              />
              <div className="col-start-2 row-start-1 min-w-0 pr-8 sm:flex-1 sm:pr-0">
                <h3 className="line-clamp-1 text-sm font-semibold text-foreground">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                  ${item.price.toFixed(2)} each
                </p>
              </div>

              <div className="col-start-2 row-start-2 flex w-fit items-center gap-1 rounded-full bg-muted px-1 py-0.5 sm:ml-auto">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 rounded-full text-muted-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/50"
                  onClick={() =>
                    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                  }
                  aria-label="Decrease quantity"
                >
                  <Icon icon="solar:minus-linear" className="h-3.5 w-3.5" />
                </Button>
                <span className="w-7 text-center text-sm font-semibold tabular-nums">
                  {item.quantity}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 rounded-full text-muted-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/50"
                  onClick={() =>
                    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                  }
                  aria-label="Increase quantity"
                >
                  <Icon icon="solar:add-circle-linear" className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="col-start-3 row-start-2 w-auto text-right text-sm font-semibold tabular-nums sm:w-20">
                ${lineTotal.toFixed(2)}
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 h-8 w-8 text-muted-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/50 sm:static"
                onClick={() => dispatch(removeFromCart(item.id))}
                aria-label={`Remove ${item.name}`}
              >
                <Icon icon="solar:trash-bin-trash-bold-duotone" className="h-4 w-4" />
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
