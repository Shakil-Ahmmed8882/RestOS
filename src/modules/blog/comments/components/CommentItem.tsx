"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Icon } from "@iconify/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MultipageModal } from "@/components/rest-os-ui/modal/multipage-modal/MultipageModal";
import { ConfirmDestructiveSection } from "@/components/rest-os-ui/modal/confirm-destructive";
import {
  useDeleteCommentOnBlogMutation,
  useUpdateCommentOnBlogMutation,
} from "@/redux/featureApi/commentApi";
import { useCommentsSelector } from "../context/CommentsContext";
import { useRequireAuth } from "../hooks/useRequireAuth";
import { useIsOwner } from "../hooks/useOwnership";
import { ReplyComposer } from "./ReplyComposer";
import { ReplyItem } from "./ReplyItem";
import type { BlogAuthor, BlogComment } from "@/modules/blog/types/blog.types";
import { BaseTextarea } from "@/components/rest-os-ui/forms/BaseTextarea";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";

type Props = {
  comment: BlogComment | null | undefined;
};

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function fmtDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function authorOf(user: unknown): BlogAuthor {
  if (!user) return { name: "Anonymous" };
  if (typeof user === "string") return { name: "User" };
  const u = user as Record<string, any>;
  return {
    _id: u?._id,
    name: u?.name ?? "User",
    photo: u?.photo ?? null,
    role: u?.role,
  };
}


