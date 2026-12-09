"use client";

import { Icon } from "@iconify/react";
import { useMultipageModalSelector } from "@/components/rest-os-ui/modal/multipage-modal/provider/MultipageModalContext";
import { useRequireAuth } from "@/modules/blog/comments/hooks/useRequireAuth";

export function BlogHeroSection() {
  const { open, goTo } = useMultipageModalSelector();
  const { requireAuth } = useRequireAuth();

  const handleWrite = () => {
    if (!requireAuth()) return;
    try {
      open("blog-create");
    } catch {
      goTo("blog-create");
    }
  };

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-24 -top-32 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-12 text-left sm:px-6 sm:py-14">
        
        <h1 className="mt-0 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Insight and Updates
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          A collection of hand-picked articles for foodies, by foodies. Deep
          dives, insights, and honest advice to navigate the culinary
          landscape.
        </p>
        <div className="mt-6 flex items-center justify-start gap-3">
          <button
            type="button"
            onClick={handleWrite}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <Icon icon="solar:pen-new-square-bold" className="h-4 w-4" />
            Write a story
          </button>
        </div>
      </div>
    </section>
  );
}
