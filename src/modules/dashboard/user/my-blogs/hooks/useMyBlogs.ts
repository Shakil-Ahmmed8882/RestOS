"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import blogApi from "@/redux/featureApi/blogApi";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useInfiniteScrollController } from "@/components/rest-os-ui/infinite-scroll";
import { useGetMyBlogsStatsQuery } from "@/redux/featureApi/blogApi";
import type { BlogItem } from "@/modules/blog/types/blog.types";
import type { MyBlogTabKey } from "@/modules/dashboard/user/my-blogs/types";

const LIMIT = 12;
const STORAGE_KEY = "user-my-blogs:tab";
const VALID_TABS: MyBlogTabKey[] = ["all", "approved", "pending"];
const isValidTab = (v: unknown): v is MyBlogTabKey => typeof v === "string" && (VALID_TABS as string[]).includes(v);
function readInitialTab(): MyBlogTabKey {
  if (typeof window === "undefined") return "all";
  try { const raw = window.localStorage.getItem(STORAGE_KEY); return isValidTab(raw) ? raw : "all"; } catch { return "all"; }
}

export function useMyBlogs() {
  const dispatch = useAppDispatch();
  const userId = useAppSelector((s) => s.auth.user?.id ?? "");
  const [tab, setTab] = useState<MyBlogTabKey>("all");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => { setTab(readInitialTab()); }, []);

  const fetchPage = useCallback(async (page: number) => {
    const response = await dispatch(blogApi.endpoints.getMyBlogs.initiate({
      searchTerm: debouncedSearch.trim() || undefined,
      status: tab === "all" ? undefined : tab,
      page,
      limit: LIMIT,
      sort: "-createdAt",
    }, { forceRefetch: true })).unwrap();
    const rows = response?.data ?? [];
    const total = Number(response?.meta?.total ?? 0);
    return { items: rows, hasMore: page * LIMIT < total };
  }, [debouncedSearch, dispatch, tab]);
  const list = useInfiniteScrollController<BlogItem>({ fetchPage, autoLoadInitial: false });
  const listRef = useRef(list);
  useEffect(() => { listRef.current = list; }, [list]);
  const filterKey = `${userId}\u0000${tab}\u0000${debouncedSearch}`;
  const previousFilterKey = useRef("");
  useEffect(() => {
    if (!userId) return;
    if (previousFilterKey.current === filterKey) return;
    previousFilterKey.current = filterKey;
    listRef.current.reset();
  }, [filterKey, userId]);

  const statsQuery = useGetMyBlogsStatsQuery(undefined, { skip: !userId });
  const stats = statsQuery.data?.data;
  const counts = useMemo(() => ({
    all: Number(stats?.totalBlogs ?? 0),
    approved: Number(stats?.byStatus?.approved?.count ?? 0),
    pending: Number(stats?.byStatus?.pending?.count ?? 0),
    "test-approved": Number(stats?.byStatus?.["test-approved"]?.count ?? 0),
  }) as Record<MyBlogTabKey, number>, [stats]);

  const handleTabChange = useCallback((next: MyBlogTabKey) => {
    setTab(next);
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
  }, []);
  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setDebouncedSearch(value), 300);
  }, []);
  useEffect(() => () => { if (debounceRef.current) clearTimeout(debounceRef.current); }, []);

  return {
    userId, tab, search, rows: list.items, total: counts[tab], counts,
    handleTabChange, handleSearchChange,
    isLoading: list.status === "loading" && list.items.length === 0,
    isFetching: list.status === "loading",
    showSkeleton: list.status === "loading" && list.items.length === 0,
    isError: list.status === "error", error: list.error,
    refetch: list.reset, hasMore: list.hasMore, loadMore: list.loadMore,
    listStatus: list.status, retry: list.retry,
    isCountsLoading: statsQuery.isLoading,
    isCountsError: statsQuery.isError,
    hasStats: Boolean(stats),
  };
}

export type UseMyBlogsReturn = ReturnType<typeof useMyBlogs>;
