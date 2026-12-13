"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { Logo } from "./PublicHeader";

export interface DashboardNavItem {
  label: string;
  href: string;
  icon: string;
}

export interface DashboardNavGroup {
  title: string;
  items: DashboardNavItem[];
}

export function DashboardSidebar({
  brand,
  groups,
  variant,
}: {
  brand: string;
  groups: DashboardNavGroup[];
  variant: "admin" | "user";
}) {
  const pathname = usePathname();

  return (
    <aside
      aria-label={`${brand} dashboard navigation`}
      className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col rounded-r-2xl bg-card shadow-[0_8px_28px_rgba(24,24,27,0.045)] md:flex"
    >
      <Logo/>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {groups.map((group) => (
          <div key={group.title} className="space-y-1">
            {group.title ? (
              <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {group.title}
              </p>
            ) : null}
            {group.items.map((item) => {
              const active = pathname === item.href || (item.href !== `/${variant}/dashboard` && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 text-sm font-medium transition",
                    "rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-silk-with-hover hover:text-foreground",
                  )}
                >
                  <Icon icon={item.icon} className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div
        className={cn(
          "px-4 py-4",
        )}
      >
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground",
            "rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
          )}
        >
          <Icon icon="solar:home-2-linear" className="h-4 w-4" />
          Back to website
        </Link>
      </div>
    </aside>
  );
}
