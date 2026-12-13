# Design reference index

Home-first standalone variants and implementation notes: [ALL-PAGE-VARIANTS.md](ALL-PAGE-VARIANTS.md).
Route-by-route full-page contact sheets: [PAGE-ROUTES.md](PAGE-ROUTES.md).

The older sheets below remain source-driven references. The current payment variation run has three HTML layouts and a full implementation spec per screen. The owner selected five variants for implementation.

## Payments (current variation run)

| Screen | Base | v1 | v2 | v3 | Spec | Status | Owner notes |
|---|---|---|---|---|---|---|
| Method chooser modal /cart | waived | [HTML](payments/method-chooser-modal/v1.html) | [HTML](payments/method-chooser-modal/v2.html) | [HTML](payments/method-chooser-modal/v3.html) | [Spec](payments/method-chooser-modal/spec.md) | implemented v2 | SSLCommerz and bKash |
| bKash test wallets /cart | waived | [HTML](payments/bkash-test-wallets/v1.html) | [HTML](payments/bkash-test-wallets/v2.html) | [HTML](payments/bkash-test-wallets/v3.html) | [Spec](payments/bkash-test-wallets/spec.md) | implemented v1 | Sandbox-only wallet helper |
| Payment success /payment-success | waived | [HTML](payments/payment-success/v1.html) | [HTML](payments/payment-success/v2.html) | [HTML](payments/payment-success/v3.html) | [Spec](payments/payment-success/spec.md) | implemented v3 | Real checkout session data |
| Payment failure /payment-failed (cancelled and verification states included) | waived | [HTML](payments/payment-failure/v1.html) | [HTML](payments/payment-failure/v2.html) | [HTML](payments/payment-failure/v3.html) | [Spec](payments/payment-failure/spec.md) | implemented v3 | Failed, cancelled and pending copy |
| Checkout summary /checkout | waived | [HTML](payments/checkout-summary/v1.html) | [HTML](payments/checkout-summary/v2.html) | [HTML](payments/checkout-summary/v3.html) | [Spec](payments/checkout-summary/spec.md) | implemented v1 | Live cart values |

The owner waived base screenshots and asked that Playwriter be turned off for this implementation. All three HTML variants and the implementation spec for each screen are available above. Selected designs are recorded in `locked.json`; they are implemented with light and dark theme styles. PNG renders were not generated.

All older images below are reference mock sheets created from mounted component/source structure. Their prior live capture and data notes describe that earlier run, not this payment variation pass.
## Tier 1 — Public pages

| Screen | Sheet | Variants |
|---|---|---|
| Home `/` and `/food` | [home-discovery](home/home-discovery/contact-sheet.html) | Balanced discovery; Open market; Journal to table; Featured menu; Quiet catalogue; Food first gallery |
| Home `/` | [home-composition archive](lab/home-composition/sheet-r1.png) | Earlier placeholder layouts, superseded by the six full-page home variations |
| Home `/` | [home-blog-cta](lab/home-blog-cta/sheet-r1.png) | Editorial rail; Feature and list; Quiet shelf |
| Food listing `/food` | [food-listing-composition](lab/food-listing-composition/sheet-r1.png) | Sidebar catalogue; Top filter deck; Search side panel; Editorial menu; Compact controls; Results focus; Blog rail browse; Roomy filter flow; Two column menu; Mobile drawer first |
| Food listing `/food` | [food-listing-controls](lab/food-listing-controls/sheet-r2.png) | Search and sort; Quick chip row; Accordion rail; Full filter desk; Single line controls; Progressive panel; Mobile ready stack; Split filter groups; Filter summary bar; Grouped filter sheet |
| Food listing `/food` | [food-listing-grid](lab/food-listing-grid/sheet-r1.png) | Three column cards; Two column breathing; Compact menu rows |
| Blog listing `/blog` | [blog-composition](lab/blog-composition/sheet-r1.png) | Editorial index; Centered journal; Split story lead; Quiet reading grid; Filter sidebar; Magazine columns; Compact archive; Category ribbon; Open canvas; Mobile first feed |
| Blog listing `/blog` | [blog-listing-controls](lab/blog-listing-controls/sheet-r2.png) | Editorial toolbar; Search led header; Category first; Quiet archive; Empty state focus; Stacked mobile; Balanced header; Centered filters; Rail and query; Low noise header |
| Blog listing `/blog` | [blog-listing-grid](lab/blog-listing-grid/sheet-r1.png) | Three column cards; Two column reading; Open archive list |
| Shared public chrome | [public-navbar](lab/public-navbar/sheet-r2.png) | Quiet left rail; Centered navigation; Search in focus; Open split; Centered wordmark; Soft utility row; Floating capsule; Editorial baseline; Compact essentials; Two tier rhythm |
| Shared public chrome | [public-footer](lab/public-footer/sheet-r1.png) | Four column index; Brand first row; Quiet directory; Split footer; Directory bands; Editorial columns; Compact directory; Horizontal sitemap; Balanced two tier; Open stack |
| Shared card | [food-card](lab/food-card/sheet-r1.png) | Image led card; Split detail card; Quiet menu row |
| Shared card | [blog-card](lab/blog-card/sheet-r2.png) | Image first; Compact journal; Open excerpt |

