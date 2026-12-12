# RestOS Brand

Written for this variation run from `src/styles/globals.css`, `tailwind.config.ts`, `src/app/layout.tsx`, `CLAUDE.md`, and `.claude/commands/ui-system-instructions.md`. The current UI could not be captured because the app fails during global CSS compilation; visual observations are therefore pending.

## Tokens

- Light background: `#fff`; foreground: `#1a1a1a`; card: `#fff`; muted: `#f7f6d3`; muted foreground: `#666`.
- Dark background: `#1a1a1a`; foreground: `#f5f5f5`; card: `#2d2d2d`; muted: `#3a3a2a`; muted foreground: `#a0a0a0`.
- Primary: `hsl(336 100% 63%)` in light mode and `hsl(336 100% 68%)` in dark mode; primary foreground is white.
- Radius: `0.625rem` token; dashboard cards use `0.875rem` in the CSS utility.
- Font: Geist, loaded in `src/app/layout.tsx`.
- Theme: light and dark; `next-themes` defaults to dark and enables system preference.

## Surfaces and constraints

- `.bg-silk`: light `bg-zinc-100/80`; dark `bg-white/[0.04]`.
- `.bg-silk-with-hover`: light `bg-zinc-100/80 hover:bg-zinc-200/70`; dark `bg-white/[0.04] hover:bg-white/[0.07]`; both transition colors.
- Prefer borderless surfaces. For grouping, use `ring-1 ring-zinc-200/60` or `dark:ring-white/[0.04]`.
- Keep primary pink as the only accent. Positive states may use low-opacity emerald. Do not use the CSS `--accent` green or `--destructive` red in variations; project rules prohibit those hues as UI accents.
- Avoid hard borders, loud fills, random shadows, excessive rounding, and invented analytics.
- Use inline SVGs for icons in static mocks. Food/blog images and names must come from API data; if unavailable, use neutral placeholders and say so in the spec note.

## Taste

Pink-only accent, borderless silky surfaces, airy but information-rich layouts, premium restaurant mood, clear hierarchy, calm typography, and restrained motion. Preserve existing content and structure when available. Do not redesign sections judged polished; use two or three light alternatives or skip them and log “already good.”

## Data and capture status

The backend did not reach a connected state and the frontend returned a Next.js 500 during global CSS compilation. No API names, counts, prices, titles, authors, or image URLs were available for this run at the time of writing. No current screenshots have been produced yet; visual judgments are pending the build blocker.

## Chat (locked 2026-12-10)
- Icon: Fixy "happy" on SOLID pink hsl(336 100% 68%). Pink is the only accent (me-bubbles, send, badges, status chips at primary/10). Glyph locked; disc swappable.
- Popup + page mirror the HelpTech picks. Backdrop for the references is a mock dashboard built from DARK-THEME.md (no real reference exists yet).


## Owner visual rule: borderless surfaces
- Keep selected layouts' silhouette, spacing, and button shape. Remove decorative outlines around cards, provider choices, credential fields, and buttons.
- Separate content with surface tone, spacing, and restrained hairline dividers only where the reference uses them.
- Preserve a clear keyboard focus ring; it is an interaction cue, not a persistent border.
- Apply this rule to future RestOS UI work in both light and dark themes.
