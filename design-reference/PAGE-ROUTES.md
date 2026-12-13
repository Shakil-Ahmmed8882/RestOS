# RestOS full-page route variations

Each listed route has a labeled contact sheet and three complete page alternatives. The public food home is the requested six-option exception. Dynamic detail pages use real screenshot content where available; other detail routes show the app's current not-found state because no record was supplied.

## Public pages

| Route | Contact sheet | Variations |
|---|---|---|
| `/` and `/food` | [Food discovery](home/home-discovery/contact-sheet.html) | [v1](home/home-discovery/v1.html), [v2](home/home-discovery/v2.html), [v3](home/home-discovery/v3.html), [v4](home/home-discovery/v4.html), [v5](home/home-discovery/v5.html), [v6](home/home-discovery/v6.html) |
| `/food-details/[id]` | [Food detail](public/food-detail/contact-sheet.html) | [v1](public/food-detail/v1.html), [v2](public/food-detail/v2.html), [v3](public/food-detail/v3.html) |
| `/food-details/[id]` not found | [Missing dish](public/food-detail-not-found/contact-sheet.html) | [v1](public/food-detail-not-found/v1.html), [v2](public/food-detail-not-found/v2.html), [v3](public/food-detail-not-found/v3.html) |
| `/blog` | [Blog home](public/blog-home/contact-sheet.html) | [v1](public/blog-home/v1.html), [v2](public/blog-home/v2.html), [v3](public/blog-home/v3.html) |
| `/blog/[id]` not found | [Missing article](public/article-detail-not-found/contact-sheet.html) | [v1](public/article-detail-not-found/v1.html), [v2](public/article-detail-not-found/v2.html), [v3](public/article-detail-not-found/v3.html) |
| `/recipe/new` | [Recipes and share form](public/recipe-home/contact-sheet.html) | [v1](public/recipe-home/v1.html), [v2](public/recipe-home/v2.html), [v3](public/recipe-home/v3.html) |
| `/recipe/[id]` not found | [Missing recipe](public/recipe-detail-not-found/contact-sheet.html) | [v1](public/recipe-detail-not-found/v1.html), [v2](public/recipe-detail-not-found/v2.html), [v3](public/recipe-detail-not-found/v3.html) |
| `/cart` | [Cart](cart/cart-home/contact-sheet.html) | [v1](cart/cart-home/v1.html), [v2](cart/cart-home/v2.html), [v3](cart/cart-home/v3.html) |
| `/checkout` | [Checkout](public/checkout-home/contact-sheet.html) | [v1](public/checkout-home/v1.html), [v2](public/checkout-home/v2.html), [v3](public/checkout-home/v3.html) |
| `/faq` | [FAQ](support/faq-home/contact-sheet.html) | [v1](support/faq-home/v1.html), [v2](support/faq-home/v2.html), [v3](support/faq-home/v3.html) |
| `/payment-success` | [Payment callback success](payments/payment-callback-success/contact-sheet.html) | [v1](payments/payment-callback-success/v1.html), [v2](payments/payment-callback-success/v2.html), [v3](payments/payment-callback-success/v3.html) |
| `/payment-failed` | [Payment callback failed](payments/payment-callback-failed/contact-sheet.html) | [v1](payments/payment-callback-failed/v1.html), [v2](payments/payment-callback-failed/v2.html), [v3](payments/payment-callback-failed/v3.html) |
| `/payment-cancelled` | [Payment callback cancelled](payments/payment-callback-cancelled/contact-sheet.html) | [v1](payments/payment-callback-cancelled/v1.html), [v2](payments/payment-callback-cancelled/v2.html), [v3](payments/payment-callback-cancelled/v3.html) |
| `/payments/success` | [Payment record](payments/payment-success-detail/contact-sheet.html) | [v1](payments/payment-success-detail/v1.html), [v2](payments/payment-success-detail/v2.html), [v3](payments/payment-success-detail/v3.html) |
| `/payments/error?variant=failed` | [Failed payment](payments/payment-result-error-failed/contact-sheet.html) | [v1](payments/payment-result-error-failed/v1.html), [v2](payments/payment-result-error-failed/v2.html), [v3](payments/payment-result-error-failed/v3.html) |
| `/payments/error?variant=cancelled` | [Cancelled payment](payments/payment-result-error-cancelled/contact-sheet.html) | [v1](payments/payment-result-error-cancelled/v1.html), [v2](payments/payment-result-error-cancelled/v2.html), [v3](payments/payment-result-error-cancelled/v3.html) |
| `/payments/error?variant=verification` | [Payment verification](payments/payment-result-error-verification/contact-sheet.html) | [v1](payments/payment-result-error-verification/v1.html), [v2](payments/payment-result-error-verification/v2.html), [v3](payments/payment-result-error-verification/v3.html) |

