"use client";

import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import {
  CommentsProvider,
  CommentsSection,
} from "@/modules/blog/comments";
import { useBlogDetails } from "./hooks/useBlogDetails";
import { BlogDetailsHeroSection } from "./sections/BlogDetailsHeroSection";
import { BlogDetailsBodySection } from "./sections/BlogDetailsBodySection";
import { BlogDetailsSkeleton } from "./loading/placeholder/BlogDetailsSkeleton";

type Props = {
  blogId: string;
};

export function BlogDetailsHomeLayout(props: Props) {
  const { blogId } = props;
  const router = useRouter();
  const { blog, isLoading, error } = useBlogDetails({ blogId });

  if (isLoading) {
    return (
      <ErrorBoundary>
        <BlogDetailsSkeleton />
      </ErrorBoundary>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-4">
        <Icon
          icon="solar:document-text-linear"
          className="h-12 w-12 text-muted-foreground/50"
        />
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Article not found
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            The post you&apos;re looking for may have been removed.
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.push("/blog")}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <Icon icon="solar:arrow-left-linear" className="h-4 w-4" />
          Back to articles
        </button>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <CommentsProvider blogId={blogId}>
        <div className="min-h-screen bg-zinc-50 px-3 py-5 dark:bg-background sm:px-5 sm:py-7 lg:py-8">
          <article className="mx-auto max-w-4xl space-y-8 rounded-3xl bg-card px-5 py-7 font-sans shadow-[0_1px_3px_rgba(15,23,42,0.025)] sm:px-9 sm:py-9 dark:shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
            <button
              type="button"
              onClick={() => router.push("/blog")}
              className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-silk-with-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <Icon icon="solar:arrow-left-linear" className="h-3.5 w-3.5" />
              All articles
            </button>

            <BlogDetailsHeroSection blog={blog} />
            <BlogDetailsBodySection blog={blog} />

            <hr className="border-0 border-t border-zinc-500/[0.025] dark:border-white/[0.025]" />

            <CommentsSection />
          </article>
        </div>
      </CommentsProvider>
    </ErrorBoundary>
  );
}
