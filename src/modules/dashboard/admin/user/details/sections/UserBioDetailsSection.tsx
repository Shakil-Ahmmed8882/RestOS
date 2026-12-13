"use client";

import type { TUserDetail } from "../types";

type Props = {
  user: TUserDetail;
};

type DetailItem = {
  label: string;
  value: string;
};

function DetailField({ label, value }: DetailItem) {
  return (
    <div className="space-y-1">
      <p className="text-[11px] sm:text-xs font-medium text-muted-foreground/80">
        {label}
      </p>
      <p className="text-sm font-semibold text-foreground truncate">{value}</p>
    </div>
  );
}

export function UserBioDetailsSection(props: Props) {
  const { user } = props;

  const isActive = user.status === "ACTIVE";
  const joinedYear = user.createdAt ? new Date(user.createdAt).getFullYear() : "—";
  const cuisines = user.cuisinePreferences ?? [];
  const restrictions = user.dietaryRestrictions ?? [];
  const tags = [...cuisines, ...restrictions].slice(0, 4);

  const leftColumn: DetailItem[] = [
    { label: "Email", value: user.email },
    { label: "Dining Frequency", value: user.diningFrequency || "—" },
    { label: "Contact Number", value: user.contactNumber || "—" },
    { label: "Location", value: user.location || "—" },
  ];

  const rightColumn: DetailItem[] = [
    { label: "Role", value: user.role ? user.role.toLowerCase() : "—" },
    { label: "Favorite Restaurants", value: user.favoriteRestaurants?.[0] ?? "—" },
    { label: "Joined", value: String(joinedYear) },
    { label: "Member Status", value: isActive ? "Active" : "Inactive" },
  ];

  return (
    <div className="dash-card relative flex flex-col gap-6 rounded-3xl p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base sm:text-lg font-semibold text-foreground">
          Bio & other details
        </h3>
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            isActive ? "bg-emerald-500" : "bg-zinc-400"
          } ring-4 ring-emerald-500/15`}
          aria-label={isActive ? "Online" : "Offline"}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
        {leftColumn.map((item) => (
          <DetailField key={item.label} {...item} />
        ))}
        {rightColumn.map((item) => (
          <DetailField key={item.label} {...item} />
        ))}
      </div>

      {tags.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">
            Tags
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium text-zinc-500 dark:text-zinc-400"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
