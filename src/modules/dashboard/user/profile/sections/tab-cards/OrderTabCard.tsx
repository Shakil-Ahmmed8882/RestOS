"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import type { OrderItem } from "../../types";

type Props = { order?: OrderItem | null };

// Per CLAUDE.md: primary tints only. Status conveyed by icon + label, not hue.
const STATUS_CHIP_STYLE = "bg-primary/10 text-primary";

export function OrderTabCard(props: Props) {
  const { order } = props;
  if (!order?._id) return null;

  const food = order?.food;
  const foodName = food?.name ?? food?.foodName ?? order.foodName ?? "Order item";
  const foodImage = food?.image ?? food?.foodImage ?? order.foodImage;
  const status = (order?.status ?? "pending").toLowerCase();
  const href = food?._id ? `/food-details/${food._id}` : "#";

  return (
    <Link
      href={href}
      className="group rounded-xl bg-white dark:bg-zinc-900/60 shadow-sm shadow-zinc-900/[0.035] dark:shadow-black/15 p-2.5 flex gap-2.5 transition-shadow hover:shadow-[0_2px_8px_rgba(15,23,42,0.05)] dark:hover:shadow-[0_2px_10px_rgba(0,0,0,0.22)]"
    >
      <div className="relative size-14 shrink-0 rounded-lg overflow-hidden bg-silk-with-hover">
        <BaseImage src={foodImage} alt={foodName} imgClass="!w-full !h-full" />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <p className="text-sm font-semibold text-foreground truncate leading-tight">
          {foodName}
        </p>
        <div className="flex items-center justify-between gap-2 mt-0.5">
          <p className="text-[11px] text-muted-foreground">
            <span className="tabular-nums">{order?.quantity ?? 1}</span> ×{" "}
            <span className="tabular-nums">৳{(order?.totalPrice ?? 0).toFixed(2)}</span>
          </p>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold capitalize ${STATUS_CHIP_STYLE}`}
          >
            <Icon icon="solar:bag-3-linear" className="size-3" />
            {status}
          </span>
        </div>
      </div>
    </Link>
  );
}
