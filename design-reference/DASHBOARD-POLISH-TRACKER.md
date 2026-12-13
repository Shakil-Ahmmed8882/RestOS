# Dashboard polish tracker

## Guardrails

- Preserve each page's current layout, route, data flow, and interactions.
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
| `/user/dashboard/chat` | `user-dashboard/chat` | Implemented; visual review pending | Playwriter reconnect required |

### Current page design plan: `/user/dashboard`

- **Palette:** white cards `#fff` on the existing soft-gray dashboard canvas `#f4f4f5`; dark canvas `#101012` with cards `#17171a`; pink `hsl(336 100% 63%)` for the existing RestOS action and data accents.
- **Type:** preserve the app's Geist family. Keep KPI values at the current display scale, bring labels and helper text to readable 12–14px, and use 16px panel headings.
- **Layout:** preserve the current composition and order exactly: overview header and range control, four metrics, activity and rankings row, two chart row, then full-width engagement chart. Left-align headings and metric labels, align the range control to the header's right edge, and keep only empty-state messages centered.
- **Principles:** pink marks meaningful data and selected controls; neutral surfaces carry secondary UI; avoid hard card edges, decorative chart chrome, and fabricated data.
- **Review against the brief:** do not adopt reference variants that rearrange these panels. The requested result explicitly keeps the existing layout, so only typography, spacing, surface and control styling are refined.

## Admin dashboard — start after user routes

| Route | Reference | Status | Verification |
| --- | --- | --- | --- |
| `/admin/dashboard` | `admin-dashboard/overview`, `admin-overview-*` | Pending | Pending |
| `/admin/dashboard/activity-log` | `admin-dashboard/activity-log`, `admin-activity-log` | Pending | Pending |
| `/admin/dashboard/add-food` | `admin-dashboard/add-food`, `admin-add-food-form` | Pending | Pending |
| `/admin/dashboard/add-recipe` | `admin-dashboard/add-recipe`, `admin-add-recipe-form` | Pending | Pending |
| `/admin/dashboard/all-blog-posts` | `admin-dashboard/all-blog-posts`, `admin-blog-posts-table` | Pending | Pending |
| `/admin/dashboard/all-blogs` | `admin-dashboard/all-blogs`, `admin-blogs-moderation` | Pending | Pending |
| `/admin/dashboard/all-foods` | `admin-dashboard/all-foods`, `admin-all-foods-*` | Pending | Pending |
| `/admin/dashboard/all-foods/edit/food` | `admin-dashboard/edit-food`, `admin-edit-food-form` | Pending | Pending |
| `/admin/dashboard/all-orders` | `admin-dashboard/all-orders`, `admin-orders-*` | Pending | Pending |
| `/admin/dashboard/all-recipes` | `admin-dashboard/all-recipes`, `admin-all-recipes-table` | Pending | Pending |
| `/admin/dashboard/all-users` | `admin-dashboard/all-users`, `admin-users-*` | Pending | Pending |
| `/admin/dashboard/all-users/[userId]` | `admin-dashboard/user-detail`, `admin-user-detail` | Pending | Pending |
| `/admin/dashboard/blog-analytics` | `admin-dashboard/blog-analytics`, `admin-blog-analytics-*` | Pending | Pending |
| `/admin/dashboard/blog-categories` | `admin-dashboard/blog-categories`, `admin-blog-categories-empty` | Pending | Pending |
| `/admin/dashboard/categories` | `admin-dashboard/food-categories` | Pending | Pending |
| `/admin/dashboard/discounts` | `admin-dashboard/discounts`, `admin-discounts-empty` | Pending | Pending |
| `/admin/dashboard/foods` | `admin-dashboard/foods`, `admin-foods-*` | Pending | Pending |
| `/admin/dashboard/foods/[foodId]` | `admin-dashboard/food-detail`, `admin-food-detail` | Pending | Pending |
| `/admin/dashboard/foods/[foodId]/edit` | `admin-dashboard/edit-food`, `admin-edit-food-form` | Pending | Pending |
| `/admin/dashboard/order-history` | `admin-dashboard/order-history` | Pending | Pending |
| `/admin/dashboard/pending-orders` | `admin-dashboard/pending-orders` | Pending | Pending |
| `/admin/dashboard/purchaed-orders` | `admin-dashboard/purchaed-orders` | Pending | Pending |
| `/admin/dashboard/recipe-categories` | `admin-dashboard/recipe-categories`, `admin-recipe-categories` | Pending | Pending |

## Review notes

- Current dashboard shell is shared by user routes; keep its layout intact unless a route-specific visual fix proves impossible inside the page surface.
- Use the existing Geist type, pink primary token, neutral secondary controls, low-opacity separators, and clear card surfaces.
- Do not mark a route complete until its rendered page has been checked in both themes and at mobile and desktop widths.
