"use client";

import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import type { usePlaceOrderAndPay } from "@/modules/checkout/hooks/usePlaceOrderAndPay";

type Props = { checkout: ReturnType<typeof usePlaceOrderAndPay> };

export function CheckoutSummaryCard({ checkout }: Props) {
  const { subtotal, isLoading, phase, run } = checkout;
  const buttonLabel = phase === "placing" ? "Placing order…" : phase === "redirecting" ? "Redirecting…" : "Pay securely";

  return (
    <aside>
      <p className="text-[11px] font-semibold uppercase tracking-[.13em] text-zinc-500 dark:text-[#a3a3aa]">Order summary</p>
      <div className="mt-[11px] border-t border-zinc-300 pt-[11px] dark:border-[#303035]">
        <div className="flex items-center justify-between gap-[18px] py-[10px] text-sm"><span className="text-zinc-500 dark:text-[#a3a3aa]">Subtotal</span><span className="tabular-nums">৳{subtotal.toFixed(2)}</span></div>
        <div className="flex items-center justify-between gap-[18px] py-[10px] text-sm"><span className="text-zinc-500 dark:text-[#a3a3aa]">Delivery</span><span className="text-right text-xs text-zinc-500 dark:text-[#a3a3aa]">Calculated at delivery</span></div>
        <div className="mt-[6px] flex items-center justify-between gap-[18px] border-t border-zinc-300 py-[17px] text-base font-semibold dark:border-[#303035]"><span>Total</span><strong className="text-[22px] tabular-nums">৳{subtotal.toFixed(2)}</strong></div>
        <Button type="button" onClick={run} disabled={isLoading || checkout.items.length === 0} className="h-[49px] w-full rounded-[11px] bg-[#d61e71] font-semibold text-white hover:bg-[#bd185f] focus-visible:ring-2 focus-visible:ring-primary/60">
          {isLoading ? <span className="flex items-center justify-center gap-2"><Icon icon="svg-spinners:ring-resize" className="h-4 w-4" />{buttonLabel}</span> : <span className="flex items-center justify-center gap-2">{buttonLabel}<Icon icon="solar:arrow-right-linear" className="h-4 w-4" /></span>}
        </Button>
        <p className="mt-[14px] text-[11px] text-zinc-500 dark:text-[#a3a3aa]">Secured by SSLCommerz — bKash, Nagad, Rocket, cards.</p>
      </div>
    </aside>
  );
}
