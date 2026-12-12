"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layouts/Container";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { ShowIf } from "@/components/common/ShowIf";
import { USER_ROLE } from "@/constants/roles";
import { signOutFirebase } from "@/modules/auth/services/firebase-auth.service";
import { cn } from "@/lib/utils";
import { useMultipageModalSelector } from "@/components/rest-os-ui/modal/multipage-modal/provider/MultipageModalContext";
import { SearchTriggerButton } from "@/modules/shared/global-search";

const NAV = [
  { label: "Home", href: "/" },
  // { label: "Food", href: "/food" },
  { label: "Blog", href: "/blog" },
  // { label: "Recipes", href: "/recipe/new" },
  // { label: "FAQ", href: "/faq" },
];

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const cartCount = useAppSelector((s) =>
    s.cart.items.reduce((n, i) => n + i.quantity, 0),
  );
  const { theme, setTheme } = useTheme();
  const { goTo } = useMultipageModalSelector();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = async () => {
    try {
      await signOutFirebase();
    } catch {
      /* ignore */
    }
    dispatch(clearCredentials());
    if (typeof document !== "undefined") {
      document.cookie = "accessToken=; path=/; max-age=0";
      window.localStorage.removeItem("accessToken");
    }
    router.push("/");
  };

  const dashboardHref =
    user?.role === USER_ROLE.ADMIN ? "/admin/dashboard" : "/user/dashboard";
  return (
    <header className="sticky top-0 z-50 bg-background shadow-[0_1px_0_rgba(24,24,27,0.06)] dark:shadow-[0_1px_0_rgba(255,255,255,0.04)]">
      <Container className="flex h-16 items-center justify-between gap-4">
       <Logo/>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-150 hover:bg-silk-with-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                pathname === item.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <SearchTriggerButton variant="icon" />
          <Button
            asChild
            variant="ghost"
            size="icon"
            aria-label="Cart"
            className="relative rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
          >
            <Link href="/cart">
              <Icon icon="solar:bag-3-linear" className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </Link>
          </Button>
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              className="rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Icon
                icon={theme === "dark" ? "solar:sun-linear" : "solar:moon-linear"}
                className="h-5 w-5"
              />
            </Button>
          )}

          <ShowIf
            condition={!!user}
            fallback={
              <div className="hidden gap-2 sm:flex">
                <Button
                  onClick={() => goTo("sign-in")}
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                >
                  Sign in
                </Button>
                <Button
                  onClick={() => goTo("sign-up")}
                  size="sm"
                  className="flex-1"
                >
                  Sign up
                </Button>
              </div>
            }
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-full focus:outline-none focus:ring-2 focus:ring-ring">
                  <Avatar className="h-9 w-9">
                    <AvatarImage
                      src={user?.photoURL ?? undefined}
                      alt={user?.name ?? "user"}
                    />
                    <AvatarFallback>
                      {user?.name?.[0]?.toUpperCase() ?? "U"}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-xl border-0 bg-card p-1.5 text-card-foreground shadow-lg ring-0">
                <DropdownMenuLabel className="space-y-1 px-2.5 py-2.5">
                  <p className="text-sm font-semibold">
                    {user?.name ?? "Account"}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user?.email}
                  </p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="my-1.5 bg-border/50" />
                <DropdownMenuItem className="cursor-pointer gap-1.5 rounded-md px-2.5 py-2.5" onClick={() => router.push(dashboardHref)}>
                  <Icon icon="solar:widget-linear" className="mr-2 h-4 w-4" />{" "}
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer gap-1.5 rounded-md px-2.5 py-2.5"
                  onClick={() => router.push("/user/dashboard/profile")}
                >
                  <Icon icon="solar:user-linear" className="mr-2 h-4 w-4" />{" "}
                  Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-1.5 bg-border/50" />
                <DropdownMenuItem className="cursor-pointer gap-1.5 rounded-md px-2.5 py-2.5" onClick={handleLogout}>
                  <Icon icon="solar:logout-2-linear" className="mr-2 h-4 w-4" />{" "}
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </ShowIf>

          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <Icon
              icon={
                open
                  ? "solar:close-circle-linear"
                  : "solar:hamburger-menu-linear"
              }
              className="h-5 w-5"
                  />
          </Button>
        </div>
      </Container>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-background/95 shadow-[inset_0_1px_0_rgba(24,24,27,0.06)] backdrop-blur dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] md:hidden"
          >
            <Container className="flex flex-col gap-1 py-3">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary",
                    pathname === item.href ? "bg-primary/10 text-primary" : "text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <ShowIf condition={!user}>
                <div className="mt-2 flex gap-2 pt-2">
                  <Button
                    onClick={() => goTo("sign-in")}
                    variant="ghost"
                    size="sm"
                    className="flex-1"
                  >
                    Sign in
                  </Button>
                  <Button
                    onClick={() => goTo("sign-up")}
                    size="sm"
                    className="flex-1"
                  >
                    Sign up
                  </Button>
                </div>
              </ShowIf>
            </Container>
                
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}



export const Logo = () => {
  return (
     <Link href="/" className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm shadow-primary/20">
            <Icon icon="solar:chef-hat-bold-duotone" className="h-5 w-5" />
          </span>
          <span className="text-lg font-semibold tracking-tight text-foreground">RestOS</span>
        </Link>
  )
}
