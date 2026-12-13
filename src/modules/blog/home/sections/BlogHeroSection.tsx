"use client";

import Image from "next/image";
import { Icon } from "@iconify/react";
import { useMultipageModalSelector } from "@/components/rest-os-ui/modal/multipage-modal/provider/MultipageModalContext";
import { useRequireAuth } from "@/modules/blog/comments/hooks/useRequireAuth";

const benefits = [
  { icon: "solar:checklist-minimalistic-linear", label: "Practical ideas" },
  { icon: "solar:chat-round-line-linear", label: "Real experiences" },
  { icon: "solar:users-group-rounded-linear", label: "A food-loving community" },
];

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
    <section className="blog-hero">
      <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:min-h-[440px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-8 lg:py-14">
        <div className="relative z-10 max-w-[620px]">
          <h1 className="max-w-[650px] text-[clamp(2.4rem,5vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.045em] text-foreground">
            Good food starts with a good story.
          </h1>
          <p className="mt-6 max-w-[560px] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-[1.65]">
            Discover recipes, kitchen advice, and thoughtful stories from people who love making and sharing good food.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={handleWrite}
              className="inline-flex h-12 w-full max-w-[280px] items-center justify-center gap-2 rounded-xl bg-primary px-7 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Icon icon="solar:pen-new-square-linear" className="h-[18px] w-[18px]" />
              Write a story
            </button>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground sm:mt-11">
            {benefits.map((benefit) => (
              <li key={benefit.label} className="inline-flex items-center gap-2">
                <Icon icon={benefit.icon} className="h-5 w-5 text-primary" aria-hidden="true" />
                {benefit.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto aspect-[1.42/1] w-full max-w-[610px] overflow-hidden rounded-2xl shadow-[0_2px_8px_rgba(15,23,42,0.06)] lg:aspect-[1.2/1] lg:max-w-none dark:shadow-[0_2px_8px_rgba(0,0,0,0.18)]">
          <Image
            src="/images/restos-blog-workspace.png"
            alt="A bright kitchen workspace with a laptop, fresh ingredients, coffee, and herbs"
            fill
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="blog-hero-image object-cover"
          />
        </div>
      </div>
      <div className="blog-hero-rule" aria-hidden="true" />
    </section>
  );
}
