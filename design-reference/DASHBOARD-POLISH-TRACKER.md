# Dashboard polish tracker

## Guardrails

- Preserve the existing layout and interactions for API-backed pages. Remove dashboard routes that have no supporting API, as requested.
- Polish existing typography, spacing, alignment, states, and surfaces; avoid unnecessary borders and decorative clutter.
- Use the RestOS page reference in `design-reference/` plus relevant examples in the read-only housekeeping `ui-diff` library.
- Verify desktop/mobile and light/dark with the user's existing Playwriter browser before marking a page complete.

## User dashboard — work through first

| Route | Reference | Status | Verification |
| --- | --- | --- | --- |
| `/user/dashboard` | `user-dashboard/overview`, `user-overview-stats`, `user-overview-activity`, `user-overview-trends` | Implemented; visual review pending | Playwriter reconnect required |
| `/user/dashboard/saved` | `user-dashboard/user-saved-*` | Implemented; visual review pending | Playwriter reconnect required |
| `/user/dashboard/purchasedList` | `user-dashboard/purchases`, `user-purchases-*` | Implemented; visual review pending | Playwriter reconnect required |
| `/user/dashboard/orderlist` | `user-dashboard/orders`, `user-orders-*` | Implemented; visual review pending | Playwriter reconnect required |
| `/user/dashboard/profile` | `user-dashboard/user-profile-*` | Implemented; visual review pending | Playwriter reconnect required |
| `/user/dashboard/my-blogs` | `user-dashboard/my-blogs`, `user-my-blogs-*` | Implemented; visual review pending | Playwriter reconnect required |
| `/user/dashboard/chat` | No chat API exists | Removed; API unavailable | N/A |

### Current page design plan: `/user/dashboard`

- **Palette:** white cards `#fff` on the existing soft-gray dashboard canvas `#f4f4f5`; dark canvas `#101012` with cards `#17171a`; pink `hsl(336 100% 63%)` for the existing RestOS action and data accents.
- **Type:** preserve the app's Geist family. Keep KPI values at the current display scale, bring labels and helper text to readable 12–14px, and use 16px panel headings.
- **Layout:** preserve the current composition and order exactly: overview header and range control, four metrics, activity and rankings row, two chart row, then full-width engagement chart. Left-align headings and metric labels, align the range control to the header's right edge, and keep only empty-state messages centered.
- **Principles:** pink marks meaningful data and selected controls; neutral surfaces carry secondary UI; avoid hard card edges, decorative chart chrome, and fabricated data.
- **Review against the brief:** do not adopt reference variants that rearrange these panels. The requested result explicitly keeps the existing layout, so only typography, spacing, surface and control styling are refined.

## Admin dashboard — start after user routes

