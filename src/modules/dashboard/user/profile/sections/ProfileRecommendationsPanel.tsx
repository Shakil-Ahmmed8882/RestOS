"use client";

import { Icon } from "@iconify/react";
import { BaseAvatar } from "@/components/rest-os-ui/images/variations/avatar/BaseAvatar";
import { ShowIf } from "@/components/rest-os-ui/guard/ShowIf";
import type { ProfileRecommendation } from "../types";

type Props = {
  recommendations: ProfileRecommendation[];
};

export function ProfileRecommendationsPanel(props: Props) {
  const { recommendations } = props;
  const items = (recommendations ?? []).slice(0, 4);

  return (
    <section className="rounded-2xl bg-card p-4 shadow-sm shadow-zinc-900/[0.035] dark:shadow-black/15">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">Suggested</h2>
        <ShowIf condition={items.length > 0}>
          <button
            type="button"
            className="cursor-pointer rounded text-xs font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            See all
          </button>
        </ShowIf>
      </div>

      <ShowIf condition={items.length === 0}>
        <div className="rounded-xl bg-silk-with-hover py-4 px-3 text-center">
          <Icon
            icon="solar:users-group-rounded-linear"
            className="size-4 mx-auto text-muted-foreground mb-1"
          />
          <p className="text-sm font-medium text-foreground/80">No suggestions yet</p>
        </div>
      </ShowIf>

      <ShowIf condition={items.length > 0}>
        <ul className="flex flex-col gap-1.5">
          {items.map((rec) => (
            <RecommendationRow key={rec?._id} rec={rec} />
          ))}
        </ul>
      </ShowIf>
    </section>
  );
}

function RecommendationRow({ rec }: { rec: ProfileRecommendation }) {
  if (!rec?._id) return null;
  return (
    <li className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-silk-with-hover transition-colors cursor-pointer">
      <BaseAvatar src={rec?.photo} name={rec?.name} size="sm" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate">{rec?.name ?? "User"}</p>
        <ShowIf condition={!!rec?.bio}>
        <p className="text-xs text-muted-foreground truncate">{rec?.bio}</p>
        </ShowIf>
      </div>
      <button
        type="button"
        className="min-h-9 shrink-0 rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-zinc-200 dark:bg-white/[0.07] dark:hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      >
        Follow
      </button>
    </li>
  );
}
