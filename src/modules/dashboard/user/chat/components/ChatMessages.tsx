"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react";
import { CHAT_SUGGESTIONS } from "../seed";
import type { ChatMessage } from "../types";
import { cn } from "@/lib/utils";

interface ChatMessagesProps {
  messages: ChatMessage[];
  isTyping: boolean;
  compact?: boolean;
  onNavigate?: () => void;
}

export function ChatMessages({ messages, isTyping, compact = false, onNavigate }: ChatMessagesProps) {
  const router = useRouter();
  const bottomRef = useRef<HTMLDivElement>(null);
  const lastMessage = messages?.[messages.length - 1];
  const showSuggestions = messages.length === 0 || lastMessage?.content?.includes("Try a suggestion below") === true;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, isTyping]);

  return (
    <div
      role="log"
      aria-label="Chat messages"
      aria-live="polite"
      className={cn(
        "scrollbar-thin flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto",
        compact ? "px-4 py-4" : "px-6 py-5",
      )}
    >
      {messages?.map((message) => {
        if (!message?.id) return null;
        const isUser = message?.role === "user";
        return (
          <div
            key={message.id}
            className={cn(
              "flex max-w-[88%] flex-col gap-1 sm:max-w-[78%]",
              isUser ? "ml-auto items-end" : "mr-auto items-start",
            )}
          >
            <p
              className={cn(
                "rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                isUser ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md bg-card text-foreground shadow-sm shadow-zinc-900/[0.03] dark:shadow-black/10",
              )}
            >
              {message?.content ?? ""}
            </p>
            <time className="px-1 text-xs text-muted-foreground" dateTime={message?.time ?? ""}>
              {message?.time ?? ""}
            </time>
          </div>
        );
      })}

      {isTyping ? (
        <div className="mr-auto flex max-w-[88%] items-center gap-2 rounded-2xl rounded-bl-md bg-silk px-4 py-3" aria-label="Fixy is typing">
          <span className="sr-only">Fixy is typing</span>
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground" />
          ))}
        </div>
      ) : null}

      {showSuggestions && !isTyping ? (
        <div className="flex flex-wrap gap-2 pt-1" aria-label="Suggested destinations">
          {CHAT_SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion.href}
              type="button"
              onMouseEnter={() => router.prefetch(suggestion.href)}
              onFocus={() => router.prefetch(suggestion.href)}
              onClick={() => {
                router.push(suggestion.href);
                onNavigate?.();
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-silk-with-hover px-3 py-1.5 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              {suggestion.label}
              <Icon icon="solar:arrow-right-up-linear" className="h-3.5 w-3.5 text-primary" />
            </button>
          ))}
        </div>
      ) : null}
      <div ref={bottomRef} />
    </div>
  );
}
