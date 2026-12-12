"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { BaseInput } from "@/components/rest-os-ui/forms/BaseInput";
import { cn } from "@/lib/utils";
import { FixyIcon } from "../components/FixyIcon";
import type { ChatConversation } from "../types";

interface ChatInboxProps {
  conversations: ChatConversation[];
  activeId: string;
  mobileOpen: boolean;
  onSelect: (conversationId: string) => void;
  onNewChat: () => void;
  onCloseMobile: () => void;
}

export function ChatInbox({
  conversations,
  activeId,
  mobileOpen,
  onSelect,
  onNewChat,
  onCloseMobile,
}: ChatInboxProps) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const filteredConversations = conversations.filter((conversation) => {
    const title = (conversation?.title ?? "").toLowerCase();
    const preview = (conversation?.preview ?? "").toLowerCase();
    return !query || title.includes(query) || preview.includes(query);
  });

  function startNewChat() {
    setSearch("");
    onNewChat();
  }

  return (
    <aside
      aria-label="Conversations"
      className={cn(
        "z-50 h-full shrink-0 flex-col bg-background/80 backdrop-blur-xl ring-1 ring-inset ring-zinc-200/60 dark:bg-[#151515]/90 dark:ring-white/[0.04] md:relative md:z-auto md:flex md:w-[300px] md:backdrop-blur-0 lg:w-[340px]",
        mobileOpen
          ? "fixed inset-y-3 left-3 flex w-[min(340px,calc(100vw-24px))] rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.28)] md:static md:z-auto md:rounded-none md:shadow-none"
          : "hidden md:flex",
      )}
    >
      <header className="flex shrink-0 items-center gap-2 px-4 pb-3 pt-4">
        <h2 className="flex-1 text-lg font-semibold">Chat</h2>
        <button
          type="button"
          onClick={startNewChat}
          aria-label="Start a new chat"
          title="New chat"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-silk-with-hover text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <Icon icon="solar:add-square-linear" className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close conversations"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-silk-with-hover text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 md:hidden"
        >
          <Icon icon="solar:close-circle-linear" className="h-4 w-4" />
        </button>
      </header>

      <div className="shrink-0 px-3 pb-3">
        <div className="relative">
          <Icon icon="solar:magnifer-linear" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <BaseInput
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search conversations"
            aria-label="Search conversations"
            className="h-[38px] rounded-xl pl-9 pr-3 text-xs"
          />
        </div>
      </div>

      <div className="scrollbar-thin min-h-0 flex-1 space-y-1 overflow-y-auto px-2 pb-3">
        {filteredConversations.length > 0 ? (
          filteredConversations.map((conversation) => {
            if (!conversation?.id) return null;
            const active = conversation?.id === activeId;
            return (
              <button
                key={conversation.id}
                type="button"
                onClick={() => onSelect(conversation.id)}
                aria-pressed={active}
                aria-label={`Open ${conversation?.title ?? "conversation"}`}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                  active ? "bg-silk-with-hover" : "hover:bg-silk-with-hover",
                )}
              >
                <FixyIcon size={40} withShadow={false} />
                <span className="min-w-0 flex-1">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate text-[13px] font-semibold text-foreground">{conversation?.title ?? "New chat"}</span>
                    <span className="ml-auto shrink-0 font-mono text-[9px] tracking-wide text-muted-foreground">
                      {conversation?.time ?? ""}
                    </span>
                  </span>
                  <span className="mt-1 block truncate text-xs text-muted-foreground">{conversation?.preview ?? ""}</span>
                  {conversation?.tag ? (
                    <span className="mt-1.5 inline-flex rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
                      {conversation.tag}
                    </span>
                  ) : null}
                </span>
                {(conversation?.unreadCount ?? 0) > 0 ? (
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-label="Unread messages" />
                ) : null}
              </button>
            );
          })
        ) : (
          <div className="flex flex-col items-center gap-2 px-5 py-10 text-center">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-silk text-muted-foreground">
              <Icon icon="solar:magnifer-linear" className="h-4 w-4" />
            </span>
            <p className="text-sm font-medium">No conversations found</p>
            <p className="text-xs text-muted-foreground">Try another search or start a new chat.</p>
            <button
              type="button"
              onClick={startNewChat}
              className="mt-1 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              New chat
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
