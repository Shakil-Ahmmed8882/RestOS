# Cart: pre-payment modal and wallet guidance

## Screen and source data

PaymentDemoModal opens from CartSummary and includes the SSLCommerz step rail, Mobile Banking instructions, bKash/Nagad/Rocket options, item total, Cancel, and Continue to payment. Cart amount remains a neutral placeholder; the source flow uses USD and the same delivery/tax assumptions as cart. Three light modal treatments.

- Source definition: `design-reference/source/payment-demo-modal-variants.mjs`
- Existing composite preview: [sheet-r1.png](../../lab/payment-demo-modal/sheet-r1.png)
- Reference frame: 1040 × 380px.
- Status: open for owner selection.

## Variants

- **v1 — Step rail above wallet hint**. Preserve the exact layout, copy, and states in [v1.html](v1.html).
- **v2 — Wallet guidance first**. Preserve the exact layout, copy, and states in [v2.html](v2.html).
- **v3 — Empty cart modal state**. Preserve the exact layout, copy, and states in [v3.html](v3.html).

## Implementation instructions

Use the selected variant HTML as the layout and visual source of truth. Keep the existing route, data flow, interactions, validation, and loading/error/empty states. Replace only neutral preview placeholders with values supplied by the live application or its source data; do not invent names, prices, counts, or actions. Reuse the project's Geist font, pink primary token, official logos, and existing icon set. Preserve full image proportions. Keep light/dark theme behavior if the live route already supports it. Do not add decorative borders, gradients, glows, or content that is absent from the source screen.

Implementation targets are the route and components listed in [design-reference/INDEX.md](../../INDEX.md). The source module and composite sheet above document the exact data and variant markup.

## Review status

The individual HTML variants are available at full reference size. The existing PNG is a composite sheet showing the source variation set. Individual PNG renders and a live base capture were not produced in this pass because Playwriter is turned off at the owner's request.