## Authentication

| Screen | Contact sheet | Variations |
|---|---|---|
| Sign in modal | [Sign in](auth/auth-sign-in-modal/contact-sheet.html) | [v1](auth/auth-sign-in-modal/v1.html), [v2](auth/auth-sign-in-modal/v2.html), [v3](auth/auth-sign-in-modal/v3.html) |
| Sign up modal | [Sign up](auth/auth-sign-up-modal/contact-sheet.html) | [v1](auth/auth-sign-up-modal/v1.html), [v2](auth/auth-sign-up-modal/v2.html), [v3](auth/auth-sign-up-modal/v3.html) |
| Forgot password modal | [Password recovery](auth/auth-forgot-modal/contact-sheet.html) | [v1](auth/auth-forgot-modal/v1.html), [v2](auth/auth-forgot-modal/v2.html), [v3](auth/auth-forgot-modal/v3.html) |
| Reset email confirmation | [Reset confirmation](auth/auth-reset-success-modal/contact-sheet.html) | [v1](auth/auth-reset-success-modal/v1.html), [v2](auth/auth-reset-success-modal/v2.html), [v3](auth/auth-reset-success-modal/v3.html) |
| `/reset-password` | [Reset password](auth/reset-password/contact-sheet.html) | [v1](auth/reset-password/v1.html), [v2](auth/reset-password/v2.html), [v3](auth/reset-password/v3.html) |
| Password updated | [Reset success](auth/reset-password-success/contact-sheet.html) | [v1](auth/reset-password-success/v1.html), [v2](auth/reset-password-success/v2.html), [v3](auth/reset-password-success/v3.html) |

## User dashboard

| Route | Contact sheet | Variations |
|---|---|---|
| `/user/dashboard` | [Overview](user-dashboard/overview/contact-sheet.html) | [v1](user-dashboard/overview/v1.html), [v2](user-dashboard/overview/v2.html), [v3](user-dashboard/overview/v3.html) |
| `/user/dashboard/my-blogs` | [My blogs](user-dashboard/my-blogs/contact-sheet.html) | [v1](user-dashboard/my-blogs/v1.html), [v2](user-dashboard/my-blogs/v2.html), [v3](user-dashboard/my-blogs/v3.html) |
| `/user/dashboard/orderlist` | [Orders](user-dashboard/orders/contact-sheet.html) | [v1](user-dashboard/orders/v1.html), [v2](user-dashboard/orders/v2.html), [v3](user-dashboard/orders/v3.html) |
| `/user/dashboard/purchasedList` | [Purchases](user-dashboard/purchases/contact-sheet.html) | [v1](user-dashboard/purchases/v1.html), [v2](user-dashboard/purchases/v2.html), [v3](user-dashboard/purchases/v3.html) |
| `/user/dashboard/saved` | [Saved items](user-dashboard/saved/contact-sheet.html) | [v1](user-dashboard/saved/v1.html), [v2](user-dashboard/saved/v2.html), [v3](user-dashboard/saved/v3.html) |
| `/user/dashboard/profile` | [Profile](user-dashboard/profile/contact-sheet.html) | [v1](user-dashboard/profile/v1.html), [v2](user-dashboard/profile/v2.html), [v3](user-dashboard/profile/v3.html) |
| `/user/dashboard/chat` | [Chat](user-dashboard/chat/contact-sheet.html) | [v1](user-dashboard/chat/v1.html), [v2](user-dashboard/chat/v2.html), [v3](user-dashboard/chat/v3.html) |

