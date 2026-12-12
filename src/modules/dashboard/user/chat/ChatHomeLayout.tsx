"use client";

import { useState } from "react";
import { ChatContextDrawer } from "./sections/ChatContextDrawer";
import { ChatInbox } from "./sections/ChatInbox";
import { ChatThread } from "./sections/ChatThread";
import { useChat } from "./ChatProvider";

export function ChatHomeLayout() {
  const {
    conversations,
    activeId,
    activeConversation,
    typingConversationId,
    openConversation,
    addConversation,
    send,
  } = useChat();
  const [mobileInboxOpen, setMobileInboxOpen] = useState(false);
  const [mobileContextOpen, setMobileContextOpen] = useState(false);

  function selectConversation(conversationId: string) {
    openConversation(conversationId);
    setMobileInboxOpen(false);
  }

  function startNewChat() {
    addConversation();
    setMobileInboxOpen(false);
  }

  return (
    <div className="relative h-[calc(100dvh-7rem)] min-h-[34rem] w-full overflow-hidden rounded-2xl bg-background ring-1 ring-zinc-200/60 dark:ring-white/[0.04]">
      {mobileInboxOpen ? (
        <button
          type="button"
          aria-label="Close conversations"
          onClick={() => setMobileInboxOpen(false)}
          className="fixed inset-0 z-40 bg-black/35 md:hidden"
        />
      ) : null}
      {mobileContextOpen ? (
        <button
          type="button"
          aria-label="Close conversation context"
          onClick={() => setMobileContextOpen(false)}
          className="fixed inset-0 z-40 bg-black/35 lg:hidden"
        />
      ) : null}

      <div className="flex h-full min-h-0 w-full">
        <ChatInbox
          conversations={conversations}
          activeId={activeId}
          mobileOpen={mobileInboxOpen}
          onSelect={selectConversation}
          onNewChat={startNewChat}
          onCloseMobile={() => setMobileInboxOpen(false)}
        />
        <ChatThread
          conversation={activeConversation}
          activeId={activeId}
          typingConversationId={typingConversationId}
          onSend={(content) => send(content, activeId)}
          onOpenInbox={() => {
            setMobileContextOpen(false);
            setMobileInboxOpen(true);
          }}
          onOpenContext={() => {
            setMobileInboxOpen(false);
            setMobileContextOpen(true);
          }}
          onNavigate={() => {
            setMobileInboxOpen(false);
            setMobileContextOpen(false);
          }}
        />
        <ChatContextDrawer
          conversationId={activeConversation?.id ?? activeId}
          title={activeConversation?.title ?? "New chat"}
          mobileOpen={mobileContextOpen}
          onCloseMobile={() => setMobileContextOpen(false)}
        />
      </div>
    </div>
  );
}
