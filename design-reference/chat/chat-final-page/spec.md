# REST-OS chat page: inbox + thread + context drawer, soft brand glow in the thread corner (locked)

## Screen and source data

Mock dashboard shell from DARK-THEME.md with a new Chat item. Structure = locked inbox + thread + context drawer. Copy placeholder; labels are real route names.

- Source definition: `design-reference/source/chat-final-page-variants.mjs`
- Existing composite preview: [sheet-r1.png](../../lab/chat-final-page/sheet-r1.png)
- Reference frame: 1440 × 900px.
- This screen is already locked; only the locked variant is included.

## Variants

- **v1 — Soft accent glow in the thread corner**. Preserve the exact layout, copy, and states in [v1.html](v1.html).

## Implementation instructions

Use the selected variant HTML as the layout and visual source of truth. Keep the existing route, data flow, interactions, validation, and loading/error/empty states. Replace only neutral preview placeholders with values supplied by the live application or its source data; do not invent names, prices, counts, or actions. Reuse the project's Geist font, pink primary token, official logos, and existing icon set. Preserve full image proportions. Keep light/dark theme behavior if the live route already supports it. Do not add decorative borders, gradients, glows, or content that is absent from the source screen.

Implementation targets are the route and components listed in [design-reference/INDEX.md](../../INDEX.md). The source module and composite sheet above document the exact data and variant markup.

## Review status

The individual HTML variants are available at full reference size. The existing PNG is a composite sheet showing the source variation set. Individual PNG renders and a live base capture were not produced in this pass because Playwriter is turned off at the owner's request.
