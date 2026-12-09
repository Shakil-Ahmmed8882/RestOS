"use client";

import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { BaseImage } from "@/components/common/BaseImage";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { removeFromCart, updateQuantity } from "@/redux/slices/cartSlice";

export function CartItemsList() {
  const items = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.id} className="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl bg-card p-3 ring-1 ring-zinc-200/60 dark:ring-white/[0.04] sm:flex sm:gap-4 sm:p-4">
          <BaseImage
            src={item.image ?? null}
            alt={item.name}
            fill
            sizes="80px"
            containerClassName="h-16 w-16 shrink-0 rounded-xl bg-muted sm:h-20 sm:w-20"
          />
          <div className="min-w-0 pr-10 sm:flex-1 sm:pr-0">
            <h3 className="line-clamp-1 font-semibold">{item.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
          </div>
          <div className="col-span-2 flex items-center justify-center rounded-full bg-muted sm:ml-auto sm:col-auto">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 focus-visible:ring-2 focus-visible:ring-primary/50"
              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
            >
              <Icon icon="solar:minus-linear" className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 focus-visible:ring-2 focus-visible:ring-primary/50"
              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
            >
              <Icon icon="solar:add-circle-linear" className="h-4 w-4" />
            </Button>
          </div>
          <p className="col-span-2 text-right font-semibold tabular-nums sm:col-auto sm:w-20">${(item.price * item.quantity).toFixed(2)}</p>
          <Button variant="ghost" size="icon" className="absolute right-3 top-3 transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/50 sm:static" onClick={() => dispatch(removeFromCart(item.id))}>
            <Icon icon="solar:trash-bin-trash-linear" className="h-4 w-4 text-current" />
          </Button>
        </div>
      ))}
    </div>
  );
}
