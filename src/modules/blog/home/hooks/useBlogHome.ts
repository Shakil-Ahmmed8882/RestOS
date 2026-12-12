"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import blogApi from "@/redux/featureApi/blogApi";
import { useAppDispatch } from "@/redux/hooks";
import { useInfiniteScrollController } from "@/components/rest-os-ui/infinite-scroll";
import { useDebounce } from "@/hooks/useDebounce";
import type { BlogItem } from "@/modules/blog/types/blog.types";

export type BlogFilter = string; // "All Articles" | category name

export const ALL_FILTER: BlogFilter = "All Articles";
const PAGE_SIZE = 12;

export function useBlogHome() {
  const dispatch = useAppDispatch();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<BlogFilter>(ALL_FILTER);
  const debounced = useDebounce(search, 350);

  const baseArgs = useMemo(() => {
    const params: Array<{ name: string; value: string }> = [];
    params.push({ name: "status", value: "approved" });
    if (debounced.trim()) params.push({ name: "searchTerm", value: debounced.trim() });
    if (filter !== ALL_FILTER) params.push({ name: "category", value: filter });
    params.push({ name: "sort", value: "-createdAt" });
    return params;
  }, [debounced, filter]);

  const fetchPage = useCallback(async (page: number) => {
    const args = [
      ...baseArgs,
      { name: "page", value: String(page) },
      { name: "limit", value: String(PAGE_SIZE) },
    ];
    const response = await dispatch(
      blogApi.endpoints.getAllBlogs.initiate(args, { forceRefetch: true }),
    ).unwrap();
    const items = Array.isArray(response?.data) ? response.data as BlogItem[] : [];
    const total = Number(response?.meta?.total ?? 0);
    return { items, hasMore: items.length > 0 && page * PAGE_SIZE < total };
  }, [baseArgs, dispatch]);

  const list = useInfiniteScrollController<BlogItem>({ fetchPage });
  const filterKey = `${filter}\u0000${debounced}`;
  const previousFilterKey = useRef(filterKey);
  const resetRef = useRef(list.reset);
  useEffect(() => { resetRef.current = list.reset; }, [list.reset]);
  useEffect(() => {
    if (previousFilterKey.current === filterKey) return;
    previousFilterKey.current = filterKey;
    resetRef.current();
  }, [filterKey]);

  const items = useMemo(() => {
    const seen = new Set<string>();
    return list.items.filter((blog) => {
      if (!blog?._id || seen.has(blog._id)) return false;
      seen.add(blog._id);
      return true;
    });
  }, [list.items]);

  // Derive filter chips from the loaded blogs. Capped at top 5 by count.
  const filters: BlogFilter[] = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((b) => {
      const c = b?.category?.trim();
      if (!c) return;
      counts.set(c, (counts.get(c) ?? 0) + 1);
    });
    const sorted = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name]) => name);
    return [ALL_FILTER, ...sorted];
  }, [items]);

  const isSearchPending = search.trim() !== debounced.trim();

  return {
    items,
    isLoading: list.status === "loading" && items.length === 0,
    isFetching: list.status === "loading",
    error: list.error,
    refetch: list.reset,
    hasMore: list.hasMore,
    loadMore: list.loadMore,
    listStatus: list.status,
    retry: list.retry,
    search,
    setSearch,
    isSearchPending,
    filter,
    setFilter,
    filters,
  };
}
