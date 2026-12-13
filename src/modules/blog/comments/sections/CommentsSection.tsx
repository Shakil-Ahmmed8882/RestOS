"use client";

import { Icon } from "@iconify/react";
import { useCommentsSelector } from "../context/CommentsContext";
import { CommentsHeader } from "../components/CommentsHeader";
import { CommentComposer } from "../components/CommentComposer";
import { CommentItem } from "../components/CommentItem";
import { CommentsSkeleton } from "../components/CommentsSkeleton";
import { InfiniteScrollSentinel } from "@/components/rest-os-ui/infinite-scroll";

export function CommentsSection() {
  const { comments, isLoading, hasMore, loadMore, listStatus, retry } = useCommentsSelector();
  return (
    <section aria-label="Comments" className="space-y-5 rounded-2xl bg-zinc-100/60 p-4 dark:bg-white/[0.025] sm:space-y-6 sm:p-5">
      <div className="rounded-2xl bg-card p-4 shadow-[0_1px_2px_rgba(15,23,42,0.02)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.08)] sm:px-5">
        <CommentsHeader />
      </div>
      <CommentComposer />
      {isLoading ? <CommentsSkeleton count={4} /> : comments.length === 0 ? (
        <div className="rounded-2xl bg-card p-10 text-center shadow-[0_1px_2px_rgba(15,23,42,0.02)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.08)] sm:p-14">
          <Icon icon="solar:chat-round-dots-linear" className="mx-auto mb-3 h-12 w-12 text-primary/40" />
          <p className="text-base font-semibold text-foreground">Be the first to comment</p>
          <p className="mt-1 text-sm text-muted-foreground">Share what you think about this post.</p>
        </div>
      ) : (
        <div className="space-y-5 sm:space-y-6">
          {comments.map((comment) => comment?._id ? <CommentItem key={comment._id} comment={comment} /> : null)}
          <InfiniteScrollSentinel onIntersect={loadMore} enabled={hasMore && listStatus === "idle"} className="flex min-h-12 items-center justify-center py-4 text-xs text-muted-foreground">
            {listStatus === "loading" && <><Icon icon="solar:refresh-linear" className="mr-1.5 h-3.5 w-3.5 animate-spin" />Loading more comments…</>}
          </InfiniteScrollSentinel>
          {listStatus === "error" && <div className="rounded-2xl bg-card px-4 py-3 text-center shadow-[0_1px_2px_rgba(15,23,42,0.02)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.08)]"><button type="button" onClick={retry} className="cursor-pointer py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">Couldn’t load more comments. Retry</button></div>}
        </div>
      )}
    </section>
  );
}
