"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MultipageModal } from "@/components/rest-os-ui/modal/multipage-modal/MultipageModal";
import { ConfirmDestructiveSection } from "@/components/rest-os-ui/modal/confirm-destructive";
import {
  useDeleteReplyOnCommentMutation,
  useUpdateReplyOnCommentMutation,
} from "@/redux/featureApi/replyApi";
import { useCommentsSelector } from "../context/CommentsContext";
import { useIsOwner } from "../hooks/useOwnership";
import type { BlogReply, BlogAuthor } from "@/modules/blog/types/blog.types";
import { BaseTextarea } from "@/components/rest-os-ui/forms/BaseTextarea";

type Props = {
  reply: BlogReply | null | undefined;
  commentId: string;
};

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

export function ReplyItem(props: Props) {
  const { reply, commentId } = props;
  const { blogId } = useCommentsSelector();
  const isOwner = useIsOwner(reply?.user);
  const [editing, setEditing] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const initialText = reply?.comment ?? reply?.replyText ?? "";
  const [draft, setDraft] = useState(initialText);
  const [updateReply, { isLoading: saving }] = useUpdateReplyOnCommentMutation();
  const [deleteReply, { isLoading: deleting }] = useDeleteReplyOnCommentMutation();

  if (!reply) return null;

  const author = authorOf(reply?.user);
  const isPending = Boolean(reply?._pending);
  // Strict owner-only — admins do not get Edit/Delete on the public UI.
  const canEdit = isOwner;
  const canDelete = isOwner;
  const busy = saving || deleting;

  const handleSave = async () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    try {
      await updateReply({
        replyId: reply._id,
        commentId,
        replyText: trimmed,
        blogId,
      }).unwrap();
      setEditing(false);
    } catch (e: any) {
      toast.error(e?.data?.message ?? "Couldn't save reply");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteReply({
        replyId: reply._id,
        commentId,
        blogId,
      }).unwrap();
      setConfirmOpen(false);
    } catch (e: any) {
      toast.error(e?.data?.message ?? "Couldn't delete reply");
    }
  };

  return (
    <div className={`flex items-start gap-3 ${isPending ? "opacity-75" : ""}`}>
      <Avatar className="h-8 w-8 flex-shrink-0">
        <AvatarImage src={author?.photo ?? undefined} alt={author?.name} />
        <AvatarFallback className="bg-primary/10 text-primary text-[11px] font-semibold">
          {author?.name?.[0]?.toUpperCase() ?? "U"}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <div
          className={`max-w-full rounded-2xl rounded-tl-md px-3 py-1.5 align-top ${
            editing ? "block bg-transparent px-0 py-0" : "inline-block bg-silk px-3.5 py-2.5"
          }`}
        >
          {!editing && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="cursor-pointer text-sm font-semibold leading-5 text-foreground hover:underline">
                {author?.name}
              </span>
            </div>
          )}

          {editing ? (
            <div className="space-y-2">
              <BaseTextarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={2}
                className="w-full resize-none rounded-xl border-0 bg-silk p-2.5 text-[13px] leading-snug text-foreground outline-none focus:ring-0 focus-visible:ring-2 focus-visible:ring-primary/50"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="h-8 rounded-full bg-zinc-200 px-3 text-xs font-semibold text-foreground transition-colors hover:bg-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-60 dark:bg-zinc-700 dark:hover:bg-zinc-600"
                >
                  {saving ? "Saving…" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(false);
                    setDraft(initialText);
                  }}
                  className="h-8 rounded-full px-3 text-xs font-medium text-muted-foreground hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:hover:bg-zinc-800"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-1 text-[15px] leading-relaxed text-foreground whitespace-pre-wrap break-words">
              {reply?.comment ?? reply?.replyText}
            </p>
          )}
        </div>

        {!editing && (
        <div className="mt-3 flex min-h-7 flex-wrap items-center gap-3 pl-3 text-xs text-muted-foreground">
            {isPending ? (
              <span className="font-semibold text-primary">Posting…</span>
            ) : (
              <>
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
                {(canEdit || canDelete) && (
                  <span className="text-muted-foreground/50" aria-hidden>·</span>
                )}
                <span className="text-muted-foreground/80">
                  {fmtDate(reply?.createdAt)}
                </span>
              </>
            )}
          </div>
        )}
      </div>

      <MultipageModal
        open={confirmOpen}
        onOpenChange={(next) => !next && setConfirmOpen(false)}
        initialPageId="confirm-reply-delete"
      >
        <MultipageModal.Page id="confirm-reply-delete" maxWidth="max-w-[460px]">
          <ConfirmDestructiveSection
            subject="this reply"
            itemName={initialText.slice(0, 60) || "reply"}
            isLoading={deleting}
            onConfirm={handleDelete}
            onCancel={() => setConfirmOpen(false)}
          />
        </MultipageModal.Page>
      </MultipageModal>
    </div>
  );
}
