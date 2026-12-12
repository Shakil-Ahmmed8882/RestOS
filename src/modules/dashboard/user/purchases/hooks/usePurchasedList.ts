"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAppSelector } from "@/redux/hooks";
import { useGetPaymentHistoryQuery, useGetPaymentHistorySummaryQuery } from "@/redux/featureApi/paymentApi";
import { useGetAllOrderSummaryQuery } from "@/redux/featureApi/orderApi";
import type { PaymentDoc, PaymentStatus, PurchasesFilter } from "@/modules/dashboard/user/purchases/types";

interface OrderSummaryShape {
  totalPurchasePrice?: number;
  totalPurchaseCount?: number;
  totalOrderPrice?: number | string;
  totalOrderCount?: number;
}

export function usePurchasedList() {
  const user = useAppSelector((s) => s.auth.user);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<PurchasesFilter>("completed");
  const [loadedRows, setLoadedRows] = useState<PaymentDoc[]>([]);
  const requestedPage = useRef<number | null>(null);
  const limit = 10;

  const historyQuery = useGetPaymentHistoryQuery({ page, limit });
  const paymentSummaryQuery = useGetPaymentHistorySummaryQuery();
  // Summary query is isolated — its failure must not crash the whole page.
  // Skip entirely when userId is absent to avoid a 400 "Invalid ID" from server.
  const summaryQuery = useGetAllOrderSummaryQuery(
    { userId: user?.id ?? "" },
    { skip: !user?.id },
  );

  const meta = historyQuery.data?.meta;

  useEffect(() => {
    const result = historyQuery.data;
    if (!result || result.meta?.page !== page) return;
    requestedPage.current = null;
    setLoadedRows((current) => {
      if (page === 1) return result.data;
      const seen = new Set(current.map((row) => row._id));
      return [...current, ...result.data.filter((row) => !seen.has(row._id))];
    });
  }, [historyQuery.data, page]);

  useEffect(() => {
    if (historyQuery.isError) requestedPage.current = null;
  }, [historyQuery.isError]);

  const allRows = loadedRows;

  const filtered = useMemo(() => {
    if (filter === "all") return allRows;
    return allRows.filter((row) => row?.status === (filter as PaymentStatus));
  }, [allRows, filter]);

  const loadedCounts = useMemo(() => {
    return allRows.reduce(
      (acc, row) => {
        const status = (row?.status ?? "") as PaymentStatus;
        if (status === "completed") acc.completed += 1;
        else if (status === "pending") acc.pending += 1;
        acc.all += 1;
        return acc;
      },
      { completed: 0, pending: 0, all: 0 },
    );
  }, [allRows]);
  const counts = paymentSummaryQuery.data?.data ?? loadedCounts;

  const summaryRaw = (summaryQuery.data as { data?: OrderSummaryShape } | undefined)?.data;
  const summary = {
    totalPurchasePrice: Number(summaryRaw?.totalPurchasePrice ?? 0),
    totalPurchaseCount: Number(summaryRaw?.totalPurchaseCount ?? 0),
    totalOrderPrice: Number(summaryRaw?.totalOrderPrice ?? 0),
    totalOrderCount: Number(summaryRaw?.totalOrderCount ?? 0),
  };

  const hasMore = page < (meta?.pages ?? 1);
  const loadMore = useCallback(() => {
    if (requestedPage.current !== null || historyQuery.isFetching || !hasMore) return;
    requestedPage.current = page + 1;
    setPage(page + 1);
  }, [hasMore, historyQuery.isFetching, page]);

  return {
    user,
    rows: filtered,
    allRows,
    counts,
    summary,
    meta,
    filter,
    setFilter,
    page,
    setPage,
    hasMore,
    loadMore,
    isFetching: historyQuery.isFetching,
    isLoading: historyQuery.isLoading,
    // Summary errors are deliberately excluded — a failed summary must not
    // trigger DataBoundary's error boundary and hide the full purchases list.
    isError: historyQuery.isError,
    refetch: historyQuery.refetch,
    isSummaryLoading: summaryQuery.isLoading,
  };
}
