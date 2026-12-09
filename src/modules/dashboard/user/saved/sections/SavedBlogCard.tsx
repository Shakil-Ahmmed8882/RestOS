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
    <article className="group overflow-hidden rounded-2xl bg-card shadow-sm shadow-zinc-900/[0.03] ring-1 ring-zinc-200/60 transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-md hover:shadow-zinc-900/10 dark:ring-white/[0.04] dark:shadow-black/20">
      <Link href={`/blogs/${b._id}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/60">
        <div className="relative h-36 w-full overflow-hidden bg-muted ring-1 ring-inset ring-zinc-950/10 dark:ring-white/10">
          <BaseImage
            src={b?.image ?? ""}
            alt={b?.title ?? "Saved blog"}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary backdrop-blur">
            <Icon icon="solar:document-text-bold" className="h-3 w-3" />
            {b?.category ?? "Blog"}
          </span>
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <Link
          href={`/blogs/${b._id}`}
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
