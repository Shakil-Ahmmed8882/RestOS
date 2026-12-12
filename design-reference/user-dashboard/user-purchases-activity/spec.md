# Purchases activity and paging

## Screen and source data

The source activity combines the Purchased, Awaiting payment, and All attempts filters with payment status, transaction/date, amount/currency, Resume or Reorder, and pagination. Real rows are unavailable; all data fields are neutral.

- Source definition: `design-reference/source/user-purchases-activity-variants.mjs`
- Existing composite preview: [sheet-r1.png](../../lab/user-purchases-activity/sheet-r1.png)
- Reference frame: 920 × 570px.
- Status: open for owner selection.

## Variants

- **v1 — Activity list**. Preserve the exact layout, copy, and states in [v1.html](v1.html).
- **v2 — Payment ledger**. Preserve the exact layout, copy, and states in [v2.html](v2.html).
- **v3 — Mobile payment cards**. Preserve the exact layout, copy, and states in [v3.html](v3.html).

## Implementation instructions

Use the selected variant HTML as the layout and visual source of truth. Keep the existing route, data flow, interactions, validation, and loading/error/empty states. Replace only neutral preview placeholders with values supplied by the live application or its source data; do not invent names, prices, counts, or actions. Reuse the project's Geist font, pink primary token, official logos, and existing icon set. Preserve full image proportions. Keep light/dark theme behavior if the live route already supports it. Do not add decorative borders, gradients, glows, or content that is absent from the source screen.

Implementation targets are the route and components listed in [design-reference/INDEX.md](../../INDEX.md). The source module and composite sheet above document the exact data and variant markup.

## Review status

The individual HTML variants are available at full reference size. The existing PNG is a composite sheet showing the source variation set. Individual PNG renders and a live base capture were not produced in this pass because Playwriter is turned off at the owner's request.
