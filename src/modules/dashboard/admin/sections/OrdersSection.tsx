"use client";

import { useCallback, useMemo } from "react";
import { Icon } from "@iconify/react";
import { toast } from "sonner";
import type { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/modules/dashboard/shared/sections/DataTable";
import {
  default as orderApi,
  useUpdateOrderMutation,
  useDeleteOrderMutation,
} from "@/redux/featureApi/orderApi";
import { useAppDispatch } from "@/redux/hooks";
import { formatBDT } from "@/lib/currency";
import { DataBoundary } from "@/components/rest-os-ui/layouts/wrapper/DataBoundary";
import { BaseSkeleton } from "@/components/rest-os-ui/placeholder/skeletons/BaseSkeleton";
import { useInfiniteScrollController } from "@/components/rest-os-ui/infinite-scroll";

const PAGE_LIMIT = 25;

export type OrderStatus = "pending" | "confirmed" | "canceled";

interface OrderRow {
  _id: string;
  status: OrderStatus;
  totalPrice?: number;
  user?: { name?: string; email?: string };
  createdAt?: string;
}

const STATUS_VARIANT: Record<OrderStatus, "default" | "secondary" | "outline"> = {
  pending: "secondary",
  confirmed: "default",
  canceled: "secondary",
};

export function OrdersTableSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 rounded-xl bg-card px-4 py-4 shadow-sm shadow-zinc-900/[0.035] dark:shadow-black/15"
        >
          <BaseSkeleton className="h-3 w-16" />
          <div className="flex-1 space-y-1.5">
            <BaseSkeleton className="h-3.5 w-32" />
            <BaseSkeleton className="h-3 w-40" />
          </div>
          <BaseSkeleton className="h-3 w-14" />
          <BaseSkeleton className="h-5 w-20 rounded-full" />
          <BaseSkeleton className="h-3 w-24" />
          <BaseSkeleton className="h-8 w-24 rounded-md" />
        </div>
      ))}
    </div>
  );
}

