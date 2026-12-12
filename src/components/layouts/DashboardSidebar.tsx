"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { Logo } from "./PublicHeader";
import { useOptionalChat } from "@/modules/dashboard/user/chat/ChatProvider";

export interface DashboardNavItem {
  label: string;
  href: string;
  icon: string;
  unreadBadge?: boolean;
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
  const chat = useOptionalChat();

  return (
    <aside
      aria-label={`${brand} dashboard navigation`}
      className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col rounded-r-2xl bg-card shadow-sm ring-1 ring-zinc-200/60 md:flex dark:ring-white/[0.04]"
    >
      <Logo/>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {groups.map((group) => (
          <div key={group.title} className="space-y-1">
            <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{group.title}</p>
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
                      : "text-muted-foreground hover:bg-primary/5 hover:text-primary",
                  )}
                >
                  <Icon icon={item.icon} className="h-4 w-4" />
                  {item.label}
                  {item.unreadBadge && (chat?.unreadCount ?? 0) > 0 ? (
                    <span
                      aria-label={`${chat?.unreadCount ?? 0} unread messages`}
                      className="ml-auto inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-primary-foreground"
                    >
                      {chat?.unreadCount ?? 0}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div
        className={cn(
          "px-4 py-4",
          "shadow-[0_-1px_0_0_rgba(24,24,27,0.06)] dark:shadow-[0_-1px_0_0_rgba(255,255,255,0.04)]",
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
