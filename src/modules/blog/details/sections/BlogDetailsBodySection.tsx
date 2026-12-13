"use client";

import { Icon } from "@iconify/react";
import { TruncatedDescription } from "../components/TruncatedDescription";
import type { BlogItem } from "@/modules/blog/types/blog.types";

type Props = {
  blog: BlogItem;
};

export function BlogDetailsBodySection(props: Props) {
  const { blog } = props;
  if (!blog) return null;

  const description = (blog as any)?.description as string | undefined;
  const instructions = ((blog as any)?.instructions ?? []) as string[];

  return (
    <section className="space-y-8 sm:space-y-10">
      {description && <TruncatedDescription text={description} limit={560} />}

      {instructions.length > 0 && (
        <div className="space-y-5 rounded-2xl border border-black/[0.06] bg-card p-5 sm:p-7 dark:border-white/[0.06]">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon icon="solar:checklist-minimalistic-linear" className="h-5 w-5" />
            </span>
            <h3 className="text-base font-semibold text-foreground sm:text-lg">
              Step-by-step
            </h3>
          </div>
          <ol className="space-y-4">
            {instructions.map((step, i) =>
              step ? (
                <li
                  key={`${i}-${step.slice(0, 12)}`}
                  className="flex items-start gap-3 text-sm leading-7 text-foreground/90 sm:text-base"
                >
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ) : null,
            )}
          </ol>
        </div>
      )}
    </section>
  );
}
