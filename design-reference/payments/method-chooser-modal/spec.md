# Payment method chooser

## Locked reference

Implement [v2](v2.html) on `/cart`: an 850px chooser with the exact heading and subheading, two provider options and selected-method guidance on the left, the live order receipt on the right, and a full-width footer divider with the security label and primary action. Use Geist, preserve the reference’s text sizes, spacing, borders inside the layout, provider logo proportions, and pink action. Do not add photos, gradients, glow, additional payment claims, or decorative outer borders.

## Multipage behavior

Use the same `MultipageModal` route system as the sign-in/sign-up modal. The SSLCommerz option is selected on initial open. Clicking a provider only selects it. If bKash is selected, pressing `Continue to bKash` advances to the bKash test-wallet page; the user then chooses `Continue to bKash` again to initiate the real sandbox flow. Back and Escape return to this chooser. For SSLCommerz, the primary action starts the existing SSLCommerz flow directly. Keep one modal/backdrop and preserve the selected provider when navigating back.

## Exact copy and live data

Use these reference labels verbatim: `Payment method`, `Choose how to pay`, `You’ll return to RestOS after the secure payment step.`, `SSLCommerz`, `Pick Mobile Banking for bKash, Nagad or Rocket`, `bKash`, `Pay on the bKash secure page`, `On SSLCommerz`, `Choose Mobile Banking, then select your wallet on the gateway.`, `Your order`, `Items`, `Pay today`, `Secure payment with SSLCommerz`, `Secured by SSLCommerz`, and the provider-specific Continue labels.

Order names, quantities, and BDT totals come from the current cart. Do not retain the sample `Fish and a` or `৳12.00` when the live cart differs. Use the official SSLCommerz and bKash logos already stored in `public/images/payment-logos/`.

## Theme and responsive behavior

Keep the reference composition in light and dark mode. Use a white/light surface in light mode and `#17171a` over `#101012` in dark mode; preserve readable muted text and high-contrast white text on the pink CTA. At narrow widths stack provider/order columns and footer controls without clipping.

Implementation: `src/modules/cart/sections/payment-demo/PaymentDemoModal.tsx`.
