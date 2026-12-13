import type { ChatContextDetails, ChatConversation, ChatMessage } from "./types";

const orderMessages: ChatMessage[] = [
  {
    id: "orders-1",
    role: "assistant",
    content: "Hi! Ask me about foods, orders or recipes.",
    time: "10:40",
  },
  {
    id: "orders-2",
    role: "user",
    content: "Where can I see my order?",
    time: "10:41",
  },
  {
    id: "orders-3",
    role: "assistant",
    content: "Open Order list in your dashboard to see every order and its status.",
    time: "10:41",
  },
  {
    id: "orders-4",
    role: "user",
    content: "Can I save a food for later?",
    time: "10:42",
  },
  {
    id: "orders-5",
    role: "assistant",
    content: "Yes. Tap the heart on a food card and find it under Saved.",
    time: "10:42",
  },
];

export const CHAT_SEED: ChatConversation[] = [
  {
    id: "orders",
    title: "Order list",
    preview: "Open Order list for statuses.",
    time: "10:42",
    tag: "Orders",
    unreadCount: 2,
    messages: orderMessages,
  },
  {
    id: "saved",
    title: "Saved foods",
    preview: "Tap the heart on a food card.",
    time: "MON",
    unreadCount: 0,
    messages: [],
  },
  {
    id: "purchases",
    title: "Purchases",
    preview: "Your payments appear here.",
    time: "SUN",
    unreadCount: 0,
    messages: [],
  },
  {
    id: "recipes",
    title: "Recipes",
    preview: "Add a recipe from the dashboard.",
    time: "AUG 4",
    unreadCount: 0,
    messages: [],
  },
];

export const CHAT_CONTEXT_BY_ID: Record<string, ChatContextDetails> = {
  orders: {
    section: "Dashboard",
    related: "Purchases",
    saved: "Foods",
    primary: { label: "Open Order list", href: "/user/dashboard/orderlist" },
    secondary: { label: "Saved foods", href: "/user/dashboard/saved" },
  },
  saved: {
    section: "Dashboard",
    related: "Order list",
    saved: "Foods",
    primary: { label: "Open Saved foods", href: "/user/dashboard/saved" },
    secondary: { label: "Open Order list", href: "/user/dashboard/orderlist" },
  },
  purchases: {
    section: "Dashboard",
    related: "Order list",
    saved: "Foods",
    primary: { label: "Open Purchases", href: "/user/dashboard/purchasedList" },
    secondary: { label: "Open Order list", href: "/user/dashboard/orderlist" },
  },
  recipes: {
    section: "Dashboard",
    related: "Order list",
    saved: "Foods",
    primary: { label: "Explore recipes", href: "/recipe" },
    secondary: { label: "Saved foods", href: "/user/dashboard/saved" },
  },
};

export const CHAT_SUGGESTIONS = [
  { label: "Open Order list", href: "/user/dashboard/orderlist" },
  { label: "Saved foods", href: "/user/dashboard/saved" },
  { label: "Purchases", href: "/user/dashboard/purchasedList" },
  { label: "Explore recipes", href: "/recipe" },
] as const;

// The legacy chat UI still references this target, but the route is no longer mounted.
export const CHAT_ROUTE = "/user/dashboard/chat";

