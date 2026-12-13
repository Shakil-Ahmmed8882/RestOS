"use client";

export function UserProductionsSection() {
  return (
    <div className="dash-card rounded-3xl p-6 sm:p-8">
      <h3 className="mb-5 text-base font-semibold text-foreground">Recent activity</h3>
      <p className="rounded-xl bg-zinc-50 px-4 py-10 text-center text-sm text-muted-foreground dark:bg-white/[0.025]">
        No recent activity available.
      </p>
    </div>
  );
}
