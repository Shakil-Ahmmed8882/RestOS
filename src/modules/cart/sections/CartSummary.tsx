"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAppSelector } from "@/redux/hooks";
import { PaymentDemoModal } from "@/modules/cart/sections/payment-demo/PaymentDemoModal";

export function CartSummary() {
  const items = useAppSelector((s) => s.cart.items);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const [open, setOpen] = useState(false);

  return (
    <>
      <Card className="space-y-6 rounded-2xl border-0 bg-card p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6 lg:sticky lg:top-24 dark:shadow-[0_1px_3px_rgba(0,0,0,0.16)]">
        <h2 className="text-xl font-semibold tracking-tight">Order summary</h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>৳{subtotal.toFixed(2)}</span>
          </div>
        </div>
        <Separator className="bg-black/[0.025] dark:bg-white/[0.025]" />
        <div className="flex items-baseline justify-between text-lg font-bold">
          <span>Total</span>
          <span>৳{subtotal.toFixed(2)}</span>
        </div>
        <Button
          size="lg"
          className="mt-1 h-12 w-full text-base font-semibold"
          disabled={items.length === 0}
          onClick={() => setOpen(true)}
        >
          Proceed to checkout
        </Button>
      </Card>

      <PaymentDemoModal open={open} setOpen={setOpen} />
    </>
  );
}
