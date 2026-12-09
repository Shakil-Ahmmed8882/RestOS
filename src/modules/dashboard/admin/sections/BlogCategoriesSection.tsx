"use client";

import { Icon } from "@iconify/react";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/modules/dashboard/shared/sections/PageHeader";

export function BlogCategoriesSection() {
  return (
    <Card className="mx-auto flex max-w-2xl flex-col items-center gap-3 rounded-3xl bg-card p-8 text-center ring-1 ring-zinc-200/60 dark:ring-white/[0.04] sm:p-12">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10">
        <Icon icon="solar:folder-2-bold-duotone" className="h-7 w-7 text-primary" />
      </span>
      <p className="text-base font-semibold">Blog categories live in the post editor</p>
      <p className="max-w-md text-sm text-muted-foreground">
        Each blog post has a category field; the API exposes them automatically. Dedicated CRUD coming soon.
      </p>
    </Card>
  );
}
