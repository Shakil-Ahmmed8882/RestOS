"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import { clearCart } from "@/redux/slices/cartSlice";
import { baseApi } from "@/redux/featureApi/baseApi";
import { API_CACHE_TAGS } from "@/cache/API_CACHE_KEY";
import { CHECKOUT_STORAGE_KEYS } from "@/modules/checkout/hooks/usePlaceOrderAndPay";

type PendingItem = { id: string; name: string; quantity: number; price: number };

export function PaymentSuccessLayout() {
  const search = useSearchParams();
  const dispatch = useAppDispatch();
  const [orderIds, setOrderIds] = useState<string[]>([]);
  const [items, setItems] = useState<PendingItem[]>([]);
  const [amount, setAmount] = useState<string | null>(null);
  const transactionId = search.get("transactionId") ?? "";
  const shortTxn = transactionId ? `${transactionId.slice(0, 8)}…${transactionId.slice(-6)}` : null;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0) || orderIds.length;
  const orderLabel = items.length === 1 ? items[0].name : items.length > 1 ? items.map((item) => item.name).join(", ") : null;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const rawIds = sessionStorage.getItem(CHECKOUT_STORAGE_KEYS.pendingOrderIds);
    if (rawIds) { try { setOrderIds(JSON.parse(rawIds)); } catch { /* ignore malformed checkout state */ } }
    const rawItems = sessionStorage.getItem(CHECKOUT_STORAGE_KEYS.pendingItems);
    if (rawItems) { try { setItems(JSON.parse(rawItems)); } catch { /* ignore malformed checkout state */ } }
    const rawTotal = sessionStorage.getItem(CHECKOUT_STORAGE_KEYS.pendingTotal);
    if (rawTotal && Number.isFinite(Number(rawTotal))) setAmount(Number(rawTotal).toFixed(2));
    dispatch(clearCart());
    dispatch(baseApi.util.invalidateTags([API_CACHE_TAGS.PAYMENT_HISTORY, API_CACHE_TAGS.ORDER_LIST, API_CACHE_TAGS.ORDER_PENDING, API_CACHE_TAGS.ORDER_PURCHASED, API_CACHE_TAGS.ORDER_SUMMARY]));
    sessionStorage.removeItem(CHECKOUT_STORAGE_KEYS.pendingOrderIds);
    sessionStorage.removeItem(CHECKOUT_STORAGE_KEYS.pendingTxnId);
    sessionStorage.removeItem(CHECKOUT_STORAGE_KEYS.pendingTotal);
    sessionStorage.removeItem(CHECKOUT_STORAGE_KEYS.pendingItems);
  }, [dispatch]);

  return (
    <main className="grid min-h-screen place-items-center bg-zinc-50 px-4 py-[26px] text-zinc-950 dark:bg-[#101012] dark:text-[#f5f5f6] sm:px-6">
      <article className="w-full max-w-[980px] rounded-[20px] bg-white px-6 py-6 dark:bg-[#17171a] sm:px-[38px] sm:py-8">
        <header className="grid gap-4 border-b border-zinc-300 pb-5 dark:border-[#303035] sm:grid-cols-[1fr_auto] sm:items-center sm:gap-[25px] sm:pb-[22px]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[.13em] text-zinc-500 dark:text-[#a3a3aa]">Payment confirmed · Paid</p>
            <h1 className="mb-1.5 mt-1 text-2xl font-semibold leading-tight tracking-[-.04em] sm:text-[27px]">Your order is in the kitchen.</h1>
            <p className="m-0 text-sm leading-relaxed text-zinc-500 dark:text-[#a3a3aa]">We’ll keep you updated as it moves along.</p>
          </div>
          {amount && <div className="sm:text-right"><p className="text-[11px] font-semibold uppercase tracking-[.13em] text-zinc-500 dark:text-[#a3a3aa]">Amount paid</p><p className="m-0 mt-1 text-[29px] font-semibold leading-tight tracking-[-.03em] tabular-nums sm:text-[32px]">৳{amount}</p></div>}
        </header>

        <div className="grid gap-5 pt-5 sm:grid-cols-[1.2fr_.8fr] sm:gap-[50px] sm:pt-[21px]">
          <section aria-label="Payment record" className="grid content-start gap-x-[30px] sm:grid-cols-2">
            {orderLabel && <div className="border-b border-zinc-300 py-[13px] dark:border-[#303035]"><span className="mb-1 block text-[11px] text-zinc-500 dark:text-[#a3a3aa]">Order</span><strong className="text-sm">{orderLabel}</strong></div>}
            <div className="border-b border-zinc-300 py-[13px] dark:border-[#303035]"><span className="mb-1 block text-[11px] text-zinc-500 dark:text-[#a3a3aa]">Items</span><strong className="text-sm">{itemCount} item{itemCount === 1 ? "" : "s"} confirmed</strong></div>
            <div className="border-b border-zinc-300 py-[13px] dark:border-[#303035]"><span className="mb-1 block text-[11px] text-zinc-500 dark:text-[#a3a3aa]">Status</span><strong className="text-sm">Paid</strong></div>
            {shortTxn && <div className="min-w-0 border-b border-zinc-300 py-[13px] dark:border-[#303035]"><span className="mb-1 block text-[11px] text-zinc-500 dark:text-[#a3a3aa]">Transaction</span><span className="block break-all font-mono text-xs">{shortTxn}</span></div>}
          </section>
          <nav className="grid content-center gap-[10px]">
            <Link href="/user/dashboard/purchasedList" className="flex min-h-12 items-center justify-center rounded-[10px] bg-[#d61e71] px-5 text-sm font-semibold text-white hover:bg-[#bd185f]">View my purchases</Link>
            <Link href="/food" className="flex min-h-12 items-center justify-center rounded-[10px] bg-zinc-100 px-5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 dark:bg-[#252529] dark:text-[#f5f5f6] dark:hover:bg-[#303035]">Browse more food</Link>
            <p className="m-0 text-center text-[11px] text-zinc-500 dark:text-[#a3a3aa]">Secured by SSLCommerz</p>
          </nav>
        </div>
      </article>
    </main>
  );
}
