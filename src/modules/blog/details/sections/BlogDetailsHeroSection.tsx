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
    <section className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-[11px]">
        {category && (
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary px-2.5 py-0.5 font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {category}
          </span>
        )}
        <span className="text-muted-foreground">
          {fmtDate(blog?.createdAt)}
        </span>
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
        {blog?.title ?? "Untitled"}
      </h1>

      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={author?.photo ?? undefined} alt={author?.name} />
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
              {author?.name?.[0]?.toUpperCase() ?? "U"}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">
              {author?.name}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {(blog?.upvotes ?? 0).toLocaleString()} upvotes ·{" "}
              {commentCount === null ? "Comments" : `${commentCount.toLocaleString()} comments`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShareOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-silk-with-hover px-3.5 text-xs font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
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
            className="h-9 px-3.5 rounded-full bg-silk-with-hover"
          />
        </div>
      </div>

      {image && (
        <div className="relative h-64 overflow-hidden rounded-3xl bg-muted sm:h-80 lg:h-96">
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
                className="inline-flex items-center gap-1 rounded-full bg-silk-with-hover px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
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
