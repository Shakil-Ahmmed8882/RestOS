"use client";

import { useCallback, useMemo, useState } from "react";
import {
  default as commentApi,
  useAddCommentOnBlogMutation,
} from "@/redux/featureApi/commentApi";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useInfiniteScrollController } from "@/components/rest-os-ui/infinite-scroll";
import type { BlogComment } from "@/modules/blog/types/blog.types";

export type CommentsSort = "newest" | "popular";

type Props = {
  blogId: string;
};

export const useCommentsContextHelper = (props: Props) => {
  const { blogId } = props;
  const user = useAppSelector((s) => s?.auth?.user);
  const dispatch = useAppDispatch();
  const [totalCount, setTotalCount] = useState<number | null>(null);
  const fetchPage = useCallback(async (page: number) => {
    const response = await dispatch(commentApi.endpoints.getCommentsPage.initiate({ id: blogId, page, limit: 10 }, { forceRefetch: true })).unwrap();
    const items = response?.data ?? [];
    const total = Number(response?.meta?.total ?? 0);
    setTotalCount(total);
    return { items, hasMore: page * 10 < total };
  }, [blogId, dispatch]);
  const list = useInfiniteScrollController<BlogComment>({ fetchPage, autoLoadInitial: Boolean(blogId) });

  const [sort, setSort] = useState<CommentsSort>("newest");
  const [replyOpenFor, setReplyOpenFor] = useState<string | null>(null);
  const [expandedThreads, setExpandedThreads] = useState<Set<string>>(
    new Set(),
  );

  const [submitComment, { isLoading: submitting }] =
    useAddCommentOnBlogMutation();

  const comments = useMemo<BlogComment[]>(() => {
    const loaded = list.items as BlogComment[];
    if (sort === "popular") {
      return [...loaded].sort(
        (a, b) => (b?.replies?.length ?? 0) - (a?.replies?.length ?? 0),
      );
    }
    return [...loaded].sort(
      (a, b) =>
        new Date(b?.createdAt ?? 0).getTime() -
        new Date(a?.createdAt ?? 0).getTime(),
    );
  }, [list.items, sort]);

  const toggleReplyOpen = useCallback((commentId: string | null) => {
    setReplyOpenFor((prev) => (prev === commentId ? null : commentId));
  }, []);

  const toggleThread = useCallback((commentId: string) => {
    setExpandedThreads((prev) => {
      const next = new Set(prev);
      if (next.has(commentId)) next.delete(commentId);
      else next.add(commentId);
      return next;
    });
  }, []);

  const expandThread = useCallback((commentId: string) => {
    setExpandedThreads((prev) => {
      if (prev.has(commentId)) return prev;
      const next = new Set(prev);
      next.add(commentId);
      return next;
    });
  }, []);

  /**
   * Submit a new comment optimistically. The temp doc carries:
   *  - the authed user (so the avatar + name show instantly)
   *  - a local blob URL for the picked image (revoked on swap)
   *  - a _tempId / _pending flag the API layer uses to splice the
   *    server-confirmed doc back in.
   */
  const submitNewComment = useCallback(
    async (text: string, file?: File | null) => {
      const trimmed = text.trim();
      if (!trimmed || !user) return false;
      const tempId = `temp-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const localImageUrl =
        file && typeof window !== "undefined"
          ? URL.createObjectURL(file)
          : undefined;
      const optimistic: BlogComment = {
        _id: tempId,
        _tempId: tempId,
        _pending: true,
        comment: trimmed,
        blog: blogId,
        user: { _id: user?.id, name: user?.name ?? "You", photo: user?.photoURL ?? null, role: user?.role },
        image: localImageUrl ?? null,
        imagePublicId: null,
        createdAt: new Date().toISOString(),
        replies: [],
        _localImageUrl: localImageUrl,
      } as BlogComment;
      list.prependItem(optimistic);
      try {
        const response = await submitComment({
          blog: blogId,
          comment: trimmed,
          file: file ?? undefined,
          _tempEntry: optimistic,
        }).unwrap();
        const saved = response?.data as BlogComment | undefined;
        if (saved?._id) {
          list.replaceItem((item) => item._id === tempId, saved);
          setTotalCount((current) => current === null ? list.items.length + 1 : current + 1);
        }
        else list.removeItem((item) => item._id === tempId);
        return true;
      } catch {
        list.removeItem((item) => item._id === tempId);
        if (localImageUrl) {
          try {
            URL.revokeObjectURL(localImageUrl);
          } catch {
            /* noop */
          }
        }
        return false;
      }
    },
    [blogId, list, submitComment, user],
  );

  const updateCommentInList = useCallback((updated: BlogComment) => {
    if (updated?._id) list.replaceItem((item) => item._id === updated._id, updated);
  }, [list]);
  const removeCommentFromList = useCallback((id: string) => {
    const wasLoaded = list.items.some((item) => item._id === id);
    list.removeItem((item) => item._id === id);
    if (wasLoaded) setTotalCount((current) => Math.max(0, (current ?? list.items.length) - 1));
  }, [list]);

  return {
    blogId,
    user,
    comments,
    commentCount: totalCount ?? (list.items.length > 0 ? list.items.length : null),
    isLoading: list.status === "loading" && list.items.length === 0,
    isFetching: list.status === "loading",
    error: list.error,
    refetch: list.reset,
    hasMore: list.hasMore,
    loadMore: list.loadMore,
    listStatus: list.status,
    retry: list.retry,
    updateCommentInList,
    removeCommentFromList,
    sort,
    setSort,
    replyOpenFor,
    toggleReplyOpen,
    expandedThreads,
    toggleThread,
    expandThread,
    submitNewComment,
    submitting,
  };
};