| Route | Reference | Status | Verification |
| --- | --- | --- | --- |
| `/admin/dashboard` | `admin-dashboard/overview`, `admin-overview-*` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/activity-log` | `admin-dashboard/activity-log`, `admin-activity-log` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/add-food` | `admin-dashboard/add-food`, `admin-add-food-form` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/add-recipe` | `admin-dashboard/add-recipe`, `admin-add-recipe-form` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/all-blog-posts` | `admin-dashboard/all-blog-posts`, `admin-blog-posts-table` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/all-blogs` | `admin-dashboard/all-blogs`, `admin-blogs-moderation` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/all-foods` | `admin-dashboard/all-foods`, `admin-all-foods-*` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/all-foods/edit/food` | `admin-dashboard/edit-food`, `admin-edit-food-form` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/all-orders` | `admin-dashboard/all-orders`, `admin-orders-*` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/all-recipes` | `admin-dashboard/all-recipes`, `admin-all-recipes-table` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/all-users` | `admin-dashboard/all-users`, `admin-users-*` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/all-users/[userId]` | `admin-dashboard/user-detail`, `admin-user-detail` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/blog-analytics` | `admin-dashboard/blog-analytics`, `admin-blog-analytics-*` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/categories` | `admin-dashboard/food-categories` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/foods` | `admin-dashboard/foods`, `admin-foods-*` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/foods/[foodId]` | `admin-dashboard/food-detail`, `admin-food-detail` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/foods/[foodId]/edit` | `admin-dashboard/edit-food`, `admin-edit-food-form` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/order-history` | `admin-dashboard/order-history` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/pending-orders` | `admin-dashboard/pending-orders` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/purchaed-orders` | `admin-dashboard/purchaed-orders` | Implemented; visual review pending | Playwriter reconnect required |
| `/admin/dashboard/recipe-categories` | `admin-dashboard/recipe-categories`, `admin-recipe-categories` | Implemented; visual review pending | Playwriter reconnect required |

## Review notes

- Current dashboard shell is shared by user routes; keep its layout intact unless a route-specific visual fix proves impossible inside the page surface.
- Use the existing Geist type, pink primary token, neutral secondary controls, low-opacity separators, and clear card surfaces.
- Do not mark a route complete until its rendered page has been checked in both themes and at mobile and desktop widths.
- `/user/dashboard` mobile screenshot showed the account name clipping at the right edge. The shared topbar was adjusted to hide that name on narrow screens and reduce mobile spacing; visual confirmation is pending because the Playwriter executable is unavailable in this environment.
- `/user/dashboard/saved` keeps the existing stats → tabs → search → saved cards order. The mobile stats now use tighter internal type sizing, and saved card images use a contain fit within a proportional frame so their full content stays visible; visual confirmation is pending.
- `/user/dashboard/purchasedList` retains the stats → activity filters → payment history order. Payment rows now stack cleanly on narrow screens and sit on a soft neutral inset within the white activity surface; empty/filter messages remain on card surfaces. Visual confirmation is pending.
- `/user/dashboard/orderlist` keeps its existing eight-column scrollable table and control order. Row separators are softer, row actions use neutral surfaces, and the scroll region is keyboard-accessible; visual confirmation is pending.
- `/user/dashboard/profile` keeps its identity/tastes/content panels and right rail. Avatar rings and utility chip fills are softer and neutral, preference dividers are lower contrast, and profile tabs expose their selected state; visual confirmation is pending.
- `/user/dashboard/my-blogs` keeps its stats → tabs → search → cards order. Blog covers preserve their full frame, cards sit inside a soft neutral inset within a white parent, empty/error/loading copy has card surfaces, and skeletons now match the actual two-column grid; visual confirmation is pending.
- `/admin/dashboard` keeps the existing analytics panel layout and data. Reduced dark card shadow opacity to keep the card surfaces quieter; visual confirmation is pending.
- `/admin/dashboard/activity-log` keeps the existing event list. The panel and loading card use the borderless dashboard surface, event rows use the shared neutral inset, and dark skeletons were neutralized. Visual confirmation is pending.
- `/admin/dashboard/all-blog-posts` keeps the current table layout. Retry and completion messages now sit on clear surfaces, and table utility actions use the neutral inset surface. Visual confirmation is pending.
- `/admin/dashboard/all-blogs` keeps the moderation list structure. Tabs expose their selected state, search and row actions have accessible names, and retry/completion states use neutral card surfaces. Visual confirmation is pending.
- `/admin/dashboard/all-foods` keeps its metric, search, and food-card layout. Food images fit without cropping, card shadows are softer, and load errors use a neutral retry surface. Visual confirmation is pending.
- Shared neutral surfaces no longer mix in primary pink; utility fills are subtle gray in light mode and charcoal gray in dark mode, including shared skeletons. Visual confirmation is pending.
- Static verification: focused client checks of 15 dashboard/chart files and the backend analytics service report 0 diagnostics. Full app builds and browser verification remain pending because Node and Playwriter are unavailable in this shell.
- `/user/dashboard/chat` was removed from navigation and routing because its conversations are local seed data and the server has no chat API.
- `/admin/dashboard/discounts` and `/admin/dashboard/blog-categories` were removed from navigation and routing because they were placeholders without corresponding management APIs.
- User and admin dashboard charts keep their existing chart types at zero values, using zero series and neutral empty rings instead of icon or generic empty placeholders.
- Blog analytics now reads `/analytics/matrix` and uses API counts for posts, comments, votes, saves, and daily engagement.
