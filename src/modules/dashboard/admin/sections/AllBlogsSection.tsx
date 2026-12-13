"use client";

import Link from "next/link";
import { useCallback, useMemo } from "react";
import { Icon } from "@iconify/react";
import { toast } from "sonner";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BaseImage } from "@/components/common/BaseImage";
import { DataTable } from "@/modules/dashboard/shared/sections/DataTable";
import blogApi, { useDeleteBlogMutation } from "@/redux/featureApi/blogApi";
import { useAppDispatch } from "@/redux/hooks";
import { useInfiniteScrollController, InfiniteScrollSentinel } from "@/components/rest-os-ui/infinite-scroll";
import type { BlogItem } from "@/modules/blog/types/blog.types";

const PAGE_LIMIT = 12;

export function AllBlogsSection() {
  const dispatch = useAppDispatch();
  const [deleteBlog] = useDeleteBlogMutation();
  const fetchPage = useCallback(async (page: number) => {
    const response = await dispatch(blogApi.endpoints.getAllBlogs.initiate([
      { name: "page", value: String(page) },
      { name: "limit", value: String(PAGE_LIMIT) },
      { name: "sort", value: "-createdAt" },
    ], { forceRefetch: true })).unwrap();
    const items: BlogItem[] = Array.isArray(response?.data) ? response.data : [];
    const total = Number(response?.meta?.total ?? 0);
    return { items, hasMore: items.length > 0 && page * PAGE_LIMIT < total };
  }, [dispatch]);
  const list = useInfiniteScrollController<BlogItem>({ fetchPage });
  const rows = useMemo(() => {
    const seen = new Set<string>();
    return list.items.filter((blog) => {
      if (!blog?._id || seen.has(blog._id)) return false;
      seen.add(blog._id);
      return true;
    });
  }, [list.items]);
  const removeRow = list.removeItem;

  const columns = useMemo<ColumnDef<BlogItem>[]>(
    () => [
      {
        header: "Post",
        accessorKey: "title",
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <BaseImage src={row.original.image ?? null} alt={row.original.title} fill sizes="56px" containerClassName="h-14 w-14 shrink-0 rounded-xl bg-muted" />
            <div>
              <p className="line-clamp-1 font-medium">{row.original.title}</p>
              <p className="text-xs text-muted-foreground">{row.original.author?.name ?? "Anonymous"}</p>
            </div>
          </div>
        ),
      },
      {
        header: "Category",
        accessorKey: "category",
        cell: ({ row }) => row.original.category ? <Badge variant="secondary">{row.original.category}</Badge> : "—",
      },
      { header: "Comments", accessorKey: "commentsCount", cell: ({ row }) => row.original.commentsCount ?? 0 },
      { header: "Votes", accessorKey: "upvotes", cell: ({ row }) => row.original.upvotes ?? 0 },
      {
        header: "",
        id: "actions",
        cell: ({ row }) => (
          <div className="flex justify-end gap-1">
            <Button asChild variant="ghost" size="icon" className="bg-silk-with-hover text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/50">
              <Link href={`/blog/${row.original._id}`}>
                <Icon icon="solar:eye-linear" className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="bg-silk-with-hover text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/50"
              onClick={async () => {
                if (!window.confirm("Delete this post?")) return;
                try {
                  await deleteBlog(row.original._id).unwrap();
                  removeRow((blog) => blog._id === row.original._id);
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
    [deleteBlog, removeRow],
  );

  return (
    <div className="space-y-3">
      <DataTable columns={columns} data={rows} isLoading={list.status === "loading" && rows.length === 0} emptyMessage="No posts yet." />
      {list.status === "error" && (
        <button type="button" onClick={list.retry} className="min-h-11 w-full rounded-xl bg-silk-with-hover px-4 py-3 text-sm font-medium text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50">
          Couldn’t load posts. Retry
        </button>
      )}
      <InfiniteScrollSentinel
        onIntersect={list.loadMore}
        enabled={list.hasMore && list.status === "idle"}
        className="flex min-h-10 items-center justify-center py-2 text-xs text-muted-foreground"
      >
        {list.status === "loading" && rows.length > 0 && "Loading more posts…"}
      </InfiniteScrollSentinel>
      {list.status === "done" && rows.length > 0 && (
        <p className="dash-card rounded-xl px-4 py-3 text-center text-sm text-muted-foreground">You’re all caught up.</p>
      )}
    </div>
  );
}
