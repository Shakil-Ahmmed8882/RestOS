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
    <div className="space-y-6">
      <CommentsHeader />
      <CommentComposer />
      {isLoading ? <CommentsSkeleton count={4} /> : comments.length === 0 ? (
        <div className="rounded-2xl bg-muted/50 p-10 text-center ring-1 ring-zinc-200/60 dark:ring-white/[0.04] sm:p-14">
          <Icon icon="solar:chat-round-dots-linear" className="mx-auto mb-3 h-12 w-12 text-primary/40" />
          <p className="text-base font-semibold text-foreground">Be the first to comment</p>
          <p className="mt-1 text-sm text-muted-foreground">Share what you think about this post.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => comment?._id ? <CommentItem key={comment._id} comment={comment} /> : null)}
          <InfiniteScrollSentinel onIntersect={loadMore} enabled={hasMore && listStatus === "idle"} className="flex min-h-12 items-center justify-center py-4 text-xs text-muted-foreground">
            {listStatus === "loading" && <><Icon icon="solar:refresh-linear" className="mr-1.5 h-3.5 w-3.5 animate-spin" />Loading more comments…</>}
          </InfiniteScrollSentinel>
          {listStatus === "error" && <button type="button" onClick={retry} className="w-full py-3 text-xs font-semibold text-primary">Couldn’t load more comments. Retry</button>}
        </div>
      )}
    </div>
  );
}
