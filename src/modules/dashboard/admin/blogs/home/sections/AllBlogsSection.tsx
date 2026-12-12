"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Icon } from "@iconify/react";
import blogApi from "@/redux/featureApi/blogApi";
import { useAppDispatch } from "@/redux/hooks";
import { useDebounce } from "@/hooks/useDebounce";
import { useInfiniteScrollController, InfiniteScrollSentinel } from "@/components/rest-os-ui/infinite-scroll";
import { useBlogActionsSelector } from "@/modules/dashboard/admin/blogs/actions";
import { useOptimisticUpdateBlog } from "@/modules/dashboard/admin/blogs/actions/hooks/useOptimisticUpdateBlog";
import { DataBoundary } from "@/components/rest-os-ui/layouts/wrapper/DataBoundary";
import { BlogRow } from "../components/BlogRow";
import { BlogsSearchBar } from "../components/BlogsSearchBar";
import { AllBlogsSkeleton } from "../skeletons/AllBlogsSkeleton";
import type { TBlog } from "@/modules/dashboard/admin/blogs/types";

const PAGE_LIMIT = 12;
type TabId = "all" | "pending" | "approved";
const TABS: Array<{ id: TabId; label: string; icon: string }> = [
  { id: "all", label: "All", icon: "solar:documents-linear" },
  { id: "pending", label: "Pending review", icon: "solar:hourglass-linear" },
  { id: "approved", label: "Approved", icon: "solar:check-circle-linear" },
];

export function AllBlogsSection() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<TabId>("all");
  const debounced = useDebounce(search, 350);
  const { openEdit, openDelete } = useBlogActionsSelector();
  const { run: runUpdate, isLoading: approving } = useOptimisticUpdateBlog();
  const [approvingId, setApprovingId] = useState<string | null>(null);

  const fetchPage = useCallback(async (page: number) => {
    const params: Array<{ name: string; value: string }> = [
      { name: "page", value: String(page) },
      { name: "limit", value: String(PAGE_LIMIT) },
    ];
    if (debounced.trim()) params.push({ name: "searchTerm", value: debounced.trim() });
    if (tab !== "all") params.push({ name: "status", value: tab });
    const response = await dispatch(blogApi.endpoints.getAllBlogs.initiate(params, { forceRefetch: true })).unwrap();
    const items: TBlog[] = Array.isArray(response?.data) ? response.data : [];
    const total = Number(response?.meta?.total ?? 0);
    return { items, hasMore: items.length > 0 && page * PAGE_LIMIT < total };
  }, [debounced, dispatch, tab]);
  const list = useInfiniteScrollController<TBlog>({ fetchPage });
  const listRef = useRef(list);
  useEffect(() => { listRef.current = list; }, [list]);
  const filterKey = `${tab}\u0000${debounced}`;
  const previousFilterKey = useRef(filterKey);
  useEffect(() => {
    if (previousFilterKey.current === filterKey) return;
    previousFilterKey.current = filterKey;
    listRef.current.reset();
  }, [filterKey]);

  // RTK list concatenation is intentional; guard render against duplicate IDs
  // if records move between pages while an admin is moderating them.
  const blogs = useMemo(() => {
    const seen = new Set<string>();
    return list.items.filter((blog) => {
      if (!blog?._id || seen.has(blog._id)) return false;
      seen.add(blog._id);
      return true;
    });
  }, [list.items]);

  const handleApprove = async (blog: TBlog) => {
    if (!blog?._id) return;
    setApprovingId(blog._id);
    const ok = await runUpdate({ blogId: blog._id, payload: { status: "approved" } });
    setApprovingId(null);
    if (ok) {
      if (tab === "pending") list.removeItem((item) => item._id === blog._id);
      else list.replaceItem((item) => item._id === blog._id, { ...blog, status: "approved" } as TBlog);
      toast.success("Blog approved", { description: "It's now live on the public site." });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="inline-flex rounded-full bg-silk-with-hover p-1 text-xs">
          {TABS.map((t) => {
            const isActive = tab === t.id;
            return <button key={t.id} type="button" onClick={() => setTab(t.id)} className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-full transition-colors ${isActive ? "bg-background text-primary shadow-sm ring-1 ring-zinc-200/60 dark:ring-white/[0.04]" : "text-muted-foreground hover:text-foreground"}`}>
              <Icon icon={t.icon} className="h-3.5 w-3.5" />{t.label}
            </button>;
          })}
        </div>
        <BlogsSearchBar value={search} onChange={setSearch} />
      </div>

      <DataBoundary
        isLoading={list.status === "loading" && blogs.length === 0}
        isError={list.status === "error" && blogs.length === 0}
        onReset={list.retry}
        skeleton={<AllBlogsSkeleton />}
      >
        {blogs.length === 0 ? (
          <div className="rounded-2xl bg-card p-8 text-center ring-1 ring-zinc-200/60 dark:ring-white/[0.04] sm:p-12">
            <Icon icon={tab === "pending" ? "solar:hourglass-linear" : "solar:document-text-linear"} className="h-12 w-12 mx-auto mb-3 text-muted-foreground/40" />
            <p className="text-sm font-semibold text-foreground">{tab === "pending" ? "Nothing waiting for review" : "No blogs found"}</p>
            <p className="text-xs text-muted-foreground mt-1">{debounced ? "Try a different keyword" : tab === "pending" ? "Pending submissions show up here." : "No blogs have been published yet"}</p>
          </div>
        ) : (
          <div className="space-y-2 rounded-2xl bg-card p-3 ring-1 ring-zinc-200/60 dark:ring-white/[0.04] sm:p-4">
            {blogs.map((blog) => <BlogRow key={blog._id} blog={blog} isApproving={approving && approvingId === blog._id} onApprove={handleApprove} onView={(id) => router.push(`/blog/${id}`)} onEdit={(b) => b?._id && openEdit({ blogId: b._id, blogTitle: b?.title ?? "Untitled" })} onDelete={(b) => b?._id && openDelete({ blogId: b._id, blogTitle: b?.title ?? "Untitled" })} />)}
          </div>
        )}

        {list.status === "error" && blogs.length > 0 && <button type="button" onClick={list.retry} className="w-full py-3 text-xs font-semibold text-primary">Couldn’t load more blogs. Retry</button>}
        <InfiniteScrollSentinel onIntersect={list.loadMore} enabled={list.hasMore && list.status === "idle"} className="flex min-h-12 items-center justify-center py-4 text-xs text-muted-foreground">
          {list.status === "loading" && blogs.length > 0 && <><Icon icon="solar:refresh-linear" className="mr-1.5 h-3.5 w-3.5 animate-spin" />Loading more blogs…</>}
        </InfiniteScrollSentinel>
        {!list.hasMore && blogs.length > 0 && <p className="py-3 text-center text-xs text-muted-foreground">You’re all caught up.</p>}
      </DataBoundary>
    </div>
  );
}
