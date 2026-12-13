"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import { SaveButton } from "@/modules/saves";
import type { BlogItem } from "@/modules/blog/types/blog.types";

type Props = {
  blog: BlogItem | null | undefined;
  onOpenComments: (blog: BlogItem) => void;
};

function formatDate(iso?: string) {
  if (!iso) return "";
  const date = new Date(iso);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function BlogListCard({ blog, onOpenComments }: Props) {
  if (!blog?._id) return null;

  const excerpt = blog.excerpt ?? blog.description ?? blog.content;
  const author = blog.author?.name ?? "Anonymous";

  return (
    <article className="blog-post-card group flex min-h-full flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-card shadow-sm dark:border-white/[0.06]">
      <div className="relative aspect-[2.2/1] overflow-hidden">
        <Link href={`/blog/${blog._id}`} aria-label={`Read ${blog.title}`} className="absolute inset-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary">
          <BaseImage
            src={blog.image ?? null}
            alt={blog.title}
            className="h-full w-full"
            imgClass="transition-transform duration-200 group-hover:scale-[1.02]"
            loadingClassName="bg-gray-200 dark:bg-gray-800"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </Link>
        <div className="absolute right-3 top-3">
          <SaveButton type="blog" itemId={blog._id} variant="icon" size="sm" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {blog.category ? (
          <span className="mb-3 w-fit rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-muted-foreground dark:bg-zinc-800">
            {blog.category}
          </span>
        ) : null}
        <Link href={`/blog/${blog._id}`} className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <h3 className="line-clamp-2 text-xl font-semibold leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary">
            {blog.title}
          </h3>
        </Link>
        {excerpt ? (
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">{excerpt}</p>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-black/[0.06] pt-4 dark:border-white/[0.06]">
          <div className="flex min-w-0 items-center gap-2.5">
            <Avatar className="h-7 w-7 shrink-0">
              <AvatarImage src={blog.author?.photo ?? undefined} alt="" />
              <AvatarFallback className="text-[11px]">{author[0]?.toUpperCase() ?? "A"}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{author}</p>
              <p className="text-xs leading-5 text-muted-foreground">{formatDate(blog.createdAt)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenComments(blog)}
            aria-label={`Read ${blog.commentsCount ?? 0} comments on ${blog.title}`}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-zinc-100 hover:text-foreground dark:hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Icon icon="solar:chat-round-line-linear" className="h-4 w-4" aria-hidden="true" />
            {blog.commentsCount ?? 0}
          </button>
        </div>
      </div>
    </article>
  );
}