## Admin dashboard

| Route | Contact sheet | Variations |
|---|---|---|
| `/admin/dashboard` | [Overview](admin-dashboard/overview/contact-sheet.html) | [v1](admin-dashboard/overview/v1.html), [v2](admin-dashboard/overview/v2.html), [v3](admin-dashboard/overview/v3.html) |
| `/admin/dashboard/activity-log` | [Activity log](admin-dashboard/activity-log/contact-sheet.html) | [v1](admin-dashboard/activity-log/v1.html), [v2](admin-dashboard/activity-log/v2.html), [v3](admin-dashboard/activity-log/v3.html) |
| `/admin/dashboard/add-food` | [Add food](admin-dashboard/add-food/contact-sheet.html) | [v1](admin-dashboard/add-food/v1.html), [v2](admin-dashboard/add-food/v2.html), [v3](admin-dashboard/add-food/v3.html) |
| `/admin/dashboard/add-recipe` | [Add recipe](admin-dashboard/add-recipe/contact-sheet.html) | [v1](admin-dashboard/add-recipe/v1.html), [v2](admin-dashboard/add-recipe/v2.html), [v3](admin-dashboard/add-recipe/v3.html) |
| `/admin/dashboard/all-blog-posts` | [Blog posts](admin-dashboard/all-blog-posts/contact-sheet.html) | [v1](admin-dashboard/all-blog-posts/v1.html), [v2](admin-dashboard/all-blog-posts/v2.html), [v3](admin-dashboard/all-blog-posts/v3.html) |
| `/admin/dashboard/all-blogs` | [Blogs](admin-dashboard/all-blogs/contact-sheet.html) | [v1](admin-dashboard/all-blogs/v1.html), [v2](admin-dashboard/all-blogs/v2.html), [v3](admin-dashboard/all-blogs/v3.html) |
| `/admin/dashboard/all-foods` | [All foods](admin-dashboard/all-foods/contact-sheet.html) | [v1](admin-dashboard/all-foods/v1.html), [v2](admin-dashboard/all-foods/v2.html), [v3](admin-dashboard/all-foods/v3.html) |
| `/admin/dashboard/all-foods/edit/food` and `/admin/dashboard/foods/[foodId]/edit` | [Edit food](admin-dashboard/edit-food/contact-sheet.html) | [v1](admin-dashboard/edit-food/v1.html), [v2](admin-dashboard/edit-food/v2.html), [v3](admin-dashboard/edit-food/v3.html) |
| `/admin/dashboard/all-orders` | [All orders](admin-dashboard/all-orders/contact-sheet.html) | [v1](admin-dashboard/all-orders/v1.html), [v2](admin-dashboard/all-orders/v2.html), [v3](admin-dashboard/all-orders/v3.html) |
| `/admin/dashboard/all-recipes` | [All recipes](admin-dashboard/all-recipes/contact-sheet.html) | [v1](admin-dashboard/all-recipes/v1.html), [v2](admin-dashboard/all-recipes/v2.html), [v3](admin-dashboard/all-recipes/v3.html) |
| `/admin/dashboard/all-users` | [All users](admin-dashboard/all-users/contact-sheet.html) | [v1](admin-dashboard/all-users/v1.html), [v2](admin-dashboard/all-users/v2.html), [v3](admin-dashboard/all-users/v3.html) |
| `/admin/dashboard/all-users/[userId]` not found | [User detail](admin-dashboard/user-detail/contact-sheet.html) | [v1](admin-dashboard/user-detail/v1.html), [v2](admin-dashboard/user-detail/v2.html), [v3](admin-dashboard/user-detail/v3.html) |
| `/admin/dashboard/blog-analytics` | [Blog analytics](admin-dashboard/blog-analytics/contact-sheet.html) | [v1](admin-dashboard/blog-analytics/v1.html), [v2](admin-dashboard/blog-analytics/v2.html), [v3](admin-dashboard/blog-analytics/v3.html) |
| `/admin/dashboard/blog-categories` | [Blog categories](admin-dashboard/blog-categories/contact-sheet.html) | [v1](admin-dashboard/blog-categories/v1.html), [v2](admin-dashboard/blog-categories/v2.html), [v3](admin-dashboard/blog-categories/v3.html) |
| `/admin/dashboard/categories` | [Food categories](admin-dashboard/food-categories/contact-sheet.html) | [v1](admin-dashboard/food-categories/v1.html), [v2](admin-dashboard/food-categories/v2.html), [v3](admin-dashboard/food-categories/v3.html) |
| `/admin/dashboard/discounts` | [Discounts](admin-dashboard/discounts/contact-sheet.html) | [v1](admin-dashboard/discounts/v1.html), [v2](admin-dashboard/discounts/v2.html), [v3](admin-dashboard/discounts/v3.html) |
| `/admin/dashboard/foods` | [Foods](admin-dashboard/foods/contact-sheet.html) | [v1](admin-dashboard/foods/v1.html), [v2](admin-dashboard/foods/v2.html), [v3](admin-dashboard/foods/v3.html) |
| `/admin/dashboard/foods/[foodId]` not found | [Food detail](admin-dashboard/food-detail/contact-sheet.html) | [v1](admin-dashboard/food-detail/v1.html), [v2](admin-dashboard/food-detail/v2.html), [v3](admin-dashboard/food-detail/v3.html) |
| `/admin/dashboard/order-history` | [Order history](admin-dashboard/order-history/contact-sheet.html) | [v1](admin-dashboard/order-history/v1.html), [v2](admin-dashboard/order-history/v2.html), [v3](admin-dashboard/order-history/v3.html) |
| `/admin/dashboard/pending-orders` | [Pending orders](admin-dashboard/pending-orders/contact-sheet.html) | [v1](admin-dashboard/pending-orders/v1.html), [v2](admin-dashboard/pending-orders/v2.html), [v3](admin-dashboard/pending-orders/v3.html) |
| `/admin/dashboard/purchaed-orders` | [Purchased orders](admin-dashboard/purchaed-orders/contact-sheet.html) | [v1](admin-dashboard/purchaed-orders/v1.html), [v2](admin-dashboard/purchaed-orders/v2.html), [v3](admin-dashboard/purchaed-orders/v3.html) |
| `/admin/dashboard/recipe-categories` | [Recipe categories](admin-dashboard/recipe-categories/contact-sheet.html) | [v1](admin-dashboard/recipe-categories/v1.html), [v2](admin-dashboard/recipe-categories/v2.html), [v3](admin-dashboard/recipe-categories/v3.html) |

The category route names and `purchaed-orders` spelling match the current app. Dynamic user and food admin detail pages show their current not-found fallback because no individual record was supplied.

## System states

| Screen | Contact sheet | Variations |
|---|---|---|
| Global 404 page | [Not found](support/not-found/contact-sheet.html) | [v1](support/not-found/v1.html), [v2](support/not-found/v2.html), [v3](support/not-found/v3.html) |
| Global error boundary | [Application error](support/application-error/contact-sheet.html) | [v1](support/application-error/v1.html), [v2](support/application-error/v2.html), [v3](support/application-error/v3.html) |
