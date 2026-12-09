# REAL dark theme of the live REST-OS site (owner loves this; every dark view must match it exactly)
Source of truth: src/styles/globals.css (.dark block + .bg-theme/.bg-silk/.dash-card). Do NOT invent a dark palette, do NOT auto-invert light colours.
- Page background: `.bg-theme` = dark `#0f0f0f` (light `#fff`). Token --background `#1a1a1a` is used for app shells/cards behind content.
- Text: foreground `#f5f5f5`, muted text `#a0a0a0`.
- Surfaces (cards, inputs, chips, rows, bubbles): "silk" = `rgba(255,255,255,0.04)`, hover `rgba(255,255,255,0.07)`; NO hard borders; separation by tint or `ring-1 ring-white/[0.04]`. Solid card token `#2d2d2d` only where the app uses --card/--popover/--sidebar.
- Accent: pink `hsl(336 100% 68%)` (primary in dark), white text on pink fills; tints `primary/10..15`.
- Cards with depth (`.dash-card`): shadow `0 4px 28px rgba(255,66,145,.13), 0 2px 8px rgba(0,0,0,.5)` (soft pink glow).
- Semantic positive only: emerald at low opacity. No red/blue/amber accents.
- Border token if ever needed: `#3d3d3d`; input fill `#2d2d2d`; focus ring `#d4a5a5`.
Light and dark must be visually the same layout with only these token swaps.
