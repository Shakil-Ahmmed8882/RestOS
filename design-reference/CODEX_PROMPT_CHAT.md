# CODEX GOALS: RestOS chat (Fixy). Work ONE goal at a time, stop after each and wait for "next".

Frontend only. **No API, no RTK Query endpoint, no fetch, no localStorage/sessionStorage.** Conversations live in React state seeded with dummy text; a page refresh resets everything to the seed. Everything is clickable and routes, but nothing is persisted.

Read `CLAUDE.md` first and obey it: **primary (pink) is the ONLY accent**, no hard borders (use `ring-1 ring-white/[0.04]` or silk tints), no red/blue/amber, optional-chain all data access, icons via `@iconify/react` (solar set), no bare `<img>` (use `BaseImage` where an image is needed). `design-reference/DARK-THEME.md` is the source of truth for the dark look (page `#0f0f0f`, silk `rgba(255,255,255,.04)`, hover `.07`, text `#f5f5f5`/`#a0a0a0`, primary `hsl(336 100% 68%)`, white text on pink).

## Read first (pixel targets, 1440x900)
- `design-reference/reference/chat-final-icon-1.png`: Fixy "happy" on SOLID pink.
- `design-reference/reference/chat-final-popup-1.png`: floating launcher + borderless glass popup + pinned context chip above the input. NOTE: the backdrop in the references is a mock dashboard; use the real dashboard, only the chat parts are the target.
- `design-reference/reference/chat-final-page-1.png`: chat page: inbox (340px) + thread with soft pink glow + context drawer (290px).
- `design-reference/sections/01-chat-final-icon.md`, `02-chat-final-popup.md`, `03-chat-final-page.md` (exact markup/CSS of the mocks; translate to Tailwind + tokens), `brand.md`.
- Mascot SVG: `design-reference/assets/fixy/fixy-happy-on-color.svg` (white body, dark eyes). Glyph locked; disc is a prop.

## Stack and where things live (src)
Next.js 15 App Router, Tailwind, Redux Toolkit (not used by chat), framer-motion, `@iconify/react`. User dashboard: `app/user/dashboard/*`, module `modules/dashboard/user/` (`UserDashboardHomeLayout.tsx`, `UserSidebarNav.ts`), layout `app/user/dashboard/layout.tsx`, shared `modules/dashboard/shared/` and `components/layouts/DashboardSidebar`. Follow the module layout from `CLAUDE.md`: `XxxHomeLayout.tsx` (composition) -> `sections/` -> `components/` -> `hooks/` -> `loading/` -> `types.ts`. Put chat in `src/modules/dashboard/user/chat/`.

## Dummy data (seed, `chat/seed.ts`)
Conversations (title, preview, time, tag): Order list ("Open Order list for statuses.", 10:42, tag Orders) / Saved foods ("Tap the heart on a food card.", MON) / Purchases ("Your payments appear here.", SUN) / Recipes ("Add a recipe from the dashboard.", AUG 4).
Messages of "Order list": bot "Hi! Ask me about foods, orders or recipes." / me "Where can I see my order?" / bot "Open Order list in your dashboard to see every order and its status." / me "Can I save a food for later?" / bot "Yes. Tap the heart on a food card and find it under Saved."
Context drawer for "Order list": title Order list, rows Section Dashboard, Related Purchases, Saved Foods; actions "Open Order list" (primary, routes `/user/dashboard/orderlist`) and "Saved foods" (routes `/user/dashboard/saved`).
Canned replies by keyword (order/status -> orders answer; save/heart -> saved answer; pay/purchase -> purchases answer; recipe -> recipes answer; else "I can help with foods, orders and recipes. Try a suggestion below."). Reply after ~700ms with a typing indicator. No network.

## GOALS

**G1. Fixy icon.** Copy the SVG to `src/assets/fixy/` (or `public/fixy/`) and build `FixyIcon` (disc + glyph ~72%, optional unread badge in primary, optional close "X"). Default disc = `bg-primary`; swappable via prop/className. Acceptance: matches the icon reference at 190/96/64/40/28.

**G2. Chat state (no API).** `chat/ChatProvider.tsx` + `useChat()`: conversations, activeId, `send`, `openConversation`, `unreadCount`, `popupOpen`. Seeded; resets on refresh. Mount in the user dashboard layout so popup and page share state.

**G3. Floating launcher + popup.** `chat/sections/ChatPopup.tsx`, bottom-right 28px, mounted from the user dashboard layout. Glass panel 380x560 (dark: `bg-[#1a1a1a]/75 backdrop-blur-2xl`, 18px radius, soft pink-tinted shadow like `.dash-card`, no hard border), header (Fixy + "RestOS help" + close), messages, pinned context chip above the floating input, send in primary. Launcher becomes the close X when open. Hidden on the chat page and on `/admin`. Esc closes. Must work in light mode too (token swaps only; same layout).

**G4. Sidebar item + route.** Add "Chat" with unread badge to `UserSidebarNav.ts` (Activity group, icon `solar:chat-round-dots-linear`); create `app/user/dashboard/chat/page.tsx` + `loading.tsx`.

**G5. Chat page.** `chat/ChatHomeLayout.tsx`: inbox (local search, active row silk-hover pill, unread dot), thread (header with soft pink glow `radial-gradient(60% 220% at 0 0, hsl(var(--primary)/.30), transparent 70%)`, soft pink glow in the bottom corner, me-bubbles `bg-primary text-primary-foreground`, bot-bubbles silk), composer, context drawer. Click a conversation switches the thread. Acceptance: matches `chat-final-page-1.png`.

**G6. Routing behaviour.** Drawer actions and suggestion chips `router.push` (prefetch on hover); popup "Open full chat" goes to `/user/dashboard/chat` and closes; "+" adds a local "New chat".

**G7. States and responsive.** Empty/no-result states, typing indicator, disabled send when empty, mobile layout (inbox as sheet, popup as bottom sheet below `sm`), aria labels.

**G8. Verify and report.** Typecheck + lint. Say exactly what was NOT verified in a browser. List files touched and any deviation.

## Rules
- Pink only; no new hues; no hard borders; optional chaining everywhere; no data fetching or persistence; no new dependencies unless unavoidable.
- Remove dead code and unused imports on every touched file.
