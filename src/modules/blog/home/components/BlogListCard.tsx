"use client";

import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import { SaveButton } from "@/modules/saves";
import type { BlogItem } from "@/modules/blog/types/blog.types";

type Props = {
  blog: BlogItem | null | undefined;
  onOpenComments: (blog: BlogItem) => void;
};

function formatDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogListCard(props: Props) {
  const { blog, onOpenComments } = props;
  const router = useRouter();

  if (!blog) return null;

  const title = blog?.title ?? "Untitled";
  const image = blog?.image;
  const category = blog?.category;
  const excerpt = blog?.excerpt ?? blog?.description ?? blog?.content;
  const comments = blog?.commentsCount ?? 0;

  const handleCardClick = () => {
    if (!blog?._id) return;
    router.push(`/blog/${blog._id}`);
  };

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-card ring-1 ring-zinc-200/60 shadow-sm shadow-zinc-900/5 transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-md hover:shadow-zinc-900/10 dark:ring-white/[0.04] dark:shadow-black/20 dark:hover:shadow-black/30">
      <div className="relative">
        <button
          type="button"
          onClick={handleCardClick}
          className="relative block h-48 w-full overflow-hidden text-left ring-1 ring-inset ring-zinc-950/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/60 dark:ring-white/10 sm:h-52"
        >
          <BaseImage
            src={image}
            alt={title}
            className="h-full w-full"
            imgClass="transition-transform duration-300 group-hover:scale-105"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </button>
        {blog?._id ? (
          <div className="absolute right-3 top-3 z-10">
            <SaveButton type="blog" itemId={blog._id} variant="icon" size="md" />
          </div>
        ) : null}
      </div>

      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {category && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary px-2.5 py-1 font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {category}
              </span>
            )}
            <span>·</span>
            <span>{formatDate(blog?.createdAt)}</span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenComments(blog);
            }}
            aria-label="Open comments"
            className="group/comments inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="relative inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover/comments:bg-primary group-hover/comments:text-white">
              <Icon
                icon="solar:chat-round-dots-bold"
                className="h-3.5 w-3.5"
              />
            </span>
            {comments}
          </button>
        </div>

        <button
          type="button"
          onClick={handleCardClick}
          className="block w-full rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <h3 className="text-base sm:text-lg font-bold leading-snug text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          {excerpt && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {excerpt}
            </p>
          )}
        </button>

        <button
          type="button"
          onClick={handleCardClick}
          className="inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Learn More
          <Icon icon="solar:arrow-right-linear" className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
