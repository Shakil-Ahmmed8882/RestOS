"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useInitiatePaymentMutation } from "@/redux/featureApi/paymentApi";
import { CHECKOUT_STORAGE_KEYS } from "@/modules/checkout/hooks/usePlaceOrderAndPay";

type ErrorVariant = "failed" | "cancelled" | "verification";
type Props = { variant: ErrorVariant };

const COPY = {
  failed: { badge: "Payment failed", title: "Something went wrong", body: "The payment couldn’t be completed. No money was taken. Your cart and open orders are safe — try again whenever you’re ready.", primaryCta: "Retry payment", state: "Your cart and open orders are safe" },
  cancelled: { badge: "Cancelled", title: "Payment cancelled", body: "You chose to stop the payment. No charge was made. Your cart is waiting — come back whenever you’re ready.", primaryCta: "Back to cart", state: "Your cart is waiting" },
  verification: { badge: "Checking payment", title: "Payment status is not confirmed yet", body: "The gateway returned you to RestOS, but we couldn’t verify the payment yet. Don’t retry yet. Check Purchases for a status update, or contact support with this reference.", primaryCta: "Check payment status", state: "" },
} as const;

export function PaymentErrorLayout({ variant }: Props) {
  const copy = COPY[variant];
  const router = useRouter();
  const [pendingOrderIds, setPendingOrderIds] = useState<string[]>([]);
  const [initiatePayment, { isLoading: retrying }] = useInitiatePaymentMutation();

  useEffect(() => {
    const raw = sessionStorage.getItem(CHECKOUT_STORAGE_KEYS.pendingOrderIds);
    if (raw) { try { setPendingOrderIds(JSON.parse(raw)); } catch { /* ignore malformed checkout state */ } }
  }, []);

  const retry = async () => {
    if (!pendingOrderIds.length) {
      toast.error("No orders to retry. Please go back to your cart.");
      router.push("/cart");
      return;
    }
    try {
      const body = pendingOrderIds.length === 1 ? { orderId: pendingOrderIds[0] } : { orderIds: pendingOrderIds };
      const response = await initiatePayment(body).unwrap();
      const url = response?.data?.paymentUrl;
      if (!url) throw new Error("Gateway did not return a redirect URL.");
      window.location.href = url;
    } catch (error) {
      const err = error as { data?: { message?: string }; message?: string };
      toast.error(err?.data?.message ?? err?.message ?? "Could not restart payment. Try again in a moment.");
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-zinc-50 px-4 py-[25px] text-zinc-950 dark:bg-[#101012] dark:text-[#f5f5f6] sm:px-6">
      <article className="w-full max-w-[960px] rounded-[20px] bg-white px-6 pb-6 dark:bg-[#17171a] sm:px-[38px] sm:pb-8">
        <header className="grid items-end gap-4 border-b border-zinc-300 py-6 dark:border-[#303035] sm:grid-cols-[1fr_auto] sm:gap-7 sm:pb-[25px] sm:pt-[34px]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[.13em] text-zinc-500 dark:text-[#a3a3aa]">{copy.badge}</p>
            <h1 className="mb-[7px] mt-[5px] text-2xl font-semibold leading-tight tracking-[-.04em] sm:text-[29px]">{copy.title}</h1>
            <p className="m-0 max-w-[560px] text-sm leading-[1.65] text-zinc-600 dark:text-[#b5b5bb]">{copy.body}</p>
          </div>
          {copy.state && <span className="text-xs font-semibold text-primary sm:whitespace-nowrap">{copy.state}</span>}
        </header>
        <footer className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-[22px] sm:pt-[23px]">
          <p className="m-0 text-xs text-zinc-500 dark:text-[#a3a3aa]">Secured by SSLCommerz</p>
          <nav className="grid gap-2 sm:flex sm:gap-[10px]">
            {variant === "verification" ? (
              <Link href="/user/dashboard/purchasedList" className="inline-flex h-[46px] items-center justify-center rounded-[10px] bg-[#d61e71] px-[18px] text-sm font-semibold text-white hover:bg-[#bd185f]">{copy.primaryCta}</Link>
            ) : variant === "cancelled" ? (
              <Link href="/cart" className="inline-flex h-[46px] items-center justify-center rounded-[10px] bg-[#d61e71] px-[18px] text-sm font-semibold text-white hover:bg-[#bd185f]">{copy.primaryCta}</Link>
            ) : (
              <button type="button" onClick={() => void retry()} disabled={retrying} className="inline-flex h-[46px] items-center justify-center rounded-[10px] bg-[#d61e71] px-[18px] text-sm font-semibold text-white hover:bg-[#bd185f] disabled:opacity-60">{retrying ? "Redirecting…" : copy.primaryCta}</button>
            )}
            {variant !== "verification" && <Link href="/user/dashboard/purchasedList" className="inline-flex h-[46px] items-center justify-center rounded-[10px] bg-zinc-100 px-[18px] text-sm font-semibold text-zinc-950 hover:bg-zinc-200 dark:bg-[#252529] dark:text-[#f5f5f6] dark:hover:bg-[#303035]">View purchases</Link>}
          </nav>
        </footer>
      </article>
    </main>
  );
}
