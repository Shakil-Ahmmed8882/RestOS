"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { CustomSuspense } from "@/components/common/CustomSuspense";
import { ShowIf } from "@/components/common/ShowIf";
import { Button } from "@/components/ui/button";
import { BaseImage } from "@/components/common/BaseImage";
import { Skeleton } from "@/components/ui/skeleton";
import { useInitiatePaymentMutation } from "@/redux/featureApi/paymentApi";
import { toast } from "sonner";
import type { MyOrder } from "@/redux/featureApi/orderApi";
import type { useMyOrders } from "@/modules/dashboard/user/orders/hooks/useMyOrders";
import type { OrderStatusFilter } from "@/modules/dashboard/user/orders/types";

type Props = {
  orders: ReturnType<typeof useMyOrders>;
};

function formatBdt(n: number) {
  return `৳${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 2, minimumFractionDigits: 2 }).format(n)}`;
}

function formatDate(iso?: string | null) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("en-US", {
      day: "numeric", month: "short", year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "—";
  }
}

const STATUS: Record<MyOrder["status"], { label: string; chip: string; dot: string }> = {
  pending:   { label: "Pending",   chip: "bg-primary/10 text-primary",                                          dot: "bg-primary" },
  confirmed: { label: "Purchased", chip: "bg-emerald-500/10 text-emerald-700/80 dark:text-emerald-300/80", dot: "bg-emerald-500/70" },
  canceled:  { label: "Cancelled", chip: "bg-zinc-100 text-muted-foreground dark:bg-white/[0.06]",              dot: "bg-zinc-400" },
};

const PAYMENT_STATUS: Record<MyOrder["paymentStatus"], string> = {
  pending:   "Awaiting",
  completed: "Paid",
  failed:    "Failed",
  cancelled: "Cancelled",
};

function statusStyle(s: MyOrder["status"]) {
  return STATUS[s] ?? STATUS.canceled;
}

function TableRowSkeleton() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
      <tr key={i} className="border-b border-zinc-950/[0.035] dark:border-white/[0.025]">
          <td className="px-5 py-4">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 shrink-0 rounded-xl" />
              <Skeleton className="h-3.5 w-32" />
            </div>
          </td>
          <td className="px-5 py-4"><Skeleton className="h-3 w-6" /></td>
          <td className="px-5 py-4 text-right"><Skeleton className="ml-auto h-3 w-14" /></td>
          <td className="px-5 py-4 text-right"><Skeleton className="ml-auto h-3 w-14" /></td>
          <td className="px-5 py-4"><Skeleton className="h-5 w-16 rounded-full" /></td>
          <td className="px-5 py-4"><Skeleton className="h-3 w-14" /></td>
          <td className="px-5 py-4"><Skeleton className="h-3 w-20" /></td>
          <td className="px-5 py-4"><Skeleton className="h-7 w-16 rounded-lg" /></td>
        </tr>
      ))}
    </>
  );
}

function EmptyState({ tab }: { tab: OrderStatusFilter }) {
  const copy = {
    pending:   { icon: "solar:clock-circle-bold-duotone",   title: "No pending orders",  desc: "Add items to your cart to place a new order.", cta: { label: "Browse menu", href: "/food" } },
    confirmed: { icon: "solar:bag-check-bold-duotone",      title: "No purchases yet",   desc: "Once you complete a payment, your confirmed orders show here.", cta: { label: "Browse menu", href: "/food" } },
    canceled:  { icon: "solar:close-circle-bold-duotone",   title: "Nothing cancelled",  desc: "Cancelled orders will appear here for your records.", cta: null },
    all:       { icon: "solar:bag-3-bold-duotone",          title: "No orders found",    desc: "Try a different search term or tab.", cta: null },
  }[tab];

  return (
    <tr>
      <td colSpan={8}>
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <Icon icon={copy.icon} className="h-7 w-7 text-primary" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">{copy.title}</p>
            <p className="text-xs text-muted-foreground">{copy.desc}</p>
          </div>
          <ShowIf condition={!!copy.cta}>
            {copy.cta && (
              <Button asChild size="sm" className="mt-1">
                <Link href={copy.cta.href}>{copy.cta.label}</Link>
              </Button>
            )}
          </ShowIf>
        </div>
      </td>
    </tr>
  );
}

type OrderRowProps = {
  row: MyOrder;
  onPay: (orderId: string) => void;
  paying: boolean;
  payingId: string | null;
};

