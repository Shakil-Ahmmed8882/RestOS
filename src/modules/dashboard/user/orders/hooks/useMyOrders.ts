"use client";

import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { useGetMyOrdersQuery, useGetMyOrdersSummaryQuery } from "@/redux/featureApi/orderApi";
import type { MyOrder } from "@/redux/featureApi/orderApi";
import type { OrderStatusFilter } from "@/modules/dashboard/user/orders/types";

const LIMIT = 10;

export function useMyOrders() {
  const [tab, setTab]       = useState<OrderStatusFilter>("pending");
  const [search, setSearch] = useState("");
  const [page, setPage]     = useState(1);
  const debounceRef         = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loadedRows, setLoadedRows] = useState<MyOrder[]>([]);
  const requestedPage = useRef<number | null>(null);
  const filterKey = `${tab}|${debouncedSearch}`;
  const activeFilterKey = useRef(filterKey);

  useEffect(() => {
    if (activeFilterKey.current === filterKey) return;
    activeFilterKey.current = filterKey;
    setLoadedRows([]);
  }, [filterKey]);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setDebouncedSearch(value), 300);
  }, []);

  const handleTabChange = useCallback((t: OrderStatusFilter) => {
    setTab(t);
    setPage(1);
  }, []);

  const listQuery = useGetMyOrdersQuery(
    {
      status: tab === "all" ? undefined : tab,
      searchTerm: debouncedSearch || undefined,
      page,
      limit: LIMIT,
      sort: "-createdAt",
    },
    // keepPreviousData so table never blanks between pages
    { refetchOnMountOrArgChange: true },
  );

  const summaryQuery = useGetMyOrdersSummaryQuery();

  useEffect(() => {
    const result = listQuery.data;
    if (!result || result.meta.page !== page) return;
    requestedPage.current = null;
    setLoadedRows((current) => {
      if (page === 1) return result.data;
      const seen = new Set(current.map((row) => row._id));
      return [...current, ...result.data.filter((row) => !seen.has(row._id))];
    });
  }, [listQuery.data, page]);

  useEffect(() => {
    if (listQuery.isError) requestedPage.current = null;
  }, [listQuery.isError]);

  const rows  = useMemo(() => loadedRows, [loadedRows]);
  const meta  = listQuery.data?.meta;
  const summary = summaryQuery.data?.data;
  const hasMore = page * LIMIT < (meta?.total ?? 0);
  const loadMore = useCallback(() => {
    if (requestedPage.current !== null || listQuery.isFetching || !hasMore) return;
    requestedPage.current = page + 1;
    setPage(page + 1);
  }, [hasMore, listQuery.isFetching, page]);

  return {
    tab,
    search,
    page,
    rows,
    meta,
    summary,
    handleTabChange,
    handleSearchChange,
    setPage,
    isLoading:        listQuery.isLoading,
    isFetching:       listQuery.isFetching,
    hasMore,
    loadMore,
    isError:          listQuery.isError,
    refetch:          listQuery.refetch,
    isSummaryLoading: summaryQuery.isLoading,
  };
}
