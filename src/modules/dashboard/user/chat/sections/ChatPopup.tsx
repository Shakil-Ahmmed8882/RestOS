"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Icon } from "@iconify/react";
import { CHAT_ROUTE } from "../seed";
import { useChat } from "../ChatProvider";
import { FixyIcon } from "../components/FixyIcon";
import { ChatComposer } from "../components/ChatComposer";
import { ChatMessages } from "../components/ChatMessages";

export function ChatPopup() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    activeId,
    activeConversation,
    popupOpen,
    setPopupOpen,
    send,
    typingConversationId,
    unreadCount,
  } = useChat();
  const isHidden =
    pathname === CHAT_ROUTE ||
    pathname === "/user/dashboard" ||
    pathname?.startsWith("/admin") === true;

  useEffect(() => {
    if (!popupOpen || isHidden) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setPopupOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isHidden, popupOpen, setPopupOpen]);

  useEffect(() => {
    if (isHidden && popupOpen) setPopupOpen(false);
  }, [isHidden, popupOpen, setPopupOpen]);

  if (isHidden) return null;

  function openFullChat() {
    setPopupOpen(false);
    router.push(CHAT_ROUTE);
  }

  return (
    <>
      {popupOpen ? (
        <section
          role="dialog"
          aria-label="RestOS help chat"
          className="fixed inset-x-0 bottom-0 z-40 flex h-[min(88dvh,560px)] flex-col overflow-hidden rounded-t-3xl bg-white/90 text-foreground shadow-[0_12px_50px_hsl(var(--primary)/0.14),0_2px_16px_rgba(0,0,0,0.18)] ring-1 ring-zinc-200/60 backdrop-blur-2xl dark:bg-[#1a1a1a]/75 dark:ring-white/[0.04] sm:bottom-24 sm:left-auto sm:right-7 sm:h-[min(560px,calc(100dvh-120px))] sm:w-[380px] sm:rounded-[18px]"
        >
          <header className="flex items-center gap-3 px-4 py-3.5">
            <FixyIcon size={42} withShadow={false} />
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold">Fixy</h2>
              <p className="truncate text-xs text-muted-foreground">RestOS help · {activeConversation?.title ?? "Order list"}</p>
            </div>
            <button
              type="button"
              onMouseEnter={() => router.prefetch(CHAT_ROUTE)}
              onFocus={() => router.prefetch(CHAT_ROUTE)}
              onClick={openFullChat}
              aria-label="Open full chat"
              title="Open full chat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-silk-with-hover text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <Icon icon="solar:arrow-up-right-linear" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPopupOpen(false)}
              aria-label="Close chat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-silk-with-hover text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <Icon icon="solar:close-circle-linear" className="h-4 w-4" />
            </button>
          </header>

          <ChatMessages
            messages={activeConversation?.messages ?? []}
            isTyping={typingConversationId === activeId}
            compact
            onNavigate={() => setPopupOpen(false)}
          />

          <footer className="mt-auto space-y-2.5 px-3 pt-2 pb-[72px] sm:px-4 sm:pb-0">
            <div className="flex h-9 items-center gap-2 rounded-full bg-silk px-3.5 text-xs text-foreground ring-1 ring-inset ring-zinc-200/40 dark:ring-white/[0.04]">
              <span className="font-mono text-[9px] tracking-[0.12em] text-muted-foreground">CONTEXT</span>
              <span className="min-w-0 flex-1 truncate font-medium">{activeConversation?.title ?? "Order list"}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">Help</span>
            </div>
            <ChatComposer
              onSend={(content) => send(content, activeId)}
              isTyping={typingConversationId === activeId}
              compact
            />
          </footer>
        </section>
      ) : null}

      <button
        type="button"
        onClick={() => setPopupOpen(!popupOpen)}
        aria-label={popupOpen ? "Close Fixy chat" : "Open Fixy chat"}
        aria-expanded={popupOpen}
        className="fixed bottom-7 right-7 z-50 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <FixyIcon size={56} unreadCount={popupOpen ? 0 : unreadCount} isClose={popupOpen} />
      </button>
    </>
  );
}
