"use client";

import type { usePlaceOrderAndPay } from "@/modules/checkout/hooks/usePlaceOrderAndPay";

type Props = { checkout: ReturnType<typeof usePlaceOrderAndPay> };

export function CheckoutLineItems({ checkout }: Props) {
  const { items } = checkout;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section>
      <p className="text-[11px] font-semibold uppercase tracking-[.13em] text-zinc-500 dark:text-[#a3a3aa]">{itemCount} item{itemCount === 1 ? "" : "s"}</p>
      {items.map((item) => (
        <div key={item.id} className="grid grid-cols-[42px_minmax(0,1fr)_auto] items-center gap-[14px] border-b border-zinc-300 py-[18px] dark:border-[#303035] max-sm:grid-cols-[36px_minmax(0,1fr)_auto] max-sm:gap-[10px]">
          <span className="grid h-[38px] w-[38px] place-items-center rounded-[10px] bg-zinc-100 font-semibold text-primary dark:bg-[#232327] max-sm:h-[34px] max-sm:w-[34px]">{item.quantity}</span>
          <strong className="min-w-0 truncate text-sm">{item.name}</strong>
          <strong className="tabular-nums">৳{(item.price * item.quantity).toFixed(2)}</strong>
        </div>
      ))}
      <div className="mt-[14px] flex items-center gap-2 text-[11px] text-zinc-500 dark:text-[#a3a3aa]">
        <span>Secure payment with bKash, Nagad, Rocket or cards.</span>
        <img src="/images/payment-logos/sslcommerz.png" alt="SSLCommerz" className="ml-auto h-[35px] w-[94px] object-contain" />
      </div>
    </section>
  );
}
