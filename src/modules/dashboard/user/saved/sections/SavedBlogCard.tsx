"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import { SaveButton } from "@/modules/saves";
import type { SaveRow, SavedBlogResource } from "@/modules/dashboard/user/saved/types";

type Props = { row: SaveRow };

export function SavedBlogCard({ row }: Props) {
  if (!row) return null;

  const b = row.resource as SavedBlogResource | null;
  if (!b?._id) return null;

  return (
    <article className="group overflow-hidden rounded-2xl bg-card shadow-sm shadow-zinc-900/[0.035] transition-shadow hover:shadow-[0_2px_8px_rgba(15,23,42,0.055)] dark:shadow-black/20 dark:hover:shadow-[0_2px_10px_rgba(0,0,0,0.22)]">
      <Link href={`/blog/${b._id}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/60">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          <BaseImage
            src={b?.image ?? ""}
            alt={b?.title ?? "Saved blog"}
            className="h-full w-full"
            objectFit="contain"
          />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-zinc-800 shadow-sm backdrop-blur dark:bg-zinc-900/90 dark:text-zinc-100">
            <Icon icon="solar:document-text-bold" className="h-3 w-3" />
            {b?.category ?? "Blog"}
          </span>
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <Link
          href={`/blog/${b._id}`}
          className="line-clamp-2 block rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {b?.title ?? "Untitled"}
        </Link>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Icon icon="solar:arrow-up-bold" className="h-3.5 w-3.5 text-emerald-600/80 dark:text-emerald-400/80" />
              <span className="tabular-nums">{b?.upvotes ?? 0}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon icon="solar:chat-round-bold" className="h-3.5 w-3.5 text-primary" />
              <span className="tabular-nums">{b?.commentsCount ?? 0}</span>
            </span>
          </div>

          <SaveButton
            type="blog"
            itemId={row.itemId}
            variant="ghost"
            size="sm"
            confirmOnUnsave
            itemName={b?.title ?? row.name}
          />
        </div>
      </div>
    </article>
  );
}
