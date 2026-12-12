# REST-OS chat icon: Fixy happy on the solid brand colour (disc swappable) (locked)

## Screen and source data

Fixy glyphs are the locked mascots. Discs use REST-OS tokens only: pink #ff5c9d (the only accent), silk surfaces, charcoal #2d2d2d, white. No other hues. Disc is swappable; glyph is not.

- Source definition: `design-reference/source/chat-final-icon-variants.mjs`
- Existing composite preview: [sheet-r1.png](../../lab/chat-final-icon/sheet-r1.png)
- Reference frame: 480 × 420px.
- This screen is already locked; only the locked variant is included.

## Variants

- **v1 — Solid pink · happy**. Preserve the exact layout, copy, and states in [v1.html](v1.html).

## Implementation instructions

Use the selected variant HTML as the layout and visual source of truth. Keep the existing route, data flow, interactions, validation, and loading/error/empty states. Replace only neutral preview placeholders with values supplied by the live application or its source data; do not invent names, prices, counts, or actions. Reuse the project's Geist font, pink primary token, official logos, and existing icon set. Preserve full image proportions. Keep light/dark theme behavior if the live route already supports it. Do not add decorative borders, gradients, glows, or content that is absent from the source screen.

Implementation targets are the route and components listed in [design-reference/INDEX.md](../../INDEX.md). The source module and composite sheet above document the exact data and variant markup.

## Review status

The individual HTML variants are available at full reference size. The existing PNG is a composite sheet showing the source variation set. Individual PNG renders and a live base capture were not produced in this pass because Playwriter is turned off at the owner's request.
