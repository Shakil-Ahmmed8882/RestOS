"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import { SaveButton } from "@/modules/saves";
import { MultipageModal } from "@/components/rest-os-ui/modal/multipage-modal/MultipageModal";
import { ShareSection } from "@/components/rest-os-ui/modal/share";
import type { BlogItem, BlogAuthor } from "@/modules/blog/types/blog.types";
import { useCommentsSelector } from "@/modules/blog/comments/context/CommentsContext";

type Props = {
  blog: BlogItem;
};

function authorOf(input: unknown): BlogAuthor {
  if (!input) return { name: "Unknown" };
  if (typeof input === "string") return { name: "User" };
  const u = input as Record<string, any>;
  // server may return { name, user: { name, photo } } or plain user
  if (u?.user && typeof u.user === "object") {
    return {
      _id: u.user?._id,
      name: u.user?.name ?? u?.name ?? "Author",
      photo: u.user?.photo ?? u?.photo ?? null,
    };
  }
  return {
    _id: u?._id,
    name: u?.name ?? "Author",
    photo: u?.photo ?? null,
  };
}

function fmtDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogDetailsHeroSection(props: Props) {
  const { blog } = props;
  const { commentCount } = useCommentsSelector();
  const [shareOpen, setShareOpen] = useState(false);

  if (!blog) return null;

  const author = authorOf(blog?.author);
  const category = blog?.category;
  const image = blog?.image;
  const tags = blog?.tags ?? [];

  return (
    <section className="space-y-6 sm:space-y-7">
      <div className="flex flex-wrap items-center gap-2.5 text-sm">
        {category && (
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            {category}
          </span>
        )}
        <span className="text-muted-foreground">
          {fmtDate(blog?.createdAt)}
        </span>
      </div>

      <h1 className="max-w-[20ch] text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
        {blog?.title ?? "Untitled"}
      </h1>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/[0.06] bg-background p-4 sm:p-5 dark:border-white/[0.06]">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar className="h-11 w-11 shrink-0">
            <AvatarImage src={author?.photo ?? undefined} alt={author?.name} />
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
              {author?.name?.[0]?.toUpperCase() ?? "U"}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground sm:text-base">
              {author?.name}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              {(blog?.upvotes ?? 0).toLocaleString()} upvotes ·{" "}
              {commentCount === null ? "Comments" : `${commentCount.toLocaleString()} comments`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShareOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-zinc-100 px-4 text-sm font-medium text-foreground transition-colors hover:bg-zinc-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:bg-zinc-800 dark:hover:bg-zinc-700"
          >
            <Icon icon="solar:share-linear" className="h-3.5 w-3.5" />
            Share
          </button>
          <SaveButton
            type="blog"
            itemId={blog._id}
            variant="ghost"
            size="sm"
            itemName={blog?.title}
            className="h-9 rounded-full bg-zinc-100 px-3.5 dark:bg-zinc-800"
          />
        </div>
      </div>

      {image && (
        <div className="relative aspect-[16/9] max-h-[34rem] overflow-hidden rounded-3xl bg-muted">
          <BaseImage
            src={image}
            alt={blog?.title}
            className="h-full w-full"
            sizes="(min-width: 1024px) 768px, 100vw"
          />
        </div>
      )}

      <MultipageModal
        open={shareOpen}
        onOpenChange={(next) => !next && setShareOpen(false)}
        initialPageId="share-blog"
      >
        <MultipageModal.Page id="share-blog" maxWidth="max-w-[560px]">
          <ShareSection
            title={blog?.title}
            onClose={() => setShareOpen(false)}
          />
        </MultipageModal.Page>
      </MultipageModal>

      {tags.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          {tags.map((t) =>
            t ? (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-full bg-silk-with-hover px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                <Icon icon="solar:hashtag-linear" className="h-3 w-3" />
                {t}
              </span>
            ) : null,
          )}
        </div>
      )}
    </section>
  );
}
