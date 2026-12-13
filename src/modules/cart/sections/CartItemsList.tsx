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
    <div className="space-y-4">
      {items.map((item) => (
        <article key={item.id} className="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-5 rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:flex sm:gap-5 sm:p-6 dark:shadow-[0_1px_3px_rgba(0,0,0,0.16)]">
          <BaseImage
            src={item.image ?? null}
            alt={item.name}
            fill
            sizes="80px"
            containerClassName="h-16 w-16 shrink-0 rounded-xl bg-zinc-100/80 dark:bg-white/[0.045] sm:h-20 sm:w-20"
            className="object-contain p-1"
          />
          <div className="min-w-0 pr-10 sm:flex-1 sm:pr-0">
            <h3 className="line-clamp-2 text-sm font-semibold leading-5 sm:text-base">{item.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">৳{item.price.toFixed(2)}</p>
          </div>
          <div className="col-span-2 flex w-fit items-center justify-center rounded-full bg-silk p-0.5 sm:ml-auto sm:col-auto">
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Decrease quantity of ${item.name}`}
              className="h-10 w-10 cursor-pointer rounded-full focus-visible:ring-2 focus-visible:ring-primary/50"
              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
            >
              <Icon icon="solar:minus-linear" className="h-4 w-4" />
            </Button>
            <span className="w-9 text-center text-sm font-semibold tabular-nums">{item.quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Increase quantity of ${item.name}`}
              className="h-10 w-10 cursor-pointer rounded-full focus-visible:ring-2 focus-visible:ring-primary/50"
              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
            >
              <Icon icon="solar:add-circle-linear" className="h-4 w-4" />
            </Button>
          </div>
          <p className="col-span-2 pt-3 text-right text-sm font-semibold tabular-nums sm:col-auto sm:w-24 sm:pt-0">৳{(item.price * item.quantity).toFixed(2)}</p>
          <Button aria-label={`Remove ${item.name} from cart`} variant="ghost" size="icon" className="absolute right-3 top-3 cursor-pointer rounded-full text-muted-foreground transition-colors hover:bg-zinc-100 hover:text-foreground dark:hover:bg-zinc-800 sm:static" onClick={() => dispatch(removeFromCart(item.id))}>
            <Icon icon="solar:trash-bin-trash-linear" className="h-4 w-4 text-current" />
          </Button>
        </article>
      ))}
    </div>
  );
}