### Sheet counts

- Home: 3 sheets, including the six page-level home alternatives.
- Food listing: 3 page sections plus 1 shared food card sheet.
- Blog listing: 3 page sections plus 1 shared blog card sheet.
- Shared public chrome: 2 sheets.
- Tier 1 total: 12 section sheets.

`/` and `/food` both mount `FoodHomeLayout` in the current source. Their composition sheets stay separate for the requested routes; shared result/card patterns are indexed once.

## Tier 3 — User dashboard

| Screen | Sheet | Variants |
|---|---|---|
| Overview `/user/dashboard` | [user-overview-stats](lab/user-overview-stats/sheet-r2.png) | Airy four up; Inline totals; List summary |
| Overview `/user/dashboard` | [user-overview-activity](lab/user-overview-activity/sheet-r1.png) | Three panel row; Activity plus lists; Stacked calm panels |
| Overview `/user/dashboard` | [user-overview-trends](lab/user-overview-trends/sheet-r1.png) | Paired wide charts; Range-led dashboard; Single column timeline |
| My blogs `/user/dashboard/my-blogs` | [user-my-blogs-stats](lab/user-my-blogs-stats/sheet-r1.png) | Three quiet tiles; Inline counters; Status-led strip |
| My blogs `/user/dashboard/my-blogs` | [user-my-blogs-controls](lab/user-my-blogs-controls/sheet-r1.png) | Tabs then search; Search header row; Compact mobile stack |
| My blogs `/user/dashboard/my-blogs` | [user-my-blogs-grid](lab/user-my-blogs-grid/sheet-r2.png) | Image first cards; Status and title; Quiet empty state |
| Order list `/user/dashboard/orderlist` | [user-orders-stats](lab/user-orders-stats/sheet-r1.png) | Four summary tiles; Status rail; Label led counters |
| Order list `/user/dashboard/orderlist` | [user-orders-controls](lab/user-orders-controls/sheet-r1.png) | Tabs with search; Search first; Compact mobile rail |
| Order list `/user/dashboard/orderlist` | [user-orders-table](lab/user-orders-table/sheet-r3.png) | Eight column desk; Mobile order cards; Food led compact table; Split status ledger; Empty state first; Row details drawer; Timeline cards; Dense scroll table; Compact top labels; Order summary cards |
| Purchases `/user/dashboard/purchasedList` | [user-purchases-stats](lab/user-purchases-stats/sheet-r1.png) | Four metric cards; Payment summary rail; Amounts in focus |
| Purchases `/user/dashboard/purchasedList` | [user-purchases-activity](lab/user-purchases-activity/sheet-r2.png) | Activity list; Payment ledger; Mobile payment cards |
| Profile `/user/dashboard/profile` | [user-profile-header](lab/user-profile-header/sheet-r1.png) | Identity first; Centered profile card; Compact account strip |
| Profile `/user/dashboard/profile` | [user-profile-content](lab/user-profile-content/sheet-r1.png) | Main and suggestion rail; Tabs above full feed; Mobile stacked rail |
| Saved `/user/dashboard/saved` | [user-saved-stats](lab/user-saved-stats/sheet-r1.png) | Three soft counters; Inline collection totals; Collection split |
| Saved `/user/dashboard/saved` | [user-saved-controls](lab/user-saved-controls/sheet-r1.png) | Type tabs then search; Search with type switch; Mobile stacked controls |
| Saved `/user/dashboard/saved` | [user-saved-grid](lab/user-saved-grid/sheet-r1.png) | Four card shelf; Two column library; Deleted item recovery |
| Shared user navigation | [user-dashboard-sidebar](lab/user-dashboard-sidebar/sheet-r1.png) | Quiet group rail; Active capsule list; Narrow icon rail; Open navigation groups; Mobile drawer; Two row group menu; Floating side panel; Section card navigation; Bottom nav plus menu; High contrast active rail |
| Shared user navigation | [user-dashboard-topbar](lab/user-dashboard-topbar/sheet-r1.png) | Balanced utility row; Search centered pill; Compact mobile controls; Identity first bar; Open search command; Mobile search sheet; Theme and account cluster; Title and action split; Low noise header; Two tier responsive |