export function CommentItem(props: Props) {
  const { comment } = props;
  const {
    blogId,
    replyOpenFor,
    toggleReplyOpen,
    updateCommentInList,
    removeCommentFromList,
  } = useCommentsSelector();
  const [showAllReplies, setShowAllReplies] = useState(false);
  const { requireAuth } = useRequireAuth();

  // Strict owner-only check — admins do NOT get Edit/Delete on the
  // public comments UI. Moderation belongs in the dashboard.
  const isOwner = useIsOwner(comment?.user);

  const [editing, setEditing] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [draft, setDraft] = useState(comment?.comment ?? "");
  // Image edit state: a freshly-picked file replaces; `removed` clears the existing one.
  const [pickedFile, setPickedFile] = useState<File | null>(null);
  const [pickedPreview, setPickedPreview] = useState<string | null>(null);
  const [removed, setRemoved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [updateComment, { isLoading: saving }] = useUpdateCommentOnBlogMutation();
  const [deleteComment, { isLoading: deleting }] = useDeleteCommentOnBlogMutation();

  // Revoke local blob URL on unmount / change.
  useEffect(() => {
    return () => {
      if (pickedPreview) {
        try {
          URL.revokeObjectURL(pickedPreview);
        } catch {
          /* noop */
        }
      }
    };
  }, [pickedPreview]);

  if (!comment) return null;

  const author = authorOf(comment?.user);
  // Newest-first so optimistic top-inserts land at the top visually,
  // and pending rows are always visible above the "See more" fold.
  const replies = [...(comment?.replies ?? [])]
    .filter(Boolean)
    .sort((a, b) => {
      // Always pin pending replies to the very top.
      if (a?._pending && !b?._pending) return -1;
      if (!a?._pending && b?._pending) return 1;
      return (
        new Date(b?.createdAt ?? 0).getTime() -
        new Date(a?.createdAt ?? 0).getTime()
      );
    });
  const isReplyOpen = replyOpenFor === comment._id;
  const REPLIES_VISIBLE_BY_DEFAULT = 2;
  const hasOverflow = replies.length > REPLIES_VISIBLE_BY_DEFAULT;
  const visibleReplies = showAllReplies
    ? replies
    : replies.slice(0, REPLIES_VISIBLE_BY_DEFAULT);
  const hiddenReplyCount = replies.length - visibleReplies.length;
  // Both actions require strict ownership. The server still lets admins
  // delete, but the UI only surfaces that for the author.
  const canEdit = isOwner;
  const canDelete = isOwner;
  const isPending = Boolean(comment?._pending);
  const busy = saving || deleting;

  // What image should the edit panel show right now?
  // - just picked file → its preview
  // - removed → nothing
  // - otherwise → server image
  const editImageSrc = pickedPreview ?? (removed ? null : comment?.image ?? null);

  const handleReplyClick = () => {
    if (!requireAuth()) return;
    toggleReplyOpen(comment._id);
  };

  const handlePickImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    if (!picked) return;
    if (!ACCEPTED.includes(picked.type)) {
      toast.error("Only JPG, PNG, WebP or GIF images are supported.");
      return;
    }
    if (picked.size > MAX_BYTES) {
      toast.error("Image must be smaller than 5 MB.");
      return;
    }
    if (pickedPreview) {
      try {
        URL.revokeObjectURL(pickedPreview);
      } catch {
        /* noop */
      }
    }
    setPickedFile(picked);
    setPickedPreview(URL.createObjectURL(picked));
    setRemoved(false);
    e.target.value = "";
  };

  const handleClearImage = () => {
    if (pickedPreview) {
      try {
        URL.revokeObjectURL(pickedPreview);
      } catch {
        /* noop */
      }
    }
    setPickedFile(null);
    setPickedPreview(null);
    // If the server had an image and the user clears, treat as removeImage.
    setRemoved(Boolean(comment?.image));
  };

  const resetEditState = () => {
    setEditing(false);
    setDraft(comment?.comment ?? "");
    if (pickedPreview) {
      try {
        URL.revokeObjectURL(pickedPreview);
      } catch {
        /* noop */
      }
    }
    setPickedFile(null);
    setPickedPreview(null);
    setRemoved(false);
  };

  const handleSave = async () => {
    const trimmed = draft.trim();
    if (!trimmed && !pickedFile && !removed) {
      resetEditState();
      return;
    }
    try {
      const response = await updateComment({
        id: comment._id,
        blogId,
        // Only send `comment` if it actually changed.
        ...(trimmed !== comment?.comment && { comment: trimmed || undefined }),
        ...(pickedFile && { file: pickedFile }),
        ...(removed && !pickedFile && { removeImage: true }),
      }).unwrap();
      const saved = response?.data as BlogComment | undefined;
      updateCommentInList(saved?._id ? saved : { ...comment, comment: trimmed, ...(removed && !pickedFile ? { image: null } : {}), ...(pickedFile ? { image: URL.createObjectURL(pickedFile) } : {}) } as BlogComment);
      resetEditState();
    } catch (e: any) {
      toast.error(e?.data?.message ?? "Couldn't save comment");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteComment({ id: comment._id, blogId }).unwrap();
      removeCommentFromList(comment._id);
      setConfirmOpen(false);
    } catch (e: any) {
      toast.error(e?.data?.message ?? "Couldn't delete comment");
    }
  };

  return (
    <article
      className={`flex items-start gap-3 rounded-2xl bg-card p-4 shadow-[0_1px_2px_rgba(15,23,42,0.02)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.08)] sm:gap-4 sm:p-5 ${isPending ? "opacity-75" : ""}`}
    >
      <Avatar className="h-10 w-10 flex-shrink-0">
        <AvatarImage src={author?.photo ?? undefined} alt={author?.name} />
        <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
          {author?.name?.[0]?.toUpperCase() ?? "U"}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <div
          className={`max-w-full rounded-2xl rounded-tl-md px-3.5 py-2 align-top ${
            editing ? "block bg-transparent px-0 py-0" : "inline-block bg-silk px-4 py-3"
          }`}
        >
          {!editing && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="cursor-pointer text-[15px] font-semibold leading-5 text-foreground hover:underline">
                {author?.name}
              </span>
            </div>
          )}

          {editing ? (
            <div className="space-y-3">
              <BaseTextarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-xl border-0 bg-silk text-[14px] leading-snug text-foreground p-3 outline-none focus:ring-0 focus-visible:ring-2 focus-visible:ring-primary/50"
              />

              {editImageSrc && (
                <div className="relative aspect-[4/3] w-full max-w-[360px] overflow-hidden rounded-xl">
                  <BaseImage
                    src={editImageSrc}
                    alt="comment attachment"
                    className="h-full w-full"
                  />
                  <button
                    type="button"
                    onClick={handleClearImage}
                    aria-label="Remove image"
                    className="absolute top-2 right-2 h-7 w-7 rounded-full bg-black/55 backdrop-blur text-white flex items-center justify-center hover:bg-black/70"
                  >
                    <Icon icon="solar:close-circle-bold" className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full bg-zinc-100 px-3 text-xs font-medium text-foreground transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:bg-zinc-800 dark:hover:bg-zinc-700"
                >
                  <Icon icon="solar:gallery-add-linear" className="h-4 w-4" />
                  {editImageSrc ? "Change photo" : "Add photo"}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={ACCEPTED.join(",")}
                  onChange={handlePickImage}
                  className="hidden"
                />

                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-zinc-200 px-4 text-xs font-semibold text-foreground transition-colors hover:bg-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-60 dark:bg-zinc-700 dark:hover:bg-zinc-600"
                  >
                    {saving ? (
                      <>
                        <Icon
                          icon="solar:refresh-linear"
                          className="h-3.5 w-3.5 animate-spin"
                        />
                        Saving
                      </>
                    ) : (
                      "Save"
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={resetEditState}
                    disabled={saving}
                    className="h-9 rounded-full px-4 text-xs font-medium text-muted-foreground hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:hover:bg-zinc-800"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <p className="mt-1 text-[15px] leading-relaxed text-foreground whitespace-pre-wrap break-words">
              {comment?.comment}
            </p>
          )}
        </div>

        {comment?.image && !editing && (
          <a
            href={comment.image}
            target="_blank"
            rel="noopener noreferrer"
            className="group/img relative mt-4 block aspect-[4/3] w-full max-w-[360px] overflow-hidden rounded-2xl shadow-[0_1px_3px_rgba(15,23,42,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]"
          >
            <BaseImage
              src={comment.image}
              alt="comment attachment"
              loading="lazy"
              className="h-full w-full cursor-zoom-in"
              imgClass="transition-transform duration-200 group-hover/img:scale-[1.02]"
            />
          </a>
        )}

        {/* Action row — Facebook style: bold mini-links, then a dot, then the time */}
        {!editing && (
          <div className="mt-4 flex min-h-8 flex-wrap items-center gap-4 pl-3.5 text-sm text-muted-foreground">
            {isPending ? (
              <span className="font-semibold text-primary">Posting…</span>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleReplyClick}
                  className="cursor-pointer font-semibold text-foreground/70 transition-colors hover:text-primary"
                  disabled={busy}
                >
                  Reply
                </button>
                {canEdit && (
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    disabled={busy}
                    className="cursor-pointer font-semibold text-foreground/70 transition-colors hover:text-primary"
                  >
                    Edit
                  </button>
                )}
                {canDelete && (
                  <button
                    type="button"
                    onClick={() => setConfirmOpen(true)}
                    disabled={busy}
                    className="cursor-pointer font-semibold text-foreground/70 transition-colors hover:text-primary"
                  >
                    Delete
                  </button>
                )}
                <span className="text-muted-foreground/50" aria-hidden>·</span>
                <span className="text-muted-foreground/80">
                  {fmtDate(comment?.createdAt)}
                </span>
              </>
            )}
          </div>
        )}

        {isReplyOpen && !editing && (
          // Keep the composer open after submit so the user can fire off
          // multiple replies in a row — no `onSubmitted` close handler.
          <ReplyComposer commentId={comment._id} />
        )}

        {replies.length > 0 && (
          <div
            // Facebook-style branch:
            //   • a single soft vertical TRUNK aligned to the parent avatar's
            //     center column (avatar is h-10/w-10 → center at 20px = left-5)
            //   • each reply gets its own L-curve elbow that branches off the
            //     trunk at the reply avatar's center, on the same vertical
            //   • trunk fades into transparent at the bottom of the last reply
            //     so it doesn't dangle past the content
            className="relative mt-6 pl-8 sm:pl-9 before:pointer-events-none before:absolute before:left-5 before:top-0 before:bottom-7 before:w-px before:bg-zinc-400/[0.08] dark:before:bg-white/[0.025]"
          >
            <ul
              id={`replies-${comment._id}`}
              className="space-y-6"
              role="list"
              aria-label={`${replies.length} ${replies.length === 1 ? "reply" : "replies"}`}
            >
              {visibleReplies.map((r) =>
                r?._id ? (
                  <li
                    key={r._id}
                    // L-curve elbow: a small rounded-corner box that meets the
                    // trunk on its right edge and curves down+right toward the
                    // reply avatar. Positioned at top-4 so it lines up with
                    // the reply avatar's vertical center (h-8 avatar → 16px).
                    className="relative before:pointer-events-none before:absolute before:left-[-12px] before:sm:left-[-16px] before:top-0 before:h-4 before:w-3 before:sm:w-4 before:rounded-bl-2xl before:border-b before:border-l before:border-zinc-400/[0.08] dark:before:border-white/[0.025] animate-in fade-in slide-in-from-top-1 duration-200"
                  >
                    <ReplyItem reply={r} commentId={comment._id} />
                  </li>
                ) : null,
              )}
            </ul>

            {hasOverflow && (
              <button
                type="button"
                onClick={() => setShowAllReplies((v) => !v)}
                aria-expanded={showAllReplies}
                aria-controls={`replies-${comment._id}`}
                className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground/70 hover:text-primary transition-colors"
              >
                <Icon
                  icon={
                    showAllReplies
                      ? "solar:alt-arrow-up-linear"
                      : "solar:alt-arrow-down-linear"
                  }
                  className="h-3.5 w-3.5"
                />
                {showAllReplies
                  ? "Hide replies"
                  : `View ${hiddenReplyCount} more ${hiddenReplyCount === 1 ? "reply" : "replies"}`}
              </button>
            )}
          </div>
        )}
      </div>

      <MultipageModal
        open={confirmOpen}
        onOpenChange={(next) => !next && setConfirmOpen(false)}
        initialPageId="confirm-comment-delete"
      >
        <MultipageModal.Page id="confirm-comment-delete" maxWidth="max-w-[460px]">
          <ConfirmDestructiveSection
            subject="this comment"
            itemName={(comment?.comment ?? "").slice(0, 80) || "comment"}
            isLoading={deleting}
            onConfirm={handleDelete}
            onCancel={() => setConfirmOpen(false)}
          />
        </MultipageModal.Page>
      </MultipageModal>
    </article>
  );
}
