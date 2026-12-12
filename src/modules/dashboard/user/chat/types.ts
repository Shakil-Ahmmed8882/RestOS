export type ChatMessageRole = "assistant" | "user";

export interface ChatMessage {
  id: string;
  role: ChatMessageRole;
  content: string;
  time: string;
}

export interface ChatConversation {
  id: string;
  title: string;
  preview: string;
  time: string;
  tag?: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface ChatDestination {
  label: string;
  href: string;
}

export interface ChatContextDetails {
  section: string;
  related: string;
  saved: string;
  primary: ChatDestination;
  secondary: ChatDestination;
}