### Sheet counts

- Overview: 3 sheets.
- My blogs: 3 sheets.
- Order list: 3 sheets.
- Purchases: 2 sheets.
- Profile: 2 sheets.
- Saved: 3 sheets.
- Shared user navigation: 2 sheets.
- Tier 3 total: 18 section sheets.

All user dashboard dynamic values use neutral placeholders because API data was unavailable. The order table, sidebar, and topbar receive the full 10-variant sets due to source-level table width and missing narrow-screen navigation patterns; clearer sections receive three light treatments.

## Tier 4 - Admin dashboard

| Screen | Sheet | Variants |
|---|---|---|
| Overview /admin/dashboard | [admin-overview-stats](lab/admin-overview-stats/sheet-r2.png) | Eight metric grid; Two tier summaries; Label led list |
| Overview /admin/dashboard | [admin-overview-analytics](lab/admin-overview-analytics/sheet-r2.png) | Two charts side by side; Activity and revenue split; Engagement trend focus; Donut cards with legends; Single column chart flow; Five section dashboard stack; Legend rail and plot; Compact chart tiles; Status bars with empty scale; Mobile chart accordion |
| Overview /admin/dashboard | [admin-overview-recent](lab/admin-overview-recent/sheet-r1.png) | Two equal record cards; Orders beside member rail; Stacked recent activity |
| Foods /admin/dashboard/foods | [admin-foods-stats](lab/admin-foods-stats/sheet-r2.png) | Three pink metric cards; Label led summary strip; Stacked mobile counters; Open three column cards; Equal tile dashboard; Quiet two row labels; Compact cards with icons; Header and stat row; Two tier data summaries; Minimal metric bar |
| Foods /admin/dashboard/foods | [admin-foods-top-selling](lab/admin-foods-top-selling/sheet-r1.png) | Three column top sellers; Quiet list with view action; Source empty state |
| Foods /admin/dashboard/foods | [admin-foods-grid](lab/admin-foods-grid/sheet-r1.png) | Search then dish grid; Two column card breathing; No foods empty state |
| All foods /admin/dashboard/all-foods | [admin-all-foods-summary](lab/admin-all-foods-summary/sheet-r1.png) | Top selling then totals; Three metric strip; Revenue and order cards |
| All foods /admin/dashboard/all-foods | [admin-all-foods-revenue](lab/admin-all-foods-revenue/sheet-r1.png) | Wide cumulative plot; Mobile plot then range; Chart with month rail |
| All foods /admin/dashboard/all-foods | [admin-all-foods-menu](lab/admin-all-foods-menu/sheet-r1.png) | Four column menu grid; Two column breathing grid; Search and list rows |
| Food detail /admin/dashboard/foods/[foodId] | [admin-food-detail](lab/admin-food-detail/sheet-r1.png) | Image and detail split; Price and availability lead; Reviews and related below |
| Add food /admin/dashboard/add-food; edit /admin/dashboard/all-foods/edit/food | [admin-add-food-form](lab/admin-add-food-form/sheet-r1.png) | Stacked creation form; Two column quick details; Edit mode with pinned action |
| Edit food /admin/dashboard/foods/[foodId]/edit | [admin-edit-food-form](lab/admin-edit-food-form/sheet-r1.png) | Three column field grid; Two column details; Image aside and fields; Stacked mobile form; Sectioned pricing and origin; Full width labels; Summary rail and form; Two pane with sticky actions; Compact two row groups; Mobile action footer |
| Orders /admin/dashboard/all-orders, /pending-orders, /purchaed-orders, /order-history | [admin-orders-header](lab/admin-orders-header/sheet-r1.png) | Title then data table; Compact page header; Route title variants |
| Orders (shared routes above) | [admin-orders-table](lab/admin-orders-table/sheet-r1.png) | Six column table; Mobile order cards; Customer focus ledger; Empty order state; Status and action rail; Order detail side panel; Dense scrollable table; Order timeline cards; Compact action table; Mobile first status summaries |
| All users /admin/dashboard/all-users | [admin-users-stats](lab/admin-users-stats/sheet-r2.png) | Four role cards; Inline account totals; Role hierarchy list |
| All users /admin/dashboard/all-users | [admin-users-table](lab/admin-users-table/sheet-r1.png) | User and access table; Mobile user records; Role first access rows; No users empty state; Infinite list with sentinel; Searchless action header; Roles and action column; Stacked account rows; Dense directory table; Card grid directory |
| All users /admin/dashboard/all-users | [admin-add-user](lab/admin-add-user/sheet-r1.png) | Stacked account form; Photo and details split; Compact modal form |
| User detail /admin/dashboard/all-users/[userId] | [admin-user-detail](lab/admin-user-detail/sheet-r1.png) | Profile with detail grid; Identity and production stack; Responsive profile dashboard |
| Food categories /admin/dashboard/categories | [admin-food-categories](lab/admin-food-categories/sheet-r1.png) | Search and four card grid; Category rows with actions; Empty category state |
| Blog categories /admin/dashboard/blog-categories | [admin-blog-categories-empty](lab/admin-blog-categories-empty/sheet-r1.png) | Centered information card; Left aligned guidance; Editor location callout; Quiet placeholder panel; Page width note; Mobile compact note; Soft card and divider; Editorial guidance row; No action empty state; Split explanation panel |
| Recipe categories /admin/dashboard/recipe-categories | [admin-recipe-categories](lab/admin-recipe-categories/sheet-r1.png) | Inline create and category grid; Form first then list; Category list with empty frame |
| All blogs /admin/dashboard/all-blogs | [admin-blogs-moderation](lab/admin-blogs-moderation/sheet-r1.png) | Moderation table; Mobile moderation cards; Status led list; Compact action ledger; Approve action emphasis; No blog rows state; Search above scannable rows; Wide post detail rows; Mobile stacked review actions; Moderation split columns |
| All blog posts /admin/dashboard/all-blog-posts | [admin-blog-posts-table](lab/admin-blog-posts-table/sheet-r1.png) | Article metrics table; Two level post row; Compact responsive metrics |
| Blog analytics /admin/dashboard/blog-analytics | [admin-blog-analytics-stats](lab/admin-blog-analytics-stats/sheet-r1.png) | Four engagement cards; Inline totals row; Two by two metrics |
| Blog analytics /admin/dashboard/blog-analytics | [admin-blog-analytics-chart](lab/admin-blog-analytics-chart/sheet-r1.png) | Thirty day empty chart; Split title and date range; Monthly scale only; Mobile chart card; Wide quiet chart; Compact scale card; Title and legend split; Empty state in plot; Date header above scale; Mobile single column chart |
| Add recipe /admin/dashboard/add-recipe | [admin-add-recipe-form](lab/admin-add-recipe-form/sheet-r1.png) | Long form stack; Recipe details then method; Mobile publishing form |
| All recipes /admin/dashboard/all-recipes | [admin-all-recipes-table](lab/admin-all-recipes-table/sheet-r1.png) | Recipe table with metadata; Mobile recipe cards; Recipe summary rows |
| Discounts /admin/dashboard/discounts | [admin-discounts-empty](lab/admin-discounts-empty/sheet-r1.png) | Centered feature card; Left aligned roadmap note; Quiet feature announcement; Two column empty panel; Soft outlined announcement; Compact page callout; Accent rule content card; Future availability card; Mobile centered callout; Simple empty-state composition |
| Activity log /admin/dashboard/activity-log | [admin-activity-log](lab/admin-activity-log/sheet-r1.png) | Recent activity timeline; Compact event rows; No activity empty state |
| Shared admin navigation | [admin-sidebar](lab/admin-sidebar/sheet-r1.png) | Grouped full rail; Compact two tier groups; Narrow icon rail; Drawer with mobile close; Two column nav groups; Floating sidebar card; Active stripe groups; Open section cards; Bottom actions with menu; Scroll-first compact rail |
| Shared admin navigation | [admin-topbar](lab/admin-topbar/sheet-r1.png) | Balanced utility row; Search centered pill; Compact mobile controls |

