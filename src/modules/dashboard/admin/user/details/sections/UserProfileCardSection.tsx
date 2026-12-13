"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { TUserDetail } from "../types";

type Props = {
  user: TUserDetail;
};

export function UserProfileCardSection(props: Props) {
  const { user } = props;
  const initial = user.name?.[0]?.toUpperCase() ?? "U";
  const roleLabel = user.role === "ADMIN" ? "Admin" : "User";

  return (
    <div className="dash-card flex flex-col items-center rounded-3xl p-6 text-center sm:p-8">
      <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
        {user.name}
      </h2>
      <p className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 sm:text-sm">
        {roleLabel}
      </p>

      <div className="relative mt-6 sm:mt-8">
        <Avatar className="relative h-40 w-40 ring-4 ring-zinc-100 dark:ring-white/[0.06] sm:h-48 sm:w-48">
          <AvatarImage src={user.photo} alt={user.name} className="object-cover" />
          <AvatarFallback className="bg-muted text-4xl font-semibold text-muted-foreground">
            {initial}
          </AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
