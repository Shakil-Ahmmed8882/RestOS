# REST-OS — UI Variations Run (for Codex, fully autonomous)

You are generating **design variations (images + specs only)** for every screen of the REST-OS web app.
The owner (Shakil) will look at the images later and choose. **Never write or edit app code. Never "lock" a variant. Do not ask questions; decide, record the decision in `RUN-LOG.md`, and keep going.**

You cannot call Claude skills. The skill that defines this workflow is plain files on disk. **Read these first (in this order):**

1. `C:\Users\intel\.claude\skills\system-x-create-ui-variations\SKILL.md`  ← the workflow and hard rules (follow them; the "Lock" step 5 and "Hand-off" step 6 are NOT part of this run)
2. `C:\Users\intel\.claude\skills\system-x-create-ui-variations\templates\variants.example.mjs`  ← shape of the one file you write per round
3. `C:\Users\intel\.claude\skills\system-x-create-ui-variations\templates\brand.example.md`  ← shape of `brand.md`
4. `C:\Users\intel\.claude\skills\system-x-create-ui-variations\scripts\render.mjs` and `lib.mjs`  ← the renderer (headless Chrome/Edge, Node 18+, no npm install)

Render command (run from anywhere):
```
node C:\Users\intel\.claude\skills\system-x-create-ui-variations\scripts\render.mjs D:\personal\projects\rest-os\RestOS-Client\design-reference\source\<section>-variants.mjs
```
Chrome is at `C:\Program Files\Google\Chrome\Application\chrome.exe` (set `CHROME_PATH` if the script can't find it). Output: `design-reference/lab/<section>/sheet-rN.png`. Open every sheet once (view the PNG) and fix broken variants (overflow, missing font, overlaps) with `--only 3,7` re-renders.

---

## 1. Locations

| What | Path |
|---|---|
| Project root | `D:\personal\projects\rest-os` |
| Frontend (Next.js 15, React 18, Tailwind, shadcn, Redux RTK Query) | `D:\personal\projects\rest-os\RestOS-Client` |
| Backend (Express + TypeScript + MongoDB/Mongoose) | `D:\personal\projects\rest-os\RestOs-server` |
| Old Vite client (ignore; reference only if something is missing) | `D:\personal\projects\rest-os\RestOS-Client-backup` |
| **Design reference folder (ALL output goes here)** | `D:\personal\projects\rest-os\RestOS-Client\design-reference\` |
| Project rules you must respect in every variant | `RestOS-Client\CLAUDE.md`, `RestOS-Client\.claude\commands\ui-system-instructions.md`, `RestOS-Client\src\styles\globals.css`, `RestOS-Client\tailwind.config.ts` |

Do **not** touch anything outside `design-reference/` except: starting servers, writing temp files under `design-reference/lab/_capture/`, and (if needed) stopping the processes you started.

---

## 2. Start the apps (to see the real screens and real data)

Both are already installed (`node_modules` exist). If a start fails because of missing deps, run `npm install` in that folder once.

1. **Backend** — `cd D:\personal\projects\rest-os\RestOs-server` → `npm run dev` (ts-node-dev, port **5000**, API base `http://localhost:5000/api/v1`). It connects to the owner's MongoDB Atlas dev database from `RestOs-server\.env`. **READ-ONLY use**: do not run seeds, do not create/update/delete data, do not call any POST/PUT/PATCH/DELETE except `POST /auth/login`. Never print `.env` values into logs, docs, or output files.
2. **Frontend** — `cd D:\personal\projects\rest-os\RestOS-Client` → `npm run dev` (port **3000**). `.env.local` already points `NEXT_PUBLIC_API_BASE_URL` at `http://localhost:5000/api/v1`.
3. Wait until `http://localhost:3000` returns 200 and `http://localhost:5000/api/v1/...` answers (find a public GET such as foods/blogs in `RestOs-server\src\route\index.ts`). If port 3000/5000 is busy, check what is on it before killing anything; reuse it if it is this project.
4. **Only one dev server of each at a time.** When the run is finished, stop the two processes you started.

### Logged-in screens
`/cart`, `/checkout`, `/user/dashboard/**`, `/admin/dashboard/**` are protected by `src/middleware.ts` (cookie `accessToken`). Demo credentials are in `RestOS-Client\.env.local`:
`NEXT_PUBLIC_DEMO_USER_EMAIL / _PASSWORD` and `NEXT_PUBLIC_DEMO_ADMIN_EMAIL / _PASSWORD` (read them from the file; do not copy them into any output). Log in via `POST /auth/login` (see `RestOs-server\src\app\modules\auth` and `RestOS-Client\src\redux\featureApi\authApi.ts` for the exact path/body/response), set the `accessToken` cookie (and any storage the Redux store reads, see `src\redux\store.ts` / `provider.tsx`) in the headless browser, then capture.

### Capturing current screens
Use whatever works on this machine: Playwright (`npx playwright` if available), `puppeteer-core` + the installed Chrome, or headless Chrome CLI (`--screenshot --window-size=1440,900`; for full page use a taller window or a script). Save to `design-reference/inspiration/current/<route-slug>-desktop.png` (1440 wide) and `-mobile.png` (390 wide) for each screen. These show the polished **current** UI; the variations must keep its content/structure and explore new treatments.

---

## 3. Brand (write once, then reuse; do not re-read the codebase every round)

Create `design-reference/brand.md` from `brand.example.md` by reading only: `src/styles/globals.css`, `tailwind.config.ts`, `src/app/layout.tsx` (font = **Geist**), `CLAUDE.md`, `ui-system-instructions.md`, and the current screenshots. Known facts to verify and record:

- **One accent only: primary pink `hsl(336 100% 63%)`** (dark theme `336 100% 68%`), `primary-foreground` white. No red/blue/amber accents. Destructive intent = icon + primary CTA, never red. Positive/"live" signals may use emerald at low opacity.
- Light: background `#fff`, foreground `#1a1a1a`, muted `#f7f6d3`, muted-foreground `#666`. Dark: background `#1a1a1a`, foreground `#f5f5f5`, muted `#3a3a2a`. Radius `0.625rem`. Both themes exist: **render every sheet in light, and include a dark counterpart for each section's best 3 variants only if time allows** (priority is breadth).
- **No hard borders**: separation via `ring-1 ring-zinc-200/60` (dark `ring-white/[0.04]`) or tinted "silky" surfaces (`.bg-silk-with-hover` in globals.css — copy its exact CSS). No random shadows, no loud blocks, soft low-contrast tints. Inputs borderless on silk surface.
- Icons: `@iconify/react` Solar duotone set (e.g. `solar:*-bold-duotone`) and lucide. In static mocks use inline SVG that visually matches.
- Images in the real app go through `BaseImage` with placeholders; in mocks use real food/blog image URLs from the API (copy a handful into `design-reference/assets/`), or neutral tinted placeholders if a URL is unreachable.
- **Content must be real**: take names, prices, categories, blog titles, authors, counts from the running API/screens. If a value does not exist, use a neutral placeholder and say so in the variant's `note`. No invented stats or fake badges.
- Quality bar (from `ui-system-instructions.md`): Stripe/Linear/Vercel/Airbnb-level, handcrafted, calm, strong hierarchy, no AI-template look.

Add a "Taste" section: pink-only accent, borderless, silky surfaces, airy-but-rich, premium restaurant/food mood.

---

## 4. What to produce — screens and priority

Work tier by tier. **Finish a tier's sheets before starting the next.** The three the owner named come first.

**Tier 1 (do first, most variations of depth): the polished public pages**
1. Home — `/` (`src/app/(public)/page.tsx`)
2. Restaurant / food listing — `/food` (`src/modules/food/FoodHomeLayout.tsx`)
3. Blog listing — `/blog` (`src/modules/blog/BlogHomeLayout.tsx`)
4. Shared chrome used by all of them: public header/navbar (`PublicHeader.tsx`), footer (`PublicFooter.tsx`), food card, blog card

**Tier 2: remaining public screens**
`/food-details/[id]`, `/blog/[id]` (incl. comments), `/recipe/[id]`, `/recipe/new`, `/cart`, `/checkout`, `/faq`, payment result pages (`payment-success`, `payment-failed`, `payment-cancelled`, `payments/success`, `payments/error`), auth screens/modals and `(auth)/reset-password`.

**Tier 3: user dashboard** — `/user/dashboard` (overview), `my-blogs`, `orderlist`, `profile`, `purchasedList`, `saved`, plus dashboard sidebar and topbar.

**Tier 4: admin dashboard** — overview, foods (list, detail, edit, add-food), all-orders / pending / purchased / order-history, all-users + user detail, categories, blog-categories, recipe-categories, all-blogs / all-blog-posts, blog-analytics, add-recipe / all-recipes, discounts, activity-log.

Enumerate the real routes yourself from `src/app/**/page.tsx` (e.g. `find src/app -name page.tsx`) and put the final checklist at the top of `RUN-LOG.md`. If you find a screen not listed above, add it to the right tier.

### Sections, not whole pages
The renderer works per section/component. For each screen, split it into its 2–5 meaningful sections (e.g. Home: hero, featured foods, categories, testimonial/CTA, stats; food listing: filter bar + search, grid, card; dashboard: stat cards, chart panel, table) and produce **one sheet per section** with **10 variants** (8–12 allowed). Frames: full section 1440×900 (taller if the section needs it, e.g. 1440×1100), navbar 1440×120, card 600×400, modal 720×560, mobile frames 390×844 only for the 3 Tier-1 screens' hero/list sections.

For **Tier 1** also produce **one full-page-composition sheet per screen** (frame 1440×900 above-the-fold) so the owner can judge the overall feel, then the section sheets.
For Tier 3–4, 6 variants per section is acceptable (the owner said breadth first); Tier 1–2 use 10.

### Variation rules (from the skill, enforced)
- Every variant **equally strong and finished**; never filler; never mark one recommended on the sheet.
- Different *ideas*, same brand: vary layout (split/grid/bento/stacked/carousel/timeline), surface (silk/solid/outline-ring), emphasis (image-led, type-led, number-led), density, background treatment, accent use (pink line/dot/glow/fill), interaction hint. Use the "Variety menu" in `SKILL.md`.
- Name each variant with 2–5 words. Put a one-line `note` on the sheet (what was borrowed/explored).
- Keep the current page's **content and information architecture**; reinvent presentation.
- Respect `CLAUDE.md` rules (pink-only accent, no borders, silky surfaces). A variant that breaks them is invalid.
- No inspiration screenshot exists: the inspiration is the best current-product UI patterns you know (Airbnb listings, Stripe/Linear dashboards, Resy/OpenTable, Notion/Medium blog). Borrow traits, never clone text, logos or images.

---

## 5. File layout you create (inside `design-reference/`)
```
brand.md
instructions.md            ← this file (do not edit)
RUN-LOG.md                 ← checklist + progress + decisions + blockers (update after every sheet)
INDEX.md                   ← final table: screen → section → sheet path → variant names (write at the end, and refresh per tier)
source/<screen>-<section>-variants.mjs
lab/<screen>-<section>/sheet-rN.png   (renderer output; section name = the spec's `section`)
inspiration/current/*.png  ← screenshots of the real current screens
assets/                    ← copied images/icons the variants use
```
`section` ids are kebab-case and unique, e.g. `home-hero`, `food-listing-grid`, `food-card`, `blog-listing-cards`, `public-navbar`, `admin-orders-table`.

---

## 6. Run rules (autonomy)
- Work without waiting for the owner. When something is ambiguous, pick the most reasonable option, write one line in `RUN-LOG.md` ("Decision: …"), continue.
- A failure (login, empty API, missing image, renderer error) must not stop the run: log it under **Blockers**, fall back (placeholder, skip auth screen using the public layout, etc.), continue.
- Keep tokens lean: one spec file per section, one render per round, view each sheet once. Do not narrate.
- Do not commit, push, or modify git state. Do not install global packages. Do not delete anything outside `design-reference/lab/_capture/`.
- Windows machine, PowerShell/Git Bash. Use absolute paths.
- Finish with: all tiers done (or blocked items listed), `INDEX.md` complete, both dev servers stopped, and a final message listing the sheet count per tier, the folder path, and the blockers.

---

## 7. Definition of done
- [ ] `brand.md` written from real tokens.
- [ ] Current screenshots (desktop + mobile) saved for every reachable screen.
- [ ] Tier 1: full-composition sheet + all section sheets for Home, Food listing, Blog listing, navbar, footer, food card, blog card (10 variants each).
- [ ] Tiers 2–4: at least one sheet per section of every screen (variant counts as above).
- [ ] Every sheet opened and checked for broken renders; fixed or logged.
- [ ] `RUN-LOG.md` and `INDEX.md` complete. Servers stopped. No app code changed.
