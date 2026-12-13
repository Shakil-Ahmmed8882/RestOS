"use client";

import { Icon } from "@iconify/react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ShowIf } from "@/components/common/ShowIf";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  useInitiatePaymentMutation,
  type PaymentDoc,
  type PaymentStatus,
} from "@/redux/featureApi/paymentApi";
import type { usePurchasedList } from "@/modules/dashboard/user/purchases/hooks/usePurchasedList";

type Props = {
  purchases: ReturnType<typeof usePurchasedList>;
};

function resolveOrderName(row: PaymentDoc): string {
  if (row?.orderId && typeof row.orderId === "object") {
    return row.orderId?.foodName ?? "Order";
  }
  return "Order";
}

function resolveOrderId(row: PaymentDoc): string | null {
  if (row?.orderId && typeof row.orderId === "object") return row.orderId._id ?? null;
  if (typeof row?.orderId === "string") return row.orderId;
  return null;
}

const STATUS_STYLE: Record<PaymentStatus, { label: string; chip: string; icon: string }> = {
  completed: {
    label: "Paid",
    chip: "bg-emerald-500/10 text-emerald-700/80 dark:text-emerald-300/80",
    icon: "solar:check-circle-bold-duotone",
  },
  pending: {
    label: "Awaiting payment",
    chip: "bg-primary/10 text-primary",
    icon: "solar:clock-circle-bold-duotone",
  },
  failed: {
    label: "Failed",
    chip: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
    icon: "solar:shield-warning-bold-duotone",
  },
  cancelled: {
    label: "Cancelled",
    chip: "bg-zinc-200/60 text-muted-foreground dark:bg-white/[0.06]",
    icon: "solar:close-circle-bold-duotone",
  },
};

function statusStyleFor(status: PaymentStatus) {
  return STATUS_STYLE[status as keyof typeof STATUS_STYLE] ?? STATUS_STYLE.cancelled;
}

function formatDate(iso?: string | null) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "—";
  }
}

