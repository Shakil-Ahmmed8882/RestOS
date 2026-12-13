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
      <div className="mb-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">Suggested</h2>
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
        <ul className="flex flex-col gap-2">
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
    <li className="flex items-center gap-3 rounded-lg px-2 py-2">
      <BaseAvatar src={rec?.photo} name={rec?.name} size="sm" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate">{rec?.name ?? "User"}</p>
        <ShowIf condition={!!rec?.bio}>
        <p className="text-xs text-muted-foreground truncate">{rec?.bio}</p>
        </ShowIf>
      </div>
    </li>
  );
}
