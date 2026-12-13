"use client";

import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import { BlogStatusPill } from "./BlogStatusPill";
import {
  getAuthorName,
  type TBlog,
} from "@/modules/dashboard/admin/blogs/types";

type Props = {
  blog: TBlog | null | undefined;
  onView: (blogId: string) => void;
  onEdit: (blog: TBlog) => void;
  onDelete: (blog: TBlog) => void;
  onApprove?: (blog: TBlog) => void;
  isApproving?: boolean;
};

export function BlogRow(props: Props) {
  const { blog, onView, onEdit, onDelete, onApprove, isApproving } = props;

  if (!blog) return null;

  const author = getAuthorName(blog?.author);
  const created = blog?.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";
  const isPending = blog?.status === "pending";

  return (
    <div className="group flex items-center gap-4 rounded-xl bg-zinc-50 p-4 transition-colors hover:bg-zinc-100 dark:bg-white/[0.035] dark:hover:bg-white/[0.055]">
      {blog?.image ? (
        <BaseImage
          src={blog.image}
          alt={blog?.title}
          sizes="56px"
          className="h-14 w-14 shrink-0 rounded-xl bg-muted"
        />
      ) : (
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-muted">
          <Icon
            icon="solar:document-text-linear"
            className="h-5 w-5 text-muted-foreground"
          />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate">
          {blog?.title ?? "Untitled"}
        </p>
        <p className="text-xs text-muted-foreground truncate">
          {blog?.category ?? "—"} • by {author} • {created}
        </p>
      </div>

      <div className="hidden md:block">
        <BlogStatusPill status={blog?.status} />
      </div>

      <div className="flex items-center gap-1">
        {isPending && onApprove && (
          <button
            type="button"
            onClick={() => onApprove(blog)}
            disabled={isApproving}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-60"
            title="Approve blog"
          >
            <Icon
              icon={
                isApproving
                  ? "solar:refresh-linear"
                  : "solar:check-circle-bold"
              }
              className={`h-3.5 w-3.5 ${isApproving ? "animate-spin" : ""}`}
            />
            Approve
          </button>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 rounded-full bg-silk-with-hover text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/50"
          onClick={() => blog?._id && onView(blog._id)}
          title="View blog"
          aria-label={`View ${blog.title ?? "blog"}`}
        >
          <Icon icon="solar:eye-linear" className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 rounded-full bg-silk-with-hover text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/50"
          onClick={() => onEdit(blog)}
          title="Edit blog"
          aria-label={`Edit ${blog.title ?? "blog"}`}
        >
          <Icon icon="solar:pen-2-linear" className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 rounded-full bg-silk-with-hover text-muted-foreground hover:text-destructive focus-visible:ring-2 focus-visible:ring-primary/50"
          onClick={() => onDelete(blog)}
          title="Delete blog"
          aria-label={`Delete ${blog.title ?? "blog"}`}
        >
          <Icon icon="solar:trash-bin-trash-linear" className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
