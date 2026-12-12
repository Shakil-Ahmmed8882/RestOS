"use client";

import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react";
import { CHAT_CONTEXT_BY_ID } from "../seed";
import { cn } from "@/lib/utils";

interface ChatContextDrawerProps {
  conversationId: string;
  title: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function ChatContextDrawer({ conversationId, title, mobileOpen, onCloseMobile }: ChatContextDrawerProps) {
  const router = useRouter();
  const context = CHAT_CONTEXT_BY_ID[conversationId] ?? CHAT_CONTEXT_BY_ID.orders;

  function navigate(href: string) {
    router.push(href);
    onCloseMobile();
  }

  return (
    <aside
      aria-label="Conversation context"
      className={cn(
        "z-50 flex h-full shrink-0 flex-col bg-background/80 p-5 backdrop-blur-xl ring-1 ring-inset ring-zinc-200/60 dark:bg-[#151515]/90 dark:ring-white/[0.04] lg:w-[250px] xl:w-[290px] xl:backdrop-blur-0",
        mobileOpen
          ? "fixed inset-y-3 right-3 w-[min(290px,calc(100vw-24px))] rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.28)] lg:static lg:z-auto lg:rounded-none lg:shadow-none"
          : "hidden lg:flex",
      )}
    >
      <div className="mb-3 flex items-center">
        <p className="flex-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">Context</p>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close context"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-silk-with-hover text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 lg:hidden"
        >
          <Icon icon="solar:close-circle-linear" className="h-4 w-4" />
        </button>
      </div>

      <h2 className="mb-3 text-base font-semibold">{title || "New chat"}</h2>
      <dl className="space-y-0.5 text-[13px]">
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="text-muted-foreground">Section</dt>
          <dd className="font-medium">{context?.section ?? "Dashboard"}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="text-muted-foreground">Related</dt>
          <dd className="font-medium">{context?.related ?? "Orders"}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="text-muted-foreground">Saved</dt>
          <dd className="font-medium">{context?.saved ?? "Foods"}</dd>
        </div>
      </dl>

      <div className="mt-4 grid gap-2">
        {[context?.primary, context?.secondary].map((destination) => {
          if (!destination?.href) return null;
          const primary = destination.href === context?.primary?.href;
          return (
            <button
              key={destination.href}
              type="button"
              onMouseEnter={() => router.prefetch(destination.href)}
              onFocus={() => router.prefetch(destination.href)}
              onClick={() => navigate(destination.href)}
              className={cn(
                "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                primary
                  ? "bg-primary text-primary-foreground hover:opacity-90"
                  : "bg-silk-with-hover text-foreground",
              )}
            >
              {destination.label}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
