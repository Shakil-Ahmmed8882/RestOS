"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { useTheme } from "next-themes";
import { Container } from "@/components/layouts/Container";
import { Logo } from "./PublicHeader";

const SECTIONS = [
  {
    title: "Discover",
    links: [
      { label: "Food", href: "/food" },
      { label: "Recipes", href: "/recipe/new" },
      { label: "Blog", href: "/blog" },
      { label: "Categories", href: "/all-categories" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/sign-in" },
      { label: "Sign up", href: "/sign-up" },
      { label: "Dashboard", href: "/user/dashboard" },
      { label: "Saved blogs", href: "/user/dashboard/saved-blogs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Terms", href: "#" },
      { label: "Privacy", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];

export function PublicFooter() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <footer className="mt-0 border-t border-border bg-background text-foreground">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.35fr_repeat(3,minmax(0,1fr))]">
        <div className="space-y-4 md:pr-6">
          <Logo/>
          <p className="max-w-xs text-sm leading-6 text-muted-foreground">
            Discover restaurant-grade food, recipes, and stories — all in one place.
          </p>
          <div className="flex gap-2.5 pt-1">
            {[
              { i: "logos:facebook", h: "#" },
              { i: "logos:instagram-icon", h: "#" },
              { i: "logos:twitter", h: "#" },
              { i: "logos:youtube-icon", h: "#" },
            ].map((s) => (
              <a key={s.i} href={s.h} className="grid h-9 w-9 place-items-center rounded-full bg-silk-with-hover text-muted-foreground transition-colors hover:text-primary">
                <Icon icon={s.i} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {SECTIONS.map((sec) => (
          <div key={sec.title} className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{sec.title}</h4>
            <ul className="space-y-2.5">
              {sec.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-foreground/85 transition-colors hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-border/70">
        <Container className="flex flex-col gap-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RestOS. All rights reserved.</p>
          {mounted ? (
            <div className="inline-flex w-fit items-center rounded-lg border border-border bg-card p-1" aria-label="Choose theme">
              <button
                type="button"
                onClick={() => setTheme("light")}
                aria-pressed={theme === "light"}
                className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${theme === "light" ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
              >
                <Icon icon="solar:sun-linear" className="h-4 w-4" aria-hidden="true" />
                Light
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                aria-pressed={theme === "dark"}
                className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${theme === "dark" ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
              >
                <Icon icon="solar:moon-linear" className="h-4 w-4" aria-hidden="true" />
                Dark
              </button>
            </div>
          ) : <span className="h-10 w-32" aria-hidden="true" />}
        </Container>
      </div>
    </footer>
  );
}
