"use client";

import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import type { TFoodCategory } from "../types";

type Props = {
  category: TFoodCategory | null | undefined;
  onEdit: (c: TFoodCategory) => void;
  onDelete: (c: TFoodCategory) => void;
};

function formatDate(iso?: string) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function CategoryCard(props: Props) {
  const { category, onEdit, onDelete } = props;

  if (!category) return null;

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-card shadow-sm shadow-zinc-900/[0.04] transition-shadow hover:shadow-md hover:shadow-zinc-900/[0.08] dark:shadow-black/20">
      <div className="relative w-full h-[200px] overflow-hidden">
        <BaseImage
          src={category?.image}
          alt={category?.name}
          className="h-full w-full"
          imgClass="transition-transform duration-300 group-hover:scale-105"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 100vw"
        />

        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(category)}
            className="h-9 w-9 rounded-full bg-background/95 text-muted-foreground shadow-sm backdrop-blur hover:bg-zinc-100 hover:text-foreground dark:hover:bg-white/[0.12] focus-visible:ring-2 focus-visible:ring-primary/50"
            title="Edit category"
          >
            <Icon icon="solar:pen-2-bold" className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(category)}
            className="h-9 w-9 rounded-full bg-background/95 text-muted-foreground shadow-sm backdrop-blur hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-400/10 dark:hover:text-rose-300 focus-visible:ring-2 focus-visible:ring-primary/50"
            title="Delete category"
          >
            <Icon icon="solar:trash-bin-trash-bold" className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-2">
        <h3 className="text-sm font-semibold text-foreground line-clamp-1">
          {category?.name ?? "Untitled category"}
        </h3>
        {category?.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 min-h-[2rem]">
            {category?.description}
          </p>
        )}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Icon icon="solar:calendar-linear" className="h-3.5 w-3.5" />
            {formatDate(category?.createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
}
