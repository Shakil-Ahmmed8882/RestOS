"use client";

import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react";
import { useGetAllBlogsQuery } from "@/redux/featureApi/blogApi";
import { DragScrollRow } from "@/components/rest-os-ui/scroll/DragScrollRow";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import type { BlogItem } from "@/modules/blog/types/blog.types";

/**
 * Editorial CTA strip on the food browse page that surfaces the blog.
 *
 * The primary action opens the blog index, and each preview opens its post.
 * - Card images degrade through BaseImage so missing assets don't break
 *   layout.
 */
export function FoodBlogCtaSection({
  layout = "wide",
}: {
  layout?: "wide" | "responsive";
}) {
  const router = useRouter();
  const { data, isLoading } = useGetAllBlogsQuery([
    { name: "limit", value: "6" },
    { name: "sort", value: "-createdAt" },
  ]);

  const list = (data as any)?.data;
  const items: BlogItem[] = Array.isArray(list) ? list : [];

  // Don't render at all on a true empty server response; the strip would
  // feel like dead weight. Loading shows skeletons instead.
  if (!isLoading && items.length === 0) return null;

  if (layout === "responsive") {
    const featured = items.find((item) => item?._id);

    return (
      <>
        <section className="grid min-w-0 gap-5 rounded-2xl bg-card p-5 font-sans shadow-sm lg:hidden sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                <Icon icon="solar:notebook-bookmark-bold" className="h-3.5 w-3.5" />
                From the blog
              </span>
              <h2 className="mt-2 text-lg font-bold tracking-tight text-foreground sm:text-xl">
                Insights, recipes &amp; the craft behind the food
              </h2>
              <p className="mt-1 max-w-xl text-sm leading-6 text-muted-foreground">
                Quick reads from the kitchen, hand-picked stories you can finish
                with your coffee.
              </p>
              <button
                type="button"
                onClick={() => router.push("/blog")}
                className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              >
                Read the blog
              </button>
            </div>
          </div>
          <DragScrollRow className="min-w-0">
            {isLoading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <CtaPreviewSkeleton key={i} />
                ))
              : items.map((blog) =>
                  blog?._id ? (
                    <CtaPreviewCard
                      key={blog._id}
                      blog={blog}
                      onClick={() => router.push(`/blog/${blog._id}`)}
                    />
                  ) : null,
                )}
          </DragScrollRow>
        </section>

        <section className="hidden min-w-0 overflow-hidden rounded-2xl bg-card font-sans shadow-sm lg:block">
          <div className="relative aspect-[1.55] w-full overflow-hidden bg-silk-with-hover">
            {isLoading ? (
              <div className="h-full w-full animate-pulse bg-muted" />
            ) : featured ? (
              <BaseImage
                src={featured.image}
                fallback="/images/restos-blog-workspace.png"
                alt={featured.title}
                className="h-full w-full"
                imgClass="object-cover"
                sizes="320px"
              />
            ) : null}
          </div>
          <div className="space-y-3 p-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
              <Icon icon="solar:notebook-bookmark-bold" className="h-3.5 w-3.5" />
              From the blog
            </span>
            <div>
              <h2 className="text-base font-bold leading-snug tracking-tight text-foreground">
                Insights, recipes &amp; the craft behind the food
              </h2>
              <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                Quick reads from the kitchen, hand-picked stories you can finish
                with your coffee.
              </p>
            </div>
            <button
              type="button"
              onClick={() => router.push("/blog")}
              className="inline-flex h-9 w-full items-center justify-center rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-sm shadow-primary/15 transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              Read the blog
            </button>
          </div>
        </section>
      </>
    );
  }

  return (
    <section className="grid min-w-0 gap-5 rounded-2xl bg-silk p-5 font-sans sm:p-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:items-center lg:gap-8">
      <div className="mb-0 flex flex-wrap items-start justify-between gap-4 lg:flex-col lg:items-start">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
            <Icon icon="solar:notebook-bookmark-bold" className="h-3.5 w-3.5" />
            From the blog
          </span>
          <h2 className="mt-2 text-lg font-bold tracking-tight text-foreground sm:text-xl">
            Insights, recipes &amp; the craft behind the food
          </h2>
          <p className="mt-1 max-w-xl text-sm leading-6 text-muted-foreground">
            Quick reads from the kitchen, hand-picked stories you can finish
            with your coffee.
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.push("/blog")}
          className="inline-flex h-10 w-fit shrink-0 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          Read the blog
        </button>
      </div>

      <DragScrollRow className="min-w-0">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <CtaPreviewSkeleton key={i} />
            ))
          : items.map((b) =>
              b?._id ? (
                <CtaPreviewCard
                  key={b._id}
                  blog={b}
                  onClick={() => router.push(`/blog/${b._id}`)}
                />
              ) : null,
            )}
      </DragScrollRow>
    </section>
  );
}

function CtaPreviewCard({
  blog,
  onClick,
}: {
  blog: BlogItem;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-[220px] shrink-0 overflow-hidden rounded-2xl bg-card text-left shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-[240px]"
    >
      <div className="relative h-[120px] overflow-hidden">
        <BaseImage
          src={blog?.image}
          fallback="/images/restos-blog-workspace.png"
          alt={blog?.title}
          className="h-full w-full"
          imgClass="transition-transform duration-300 group-hover:scale-105"
          sizes="240px"
        />
        {blog?.category && (
          <span className="absolute left-2 top-2 inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
            {blog.category}
          </span>
        )}
      </div>
      <div className="space-y-1.5 p-3">
        <p className="text-sm font-semibold text-foreground line-clamp-2 min-h-[2.5rem] group-hover:text-primary transition-colors">
          {blog?.title ?? "Untitled"}
        </p>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
          Read more
        </span>
      </div>
    </button>
  );
}

function CtaPreviewSkeleton() {
  return (
    <div className="w-[220px] shrink-0 overflow-hidden rounded-2xl bg-card shadow-sm sm:w-[240px]">
      <div className="h-[120px] w-full animate-pulse bg-muted" />
      <div className="space-y-2 p-3">
        <div className="h-3 w-4/5 animate-pulse rounded bg-muted" />
        <div className="h-3 w-3/5 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