function OrderRow({ row, onPay, paying, payingId }: OrderRowProps) {
  const style = statusStyle(row.status);
  const food = row.food && typeof row.food === "object" ? row.food : null;
  const foodImage = food?.foodImage;
  const foodName = food?.foodName || row.foodName || "Food item";
  const foodId = food?._id ?? (typeof row.food === "string" ? row.food : null);
  const isThisRowPaying = paying && payingId === row._id;

  return (
    <tr className="group border-b border-zinc-950/[0.035] transition-colors hover:bg-zinc-950/[0.02] dark:border-white/[0.025] dark:hover:bg-white/[0.025]">
      {/* Food */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <BaseImage
            src={foodImage ?? null}
            alt={foodName}
            fill
            sizes="40px"
            containerClassName="h-10 w-10 shrink-0 rounded-xl"
          />
          <span className="line-clamp-1 text-sm font-medium text-foreground">{foodName}</span>
        </div>
      </td>
      {/* Qty */}
      <td className="px-5 py-4 text-sm text-muted-foreground">{row.quantity}</td>
      {/* Unit price */}
      <td className="px-5 py-4 text-right text-sm text-muted-foreground tabular-nums">
        {formatBdt(row.price)}
      </td>
      {/* Total */}
      <td className="px-5 py-4 text-right text-sm font-semibold tabular-nums text-foreground">
        {formatBdt(row.totalPrice)}
      </td>
      {/* Status */}
      <td className="px-5 py-4">
        <span className={`inline-flex min-h-7 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${style.chip}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
          {style.label}
        </span>
      </td>
      {/* Payment status */}
      <td className="px-5 py-4 text-xs text-muted-foreground">
        {PAYMENT_STATUS[row.paymentStatus] ?? row.paymentStatus}
      </td>
      {/* Date */}
      <td className="px-5 py-4 text-xs text-muted-foreground">{formatDate(row.createdAt)}</td>
      {/* Action */}
      <td className="px-5 py-4">
        <ShowIf condition={row.status === "pending"}>
          <Button
            size="sm"
            variant="ghost"
            disabled={isThisRowPaying}
            onClick={() => onPay(row._id)}
            className="h-8 gap-1.5 rounded-lg bg-silk-with-hover px-2.5 text-xs text-foreground hover:bg-zinc-100 hover:text-primary dark:hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <ShowIf
              condition={isThisRowPaying}
              fallback={
                <>
                  <Icon icon="solar:play-circle-bold-duotone" className="h-3.5 w-3.5" />
                  Pay
                </>
              }
            >
              <Icon icon="svg-spinners:ring-resize" className="h-3.5 w-3.5" />
            </ShowIf>
          </Button>
        </ShowIf>
        <ShowIf condition={row.status === "confirmed" && !!foodId}>
          <Button
            asChild
            size="sm"
            variant="ghost"
            className="h-8 gap-1.5 rounded-lg bg-silk-with-hover px-2.5 text-xs text-foreground hover:bg-zinc-100 hover:text-primary dark:hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <Link href={`/food-details/${foodId}`}>
              <Icon icon="solar:restart-bold-duotone" className="h-3.5 w-3.5" />
              Reorder
            </Link>
          </Button>
        </ShowIf>
      </td>
    </tr>
  );
}

export function OrdersTable(props: Props) {
  const { orders } = props;
  const { rows, isLoading, isFetching, isError, refetch, tab, meta, hasMore, loadMore } = orders;
  const [initiatePayment, { isLoading: paying }] = useInitiatePaymentMutation();
  const [payingId, setPayingId] = useState<string | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasMore || isError) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) loadMore();
    }, { rootMargin: "240px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, isError, loadMore]);

  const handlePay = async (orderId: string) => {
    setPayingId(orderId);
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
    } finally {
      setPayingId(null);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-sm shadow-zinc-900/[0.04] dark:shadow-black/20">
      <div className="overflow-x-auto" role="region" aria-label="Orders table" tabIndex={0}>
        <table className="w-full min-w-[720px] text-sm" aria-label="Orders">
          <thead>
            <tr className="border-b border-zinc-950/[0.035] bg-zinc-50/80 dark:border-white/[0.025] dark:bg-white/[0.025]">
              {["Food", "Qty", "Unit price", "Total", "Status", "Payment", "Placed", ""].map((h) => (
                <th
                  key={h}
                  className={`px-5 py-4 text-left text-xs font-semibold text-muted-foreground ${h === "Unit price" || h === "Total" ? "text-right" : ""}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-card">
            <CustomSuspense
              isLoading={isLoading}
              fallback={<TableRowSkeleton />}
            >
              <ShowIf
                condition={rows.length === 0 && !isError}
                fallback={
                  <>
                    {rows.map((row) => (
                      <OrderRow
                        key={row._id}
                        row={row}
                        onPay={handlePay}
                        paying={paying}
                        payingId={payingId}
                      />
                    ))}
                  </>
                }
              >
                <EmptyState tab={tab} />
              </ShowIf>
            </CustomSuspense>
          </tbody>
        </table>
      </div>

      <div ref={loadMoreRef} className="py-4 text-center text-xs text-muted-foreground" aria-live="polite">
        {isError ? (
          <div className="flex flex-col items-center gap-2">
            <span>Couldn’t load orders. Check your connection and retry.</span>
            <Button size="sm" variant="outline" disabled={isFetching} onClick={() => void refetch()}>
              {isFetching ? "Retrying…" : "Retry"}
            </Button>
          </div>
        ) : isFetching && rows.length > 0 ? "Loading more orders…" : hasMore ? "Scroll to load more" : meta?.total ? `All ${meta.total} orders loaded` : null}
      </div>
    </div>
  );
}