export function OrdersSection({
  filterStatus,
  filterStatuses,
  filterPaymentStatus,
}: {
  filterStatus?: OrderStatus;
  filterStatuses?: OrderStatus[];
  filterPaymentStatus?: "pending" | "completed" | "failed" | "cancelled";
}) {
  const dispatch = useAppDispatch();
  const statuses = useMemo(
    () => filterStatuses?.length ? [...filterStatuses] : [filterStatus],
    [filterStatuses, filterStatus],
  );
  const fetchPage = useCallback(async (page: number) => {
    const responses = await Promise.all(statuses.map(async (status) => {
      const args = [{ name: "page", value: String(page) }, { name: "limit", value: String(PAGE_LIMIT) }, { name: "sort", value: "-createdAt" }];
      if (status) args.push({ name: "status", value: status });
      if (filterPaymentStatus) args.push({ name: "paymentStatus", value: filterPaymentStatus });
      return dispatch(orderApi.endpoints.getAllOrders.initiate(args, { forceRefetch: true })).unwrap();
    }));
    const items = responses.flatMap((response) => response.data?.result ?? [])
      .map((order): OrderRow => ({
        _id: order._id,
        status: order.status ?? "pending",
        totalPrice: order.totalPrice,
        user: typeof order.user === "object" && order.user ? order.user : undefined,
        createdAt: order.createdAt,
      }));
    const total = Math.max(...responses.map((response) => response.data?.meta?.total ?? 0));
    items.sort((a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime());
    return { items, hasMore: page * PAGE_LIMIT < total };
  }, [dispatch, filterPaymentStatus, statuses]);
  const list = useInfiniteScrollController<OrderRow>({ fetchPage });
  const {
    items: rows,
    status: listStatus,
    hasMore,
    loadMore,
    retry,
    replaceItem,
    removeItem,
  } = list;
  const [updateOrder] = useUpdateOrderMutation();
  const [deleteOrder] = useDeleteOrderMutation();

  const columns = useMemo<ColumnDef<OrderRow>[]>(
    () => [
      {
        header: "Order",
        accessorKey: "_id",
        cell: ({ row }) => <span className="font-mono text-xs">#{row.original._id?.slice(-6).toUpperCase()}</span>,
      },
      {
        header: "Customer",
        accessorKey: "user.name",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.user?.name ?? "Guest"}</p>
            <p className="text-xs text-muted-foreground">{row.original.user?.email}</p>
          </div>
        ),
      },
      {
        header: "Total",
        accessorKey: "totalPrice",
        cell: ({ row }) => formatBDT(row.original.totalPrice),
      },
      {
        header: "Status",
        accessorKey: "status",
        cell: ({ row }) => <Badge variant={STATUS_VARIANT[row.original.status] ?? "outline"}>{row.original.status}</Badge>,
      },
      {
        header: "Placed",
        accessorKey: "createdAt",
        cell: ({ row }) =>
          row.original.createdAt ? new Date(row.original.createdAt).toLocaleString() : "—",
      },
      {
        header: "",
        id: "actions",
        cell: ({ row }) => (
          <div className="flex justify-end gap-1">
            <select
              defaultValue={row.original.status}
              onChange={async (e) => {
                try {
                  const status = e.target.value as OrderStatus;
                  await updateOrder({ id: row.original._id, data: { status } }).unwrap();
                  const matchesPage = !filterStatus && !filterStatuses?.length || statuses.includes(status);
                  if (matchesPage) {
                    replaceItem((order) => order._id === row.original._id, { ...row.original, status });
                  } else {
                    removeItem((order) => order._id === row.original._id);
                  }
                  toast.success("Order updated");
                } catch (err: any) {
                  toast.error(err?.data?.message ?? "Failed");
                }
              }}
              className="h-9 rounded-lg border-0 bg-zinc-100 px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:bg-white/[0.06]"
            >
              <option value="pending">pending</option>
              <option value="confirmed">confirmed</option>
              <option value="canceled">canceled</option>
            </select>
            <Button
              variant="ghost"
              size="icon"
              onClick={async () => {
                if (!window.confirm("Delete this order?")) return;
                try {
                  await deleteOrder(row.original._id).unwrap();
                  removeItem((order) => order._id === row.original._id);
                  toast.success("Deleted");
                } catch (e: any) {
                  toast.error(e?.data?.message ?? "Failed");
                }
              }}
            >
              <Icon icon="solar:trash-bin-trash-linear" className="h-4 w-4 text-muted-foreground transition-colors hover:text-primary" />
            </Button>
          </div>
        ),
      },
    ],
    [updateOrder, deleteOrder, filterStatus, filterStatuses, statuses, replaceItem, removeItem],
  );

  return (
    <DataBoundary
      isLoading={!rows.length && (listStatus === "idle" || listStatus === "loading")}
      isError={!rows.length && listStatus === "error"}
      onReset={retry}
      skeleton={<OrdersTableSkeleton />}
    >
      <div className="space-y-3">
        <DataTable columns={columns} data={rows} isLoading={false} emptyMessage="No orders found." />
        {rows.length > 0 && hasMore && (
          <Button variant="ghost" onClick={loadMore} disabled={listStatus === "loading"} className="min-h-11 w-full rounded-xl bg-silk-with-hover text-foreground hover:bg-silk-with-hover/80">
            {listStatus === "loading" ? "Loading more orders…" : "Load more orders"}
          </Button>
        )}
        {rows.length > 0 && listStatus === "error" && (
          <Button variant="ghost" onClick={retry} className="min-h-11 w-full rounded-xl bg-silk-with-hover text-foreground hover:bg-silk-with-hover/80">
            Couldn’t load more orders. Retry
          </Button>
        )}
      </div>
    </DataBoundary>
  );
}
