"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  useLazyGetMySavesQuery,
  useGetSaveCountsQuery,
} from "@/redux/featureApi/saveApi";
import type { SaveRow, SavedTabKey } from "@/modules/dashboard/user/saved/types";
import type { FetchPage } from "@/components/rest-os-ui/infinite-scroll";

const LIMIT = 12;
const STORAGE_KEY = "user-saved:tab";

const isValidTab = (v: unknown): v is SavedTabKey => v === "blog" || v === "food";

function readInitialTab(): SavedTabKey {
  if (typeof window === "undefined") return "blog";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return isValidTab(raw) ? raw : "blog";
  } catch {
    return "blog";
  }
}

export function useMySaves() {
  const [tab, setTab] = useState<SavedTabKey>("blog");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [triggerSaves] = useLazyGetMySavesQuery();

  useEffect(() => {
    setTab(readInitialTab());
  }, []);

  const handleTabChange = useCallback((next: SavedTabKey) => {
    setTab(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore quota / private-mode
    }
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setDebouncedSearch(value), 300);
  }, []);

  const countsQuery = useGetSaveCountsQuery();
  const counts = countsQuery.data?.data;
  const fetchPage: FetchPage<SaveRow> = useCallback(async (page) => {
    const response = await triggerSaves({
      type: tab,
      searchTerm: debouncedSearch || undefined,
      page,
      limit: LIMIT,
      sort: "-createdAt",
    }).unwrap();
    const rows = response.data ?? [];
    const totalPages = response.meta?.totalPage;
    return {
      items: rows,
      hasMore: typeof totalPages === "number" ? page < totalPages : rows.length === LIMIT,
    };
  }, [triggerSaves, tab, debouncedSearch]);

  return {
    tab,
    search,
    queryKey: `${tab}:${debouncedSearch}`,
    fetchPage,
    counts,
    handleTabChange,
    handleSearchChange,
    isLoading: countsQuery.isLoading,
    isError: countsQuery.isError,
    refetch: countsQuery.refetch,
    isCountsLoading: countsQuery.isLoading,
  };
}

export type UseMySavesReturn = ReturnType<typeof useMySaves>;
