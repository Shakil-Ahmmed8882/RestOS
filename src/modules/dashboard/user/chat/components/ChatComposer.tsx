"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@iconify/react";
import { BaseInput } from "@/components/rest-os-ui/forms/BaseInput";
import { cn } from "@/lib/utils";

interface ChatComposerProps {
  onSend: (content: string) => void;
  isTyping?: boolean;
  placeholder?: string;
  compact?: boolean;
}

export function ChatComposer({
  onSend,
  isTyping = false,
  placeholder = "Ask about an order…",
  compact = false,
}: ChatComposerProps) {
  const [content, setContent] = useState("");
  const trimmedContent = content.trim();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trimmedContent || isTyping) return;
    onSend(trimmedContent);
    setContent("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex items-center gap-3", compact ? "px-3 pb-4 pt-3 sm:px-4 sm:pb-5" : "px-4 pb-5 pt-4 sm:px-6")}
    >
      <BaseInput
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder={isTyping ? "Fixy is replying…" : placeholder}
        aria-label="Write a message to Fixy"
        autoComplete="off"
        disabled={isTyping}
        className="h-12 min-w-0 rounded-full bg-zinc-100/80 px-4 text-sm dark:bg-white/[0.055]"
      />
      <button
        type="submit"
        aria-label="Send message"
        disabled={!trimmedContent || isTyping}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-45"
      >
        <Icon icon="solar:plain-2-linear" className="h-4 w-4" />
      </button>
    </form>
  );
}
