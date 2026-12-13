"use client";

import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import { useTheme } from "next-themes";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { clearCredentials } from "@/redux/slices/authSlice";
import { SearchTriggerButton } from "@/modules/shared/global-search";
import { cn } from "@/lib/utils";


export function DashboardTopbar({ title }: { title?: string }) {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const resolvedTitle = title ?? "Dashboard";

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = async () => {
    
    dispatch(clearCredentials());
    if (typeof document !== "undefined") {
      document.cookie = "accessToken=; path=/; max-age=0";
      window.localStorage.removeItem("accessToken");
    }
    router.push("/");
    
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-10 flex h-16 items-center justify-between gap-2 px-4 backdrop-blur sm:gap-4 sm:px-6",
        "rounded-2xl bg-background/90",
        pathname === "/user/dashboard"
          ? "shadow-none"
          : "shadow-sm ring-1 ring-zinc-200/60 dark:ring-white/[0.04]",
      )}
    >
      <h1 className="shrink-0 whitespace-nowrap text-sm font-semibold tracking-tight sm:text-lg">{resolvedTitle}</h1>
      <div className="hidden flex-1 justify-center px-4 md:flex">
        <SearchTriggerButton variant="pill" />
      </div>
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <span className="md:hidden">
          <SearchTriggerButton variant="icon" />
        </span>
        {mounted && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            className="focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <Icon icon={theme === "dark" ? "solar:sun-linear" : "solar:moon-linear"} className="h-5 w-5" />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          className="focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <Icon icon="solar:bell-linear" className="h-5 w-5" />
        </Button>
        {pathname.startsWith("/user/dashboard") ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                aria-label={`Open ${user?.name ?? "Guest"} account menu`}
                className="h-auto gap-2 rounded-full bg-card py-1 pl-1 pr-3 text-foreground hover:bg-silk-with-hover focus-visible:ring-2 focus-visible:ring-primary/50"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user?.photoURL ?? undefined} />
                  <AvatarFallback>{user?.name?.[0]?.toUpperCase() ?? "U"}</AvatarFallback>
                </Avatar>
                <span className="hidden max-w-32 truncate text-xs font-semibold sm:inline">
                  {user?.name ?? "Guest"}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-56 rounded-xl border-0 bg-card p-1.5 text-foreground shadow-xl"
            >
              <DropdownMenuLabel className="px-3 py-2.5 text-sm font-semibold">
                {user?.name ?? "Guest"}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild className="gap-2 rounded-lg px-3 py-2.5">
                <Link href="/user/dashboard">
                  <Icon icon="solar:widget-4-linear" className="h-4 w-4 text-muted-foreground" />
                  Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="gap-2 rounded-lg px-3 py-2.5">
                <Link href="/user/dashboard/profile">
                  <Icon icon="solar:user-linear" className="h-4 w-4 text-muted-foreground" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onSelect={() => void handleLogout()}
                className="rounded-lg px-3 py-2.5 text-foreground"
              >
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <>
            <div
              className={cn(
                "flex items-center gap-3 rounded-full bg-card py-1 pl-1 pr-3",
                "ring-1 ring-zinc-200/60 dark:ring-white/[0.04]",
              )}
            >
              <Avatar className="h-7 w-7">
                <AvatarImage src={user?.photoURL ?? undefined} />
                <AvatarFallback>{user?.name?.[0]?.toUpperCase() ?? "U"}</AvatarFallback>
              </Avatar>
              <span className="text-xs font-medium">{user?.name ?? "Guest"}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              aria-label="Sign out"
              className="focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <Icon icon="solar:logout-2-linear" className="h-5 w-5" />
            </Button>
          </>
        )}
      </div>
    </header>
  );
}