### Sheet counts

- Overview: 3 sheets.
- Foods: 3 sheets.
- All foods: 3 sheets.
- Food detail: 1 sheet.
- Add food: 1 sheet; edit food: 1 sheet.
- Orders across four routes: 2 shared sheets.
- All users: 3 sheets; user detail: 1 sheet.
- Food categories, blog categories, recipe categories: 1 sheet each.
- All blogs: 1 sheet; all blog posts: 1 sheet; blog analytics: 2 sheets.
- Add recipe, all recipes, discounts, and activity log: 1 sheet each.
- Shared admin navigation: 2 sheets.
- Tier 4 total: 31 section sheets.

The /admin/dashboard/foods summary source hard-codes Categories as 10+ beside user and menu metrics. Blog Analytics generates chart bars with Math.random(). Both are represented without invented totals or series. The admin sidebar is hidden below md and has no mobile navigation trigger, so its full set includes responsive patterns. The blog categories and discounts pages are source-owned placeholders, so their 10 variants retain the current copy and do not invent controls. The /purchaed-orders route spelling is preserved from source.

## Tier 2 - Remaining public and auth screens

| Screen | Sheet | Variants |
|---|---|---|
| Food detail `/food-details/[id]` | [food-detail-main](lab/food-detail-main/sheet-r1.png) | Balanced split; Image-led split; Title over split; Stacked detail; Details first; Centered product; Narrow image rail; Metadata grid; Compact horizontal; Purchase footer |
| Food detail `/food-details/[id]` | [food-detail-related](lab/food-detail-related/sheet-r1.png) | Quiet recommendation; Open empty state; Compact follow-up |
| Blog detail `/blog/[id]` | [blog-detail-article](lab/blog-detail-article/sheet-r2.png) | Centered reading column; Editorial lead image; Metadata rail |
| Blog detail `/blog/[id]` | [blog-detail-comments](lab/blog-detail-comments/sheet-r1.png) | Header then composer; Two-column empty state; Sort rail and composer; Stacked mobile controls; Quiet discussion list; Soft composer panel; Empty state beside composer; Split actions; Centered reading width; Compact section rows |
| Recipe detail `/recipe/[id]` | [recipe-detail](lab/recipe-detail/sheet-r2.png) | Reading column; Image and method split; Ingredient side rail |
| New recipe `/recipe/new` | [recipe-new-composition](lab/recipe-new-composition/sheet-r1.png) | Listing first; Form first; Split browse and create; Empty state then form; Recipe action led; Compact page stack; Side-by-side form; Create panel focus; Mobile stacked route; Two-stage sections |
| New recipe `/recipe/new` | [recipe-new-form](lab/recipe-new-form/sheet-r1.png) | Stacked section form; Details with paired text areas; Image aside and fields; Three-column quick fields; Method sections full width; Compact field groups; Editorial form rail; Ingredient and step split; Responsive short rows; Two-column form page |
| Cart `/cart` | [cart-items](lab/cart-items/sheet-r2.png) | Wide item row; Two-line mobile row; Two-column item cards; Compact left rail; Details and remove split; Image-first card; Quantity under title; Price-led row; Compact controls; Text-only ledger |
| Cart `/cart` | [cart-summary](lab/cart-summary/sheet-r2.png) | Right-aligned summary card; Two-column label ledger; Inline summary bar; Metric tile totals; Title rail and rows; Centered checkout card; Two-column value cards; Full-width ledger; Soft mobile card; Summary chip row |
| Cart `/cart` | [cart-empty](lab/cart-empty/sheet-r1.png) | Centered empty state; Left-aligned callout; Compact action row |
| Cart payment modal `/cart` | [payment-demo-modal](lab/payment-demo-modal/sheet-r2.png) | Step rail above wallet hint; Wallet guidance first; Empty cart modal state |
| Checkout `/checkout` | [checkout-items](lab/checkout-items/sheet-r1.png) | Full checkout row; Two-line mobile card; Summary rail list; Two-column item cards; Compact action row; Image-first cards; Title and quantity stack; Open horizontal row; Narrow controls order; Text-led ledger |
| Checkout `/checkout` | [checkout-summary](lab/checkout-summary/sheet-r1.png) | Right summary card; Value ledger; Inline checkout bar; Two-column totals; Title rail layout; Centered trust card; Soft two-column card; Compact checkout panel; Inline total summary; Trust note below action |
| Checkout `/checkout` | [checkout-empty](lab/checkout-empty/sheet-r1.png) | Centered checkout empty state; Split message and action; Compact empty panel |
| FAQ `/faq` | [faq-composition](lab/faq-composition/sheet-r1.png) | Centered accordion; Help rail and grid; Two-column question list; Compact support rail; Open question rows; Two-column calm panels; Header above grid; Single-column list; Intro beside question grid; Soft accordion groups |
| Payment callback `/payment-success`, `/payment-failed`, `/payment-cancelled` | [payment-callback-states](lab/payment-callback-states/sheet-r1.png) | Three state rows; Two-column state cards; Triptych cards; Status-led compact rows; Soft outcome panels; Inline status ledger; Icon-led result cards; Compact three columns; Elevated status cards; Single-column status list |
| Payment result `/payments/success`, `/payments/error` | [payment-result-pages](lab/payment-result-pages/sheet-r1.png) | Success centered card; Failed retry card; Cancelled status card; Success with metadata rail; Failure with status tiles; Cancellation with clear actions; Success compact panel; Failed split result; Cancellation quiet layout; Result with side metadata |
| Reset password `/reset-password` | [reset-password](auth/reset-password/contact-sheet.html) | Quiet reset; Fresh start; Password desk |
| Reset password complete `/reset-password` | [reset-password-success](auth/reset-password-success/contact-sheet.html) | Clear confirmation; Photo and message; Kitchen note |
| Auth sign in | [auth-sign-in-modal](auth/auth-sign-in-modal/contact-sheet.html) | Table side; Center table; Market pause |
| Auth sign up | [auth-sign-up-modal](auth/auth-sign-up-modal/contact-sheet.html) | Kitchen portrait; Gathered center; Open welcome |
| Auth password recovery | [auth-forgot-modal](auth/auth-forgot-modal/contact-sheet.html) | Quiet recovery; Photo header; Open recovery |
| Auth reset confirmation | [auth-reset-success-modal](auth/auth-reset-success-modal/contact-sheet.html) | Inbox pause; Food for thought; Mail note |

### Sheet counts

- Food detail: 2 sheets.
- Blog detail: 2 sheets.
- Recipe detail: 1 sheet.
- New recipe: 2 sheets.
- Cart: 4 sheets, including the pre-payment modal.
- Checkout: 3 sheets.
- FAQ: 1 sheet.
- Payment results: 2 sheets across the callback and `/payments/*` routes.
- Reset password: 1 sheet.
- Auth modal states: 4 sheets.
- Tier 2 total: 22 section sheets.

`/recipe/new` mounts both the recipe listing and a long recipe form. FAQ source copy focuses on restaurant operators. Cart uses USD, hard-coded `$2.99` delivery, and an 8% tax, then opens a payment modal; checkout uses BDT, says delivery is calculated at delivery, and directs each item through SSLCommerz separately. These mismatches are documented and visible amounts are neutral except for source-owned `$2.99`. No API-backed names, prices, counts, authors, or imagery are fabricated.

## Overall sheet count

- Tier 1: 12 section sheets.
- Tier 2: 22 section sheets.
- Tier 3: 18 section sheets.
- Tier 4: 31 section sheets.
- Total: 83 section sheets.

The live-screen capture/API blockers apply to every tier. These sheets are source-guided references, not captures of the running app.
