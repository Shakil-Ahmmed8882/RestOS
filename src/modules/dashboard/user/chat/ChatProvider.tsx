"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CHAT_SEED } from "./seed";
import type { ChatConversation, ChatMessage } from "./types";

interface ChatContextValue {
  conversations: ChatConversation[];
  activeId: string;
  activeConversation: ChatConversation | null;
  typingConversationId: string | null;
  unreadCount: number;
  popupOpen: boolean;
  send: (content: string, conversationId?: string) => void;
  openConversation: (conversationId: string) => void;
  addConversation: () => void;
  setPopupOpen: (open: boolean) => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

function cloneSeed(): ChatConversation[] {
  return CHAT_SEED.map((conversation) => ({
    ...conversation,
    messages: conversation?.messages?.map((message) => ({ ...message })) ?? [],
  }));
}

function getTimeLabel(): string {
  return new Date().toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getReply(content: string): string {
  const question = content.toLowerCase();
  if (question.includes("order") || question.includes("status")) {
    return "Open Order list in your dashboard to see every order and its status.";
  }
  if (question.includes("save") || question.includes("heart")) {
    return "Tap the heart on a food card and find it under Saved.";
  }
  if (question.includes("pay") || question.includes("purchase")) {
    return "Your completed payments appear in Purchases in your dashboard.";
  }
  if (question.includes("recipe")) {
    return "Explore recipes from the Recipes section of RestOS.";
  }
  return "I can help with foods, orders and recipes. Try a suggestion below.";
}

function makeMessage(role: ChatMessage["role"], content: string): ChatMessage {
  return {
    id: `message-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    role,
    content,
    time: getTimeLabel(),
  };
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<ChatConversation[]>(cloneSeed);
  const [activeId, setActiveId] = useState("orders");
  const [typingConversationId, setTypingConversationId] = useState<string | null>(null);
  const [popupOpen, setPopupOpenState] = useState(false);
  const activeIdRef = useRef(activeId);
  const popupOpenRef = useRef(popupOpen);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    popupOpenRef.current = popupOpen;
  }, [popupOpen]);

  useEffect(
    () => () => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
    },
    [],
  );

  const setPopupOpen = useCallback((open: boolean) => {
    popupOpenRef.current = open;
    setPopupOpenState(open);
  }, []);

  const openConversation = useCallback((conversationId: string) => {
    activeIdRef.current = conversationId;
    setActiveId(conversationId);
    setConversations((current) =>
      current.map((conversation) =>
        conversation?.id === conversationId ? { ...conversation, unreadCount: 0 } : conversation,
      ),
    );
  }, []);

  const addConversation = useCallback(() => {
    const id = `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const conversation: ChatConversation = {
      id,
      title: "New chat",
      preview: "Start a conversation with Fixy.",
      time: "NOW",
      unreadCount: 0,
      messages: [],
    };
    activeIdRef.current = id;
    setActiveId(id);
    setConversations((current) => [conversation, ...current]);
  }, []);

  const send = useCallback(
    (content: string, conversationId?: string) => {
      const trimmedContent = content.trim();
      const targetId = conversationId ?? activeIdRef.current;
      if (!trimmedContent || !targetId || typingConversationId) return;

      const userMessage = makeMessage("user", trimmedContent);
      setConversations((current) =>
        current.map((conversation) =>
          conversation?.id === targetId
            ? {
                ...conversation,
                preview: trimmedContent,
                time: userMessage.time,
                unreadCount: 0,
                messages: [...(conversation?.messages ?? []), userMessage],
              }
            : conversation,
        ),
      );
      setTypingConversationId(targetId);

      const reply = getReply(trimmedContent);
      const timer = setTimeout(() => {
        const assistantMessage = makeMessage("assistant", reply);
        setConversations((current) =>
          current.map((conversation) => {
            if (conversation?.id !== targetId) return conversation;
            const isVisible = activeIdRef.current === targetId || popupOpenRef.current;
            return {
              ...conversation,
              preview: reply,
              time: assistantMessage.time,
              unreadCount: isVisible ? conversation?.unreadCount ?? 0 : (conversation?.unreadCount ?? 0) + 1,
              messages: [...(conversation?.messages ?? []), assistantMessage],
            };
          }),
        );
        setTypingConversationId((current) => (current === targetId ? null : current));
        timersRef.current = timersRef.current.filter((entry) => entry !== timer);
      }, 700);
      timersRef.current.push(timer);
    },
    [typingConversationId],
  );

  const activeConversation = conversations.find((conversation) => conversation?.id === activeId) ?? null;
  const unreadCount = conversations.reduce((total, conversation) => total + (conversation?.unreadCount ?? 0), 0);

  const value = useMemo<ChatContextValue>(
    () => ({
      conversations,
      activeId,
      activeConversation,
      typingConversationId,
      unreadCount,
      popupOpen,
      send,
      openConversation,
      addConversation,
      setPopupOpen,
    }),
    [
      conversations,
      activeId,
      activeConversation,
      typingConversationId,
      unreadCount,
      popupOpen,
      send,
      openConversation,
      addConversation,
      setPopupOpen,
    ],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat(): ChatContextValue {
  const context = useContext(ChatContext);
  if (!context) throw new Error("useChat must be used within ChatProvider");
  return context;
}

export function useOptionalChat(): ChatContextValue | null {
  return useContext(ChatContext);
}