export function PurchasesList(props: Props) {
  const { purchases } = props;
  const { rows, allRows, filter, hasMore, loadMore, isFetching, meta } = purchases;
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasMore) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) loadMore();
    }, { rootMargin: "240px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);
  const [initiatePayment, { isLoading: paying }] = useInitiatePaymentMutation();

  const resumePayment = async (orderId: string | null) => {
    if (!orderId) {
      toast.error("This order is missing — please contact support.");
      return;
    }
    try {
      const res = await initiatePayment({ orderId }).unwrap();
      const url = res?.data?.paymentUrl;
      if (!url) throw new Error("Gateway did not return a redirect URL.");
      window.location.href = url;
    } catch (err) {
      const message =
        (err as { data?: { message?: string }; message?: string })?.data?.message ??
        (err as { message?: string })?.message ??
        "Couldn't restart payment.";
      toast.error(message);
    }
  };

  return (
    <>
    {rows.length === 0 && allRows.length === 0 && !hasMore ? <EmptyState filter={filter} /> : null}
    {rows.length > 0 || allRows.length > 0 ? (
    <div className="space-y-3 rounded-2xl bg-card p-3 shadow-sm shadow-zinc-900/[0.025] dark:shadow-black/10">
    <ul className="space-y-2">
      {rows.map((row) => {
        if (!row?._id) return null;
        const verificationPending = Boolean(row.verificationPending);
        const statusStyles = statusStyleFor((row?.status ?? "cancelled") as PaymentStatus);
        const styles = verificationPending
          ? { ...statusStyles, label: "Verifying payment" }
          : statusStyles;
        const orderId = resolveOrderId(row);
        const orderName = resolveOrderName(row);
        const amount = Number(row?.amount ?? 0);

        return (
          <li
            key={row._id}
            className="group flex flex-col gap-3 rounded-xl bg-zinc-50/70 px-4 py-4 transition-colors hover:bg-zinc-100/80 dark:bg-white/[0.035] dark:hover:bg-white/[0.055] sm:flex-row sm:items-center sm:gap-4"
          >
            <div className="flex min-w-0 items-start gap-3 sm:flex-1 sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-silk-with-hover text-primary">
              <Icon icon={styles.icon} className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="line-clamp-1 text-sm font-semibold text-foreground">
                  {orderName}
                </p>
                <span className={`inline-flex min-h-6 items-center rounded-full px-2.5 py-1 text-xs font-medium ${styles.chip}`}>
                  {styles.label}
                </span>
              </div>
              <p className="mt-1 line-clamp-1 text-xs leading-5 text-muted-foreground">
                <span className="font-mono">{row?.transactionId ?? "—"}</span>
                <span className="mx-1.5 opacity-50">·</span>
                <span>{formatDate(row?.createdAt)}</span>
              </p>
            </div>
            </div>

            <div className="flex items-center justify-between gap-3 pl-[52px] sm:justify-end sm:pl-0">
            <div className="text-left sm:text-right">
              <p className="text-sm font-semibold tabular-nums text-foreground">
                ৳{amount.toFixed(2)}
              </p>
              <p className="text-xs text-muted-foreground">{row?.currency ?? "BDT"}</p>
            </div>

            <ShowIf condition={row?.status === "pending" && !!orderId && !verificationPending}>
              <Button
                size="sm"
                variant="ghost"
                disabled={paying}
                onClick={() => resumePayment(orderId)}
                className="bg-silk-with-hover text-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/50"
              >
                <Icon icon="solar:play-circle-bold-duotone" className="mr-1 h-4 w-4" />
                Resume
              </Button>
            </ShowIf>

            <ShowIf condition={row?.status === "completed" && !!orderId}>
              <Button asChild size="sm" variant="ghost" className="bg-silk-with-hover text-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/50">
                <Link href={`/food-details/${orderId}`}>
                  <Icon icon="solar:arrow-right-up-linear" className="mr-1 h-4 w-4" />
                  Reorder
                </Link>
              </Button>
            </ShowIf>
            </div>
          </li>
        );
      })}
    </ul>
    {rows.length === 0 && allRows.length > 0 ? <p className="rounded-xl bg-zinc-50/70 px-4 py-5 text-center text-sm text-muted-foreground dark:bg-white/[0.035]">No payments match this filter yet.</p> : null}
    <div ref={loadMoreRef} className="py-4 text-center text-xs text-muted-foreground" aria-live="polite">
      {isFetching && allRows.length > 0 ? "Loading more payments…" : hasMore ? "Scroll to load more" : allRows.length > 0 ? `All ${meta?.total ?? allRows.length} payments loaded` : null}
    </div>
    </div>
    ) : null}
    </>
  );
}

function EmptyState({ filter }: { filter: string }) {
  const copy: Record<string, { title: string; description: string; cta?: { label: string; href: string } }> = {
    completed: {
      title: "No purchases yet",
      description: "Once you complete a payment, your receipts will land here.",
      cta: { label: "Browse menu", href: "/food" },
    },
    pending: {
      title: "Nothing awaiting payment",
      description: "Orders that started but didn’t finish payment will show up here.",
    },
    all: {
      title: "No payment activity",
      description: "We haven’t seen any payment attempts on your account.",
      cta: { label: "Browse menu", href: "/food" },
    },
  };
  const c = copy[filter] ?? copy.completed;

  return (
    <div className="dash-card flex flex-col items-center gap-4 rounded-2xl px-5 py-12 text-center sm:py-14">
      <Icon icon="solar:wallet-money-bold-duotone" className="h-12 w-12 text-muted-foreground/70" />
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-foreground">{c.title}</h3>
        <p className="text-sm text-muted-foreground">{c.description}</p>
      </div>
      <ShowIf condition={!!c.cta}>
        {c.cta ? (
          <Button asChild size="sm" className="mt-1">
            <Link href={c.cta.href}>{c.cta.label}</Link>
          </Button>
        ) : null}
      </ShowIf>
    </div>
  );
}
