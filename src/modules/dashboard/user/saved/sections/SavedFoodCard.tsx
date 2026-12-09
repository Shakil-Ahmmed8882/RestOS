"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import { SaveButton } from "@/modules/saves";
import type { SaveRow, SavedFoodResource } from "@/modules/dashboard/user/saved/types";

type Props = { row: SaveRow };

const fmtBDT = (n: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(n ?? 0));

export function SavedFoodCard({ row }: Props) {
  if (!row) return null;

  const f = row.resource as SavedFoodResource | null;
  if (!f?._id) return null;

  const price = f?.price ?? 0;
  const discountPercent = f?.discountPercent ?? 0;
  const discounted = discountPercent > 0 ? price * (1 - discountPercent / 100) : price;

  return (
    <article className="group overflow-hidden rounded-2xl bg-card shadow-sm shadow-zinc-900/[0.03] ring-1 ring-zinc-200/60 transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-md hover:shadow-zinc-900/10 dark:ring-white/[0.04] dark:shadow-black/20">
      <Link href={`/food-details/${f._id}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/60">
        <div className="relative h-36 w-full overflow-hidden bg-muted ring-1 ring-inset ring-zinc-950/10 dark:ring-white/10">
          <BaseImage
            src={f?.foodImage ?? ""}
            alt={f?.foodName ?? "Saved food"}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary backdrop-blur">
            <Icon icon="solar:chef-hat-bold" className="h-3 w-3" />
            {f?.foodCategory ?? "Food"}
          </span>
          {discountPercent > 0 && (
            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700/80 backdrop-blur dark:text-emerald-300/80">
              -{Math.round(discountPercent)}%
            </span>
          )}
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <Link
          href={`/food-details/${f._id}`}
          className="line-clamp-2 block rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {f?.foodName ?? "Untitled"}
        </Link>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-sm font-bold tabular-nums text-foreground">
              {fmtBDT(discounted)}
            </span>
            {discountPercent > 0 && (
              <span className="text-[11px] tabular-nums text-muted-foreground line-through">
                {fmtBDT(price)}
              </span>
            )}
          </div>

          <SaveButton
            type="food"
            itemId={row.itemId}
            variant="ghost"
            size="sm"
            confirmOnUnsave
            itemName={f?.foodName ?? row.name}
          />
        </div>
      </div>
    </article>
  );
}
