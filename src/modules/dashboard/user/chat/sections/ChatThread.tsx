"use client";

import { Icon } from "@iconify/react";
import { ChatComposer } from "../components/ChatComposer";
import { ChatMessages } from "../components/ChatMessages";
import { FixyIcon } from "../components/FixyIcon";
import type { ChatConversation } from "../types";

interface ChatThreadProps {
  conversation: ChatConversation | null;
  activeId: string;
  typingConversationId: string | null;
  onSend: (content: string) => void;
  onOpenInbox: () => void;
  onOpenContext: () => void;
  onNavigate: () => void;
}

export function ChatThread({
  conversation,
  activeId,
  typingConversationId,
  onSend,
  onOpenInbox,
  onOpenContext,
  onNavigate,
}: ChatThreadProps) {
  const title = conversation?.title ?? "New chat";

  return (
    <section
      aria-label={`${title} conversation`}
      className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden"
      style={{
        background:
          "radial-gradient(45% 35% at 95% 100%, hsl(var(--primary) / 0.15), transparent 70%), radial-gradient(40% 30% at 5% 95%, hsl(var(--primary) / 0.09), transparent 70%)",
      }}
    >
      <header
        className="relative flex shrink-0 items-center gap-3 bg-white/65 px-4 py-3.5 ring-1 ring-inset ring-zinc-200/50 dark:bg-[#1a1a1a]/55 dark:ring-white/[0.04] sm:px-6"
        style={{
          backgroundImage: "radial-gradient(60% 220% at 0 0, hsl(var(--primary) / 0.3), transparent 70%)",
        }}
      >
        <button
          type="button"
          onClick={onOpenInbox}
          aria-label="Open conversations"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-silk-with-hover text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 md:hidden"
        >
          <Icon icon="solar:chat-round-dots-linear" className="h-4 w-4" />
        </button>
        <FixyIcon size={42} withShadow={false} />
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-semibold leading-tight">Fixy</h2>
          <p className="mt-1 truncate text-xs text-muted-foreground">RestOS help · {title}</p>
        </div>
        <span className="hidden rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-primary sm:inline-flex">Help</span>
        <button
          type="button"
          onClick={onOpenContext}
          aria-label="Open conversation context"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-silk-with-hover text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 lg:hidden"
        >
          <Icon icon="solar:menu-dots-linear" className="h-4 w-4" />
        </button>
      </header>

      <ChatMessages
        messages={conversation?.messages ?? []}
        isTyping={typingConversationId === activeId}
        onNavigate={onNavigate}
      />

      <footer className="shrink-0 bg-background/15 pt-2 ring-1 ring-inset ring-zinc-200/40 dark:ring-white/[0.04]">
        <ChatComposer
          onSend={onSend}
          isTyping={typingConversationId === activeId}
          placeholder={conversation?.messages?.length ? "Ask about an order…" : "Start a conversation with Fixy…"}
        />
      </footer>
    </section>
  );
}
