# FAQ: help center and accordion

## Screen and source data

FaqLayout contains 14 static questions, with the current first question open. The copy is restaurant-operator focused despite mentioning ordering; no search/categories are added. 10 variants preserve the full source question list while adjusting grouping and accordion density.

- Source definition: `design-reference/source/faq-composition-variants.mjs`
- Existing composite preview: [sheet-r1.png](../../lab/faq-composition/sheet-r1.png)
- Reference frame: 1040 × 560px.
- Status: open for owner selection.

## Variants

- **v1 — Centered accordion**. Preserve the exact layout, copy, and states in [v1.html](v1.html).
- **v2 — Help rail and grid**. Preserve the exact layout, copy, and states in [v2.html](v2.html).
- **v3 — Two-column question list**. Preserve the exact layout, copy, and states in [v3.html](v3.html).

## Implementation instructions

Use the selected variant HTML as the layout and visual source of truth. Keep the existing route, data flow, interactions, validation, and loading/error/empty states. Replace only neutral preview placeholders with values supplied by the live application or its source data; do not invent names, prices, counts, or actions. Reuse the project's Geist font, pink primary token, official logos, and existing icon set. Preserve full image proportions. Keep light/dark theme behavior if the live route already supports it. Do not add decorative borders, gradients, glows, or content that is absent from the source screen.

Implementation targets are the route and components listed in [design-reference/INDEX.md](../../INDEX.md). The source module and composite sheet above document the exact data and variant markup.

## Review status

The individual HTML variants are available at full reference size. The existing PNG is a composite sheet showing the source variation set. Individual PNG renders and a live base capture were not produced in this pass because Playwriter is turned off at the owner's request.
