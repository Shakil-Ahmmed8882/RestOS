# Payment failure, cancelled, and verification states

## Locked reference

Implement [v3](v3.html): a 960px wide summary with one state label, heading, and explanatory paragraph at the top; the current state summary at the right; one horizontal divider; and the security note plus actions along the bottom. Preserve the reference font, spacing, responsive stacking, and pink primary action. Do not add a status icon, extra record card, transaction fields, gradients, or decorative outer border.

## State behavior and exact copy

Keep three states selected by the existing route query:

- Failed: `Payment failed`, `Something went wrong`, the existing no-charge/retry explanation, state `Your cart and open orders are safe`, actions `View purchases` and `Retry payment`.
- Cancelled: `Cancelled`, `Payment cancelled`, the existing no-charge/cancel explanation, state `Your cart is waiting`, actions `View purchases` and `Back to cart`.
- Verification pending: `Checking payment`, `Payment status is not confirmed yet`, the existing don't-retry-yet guidance, action `Check payment status`; remove the right-side state and secondary action.

Failed retries the actual pending order IDs and redirects only when the gateway returns a URL. If no pending order exists, take the user back to cart. Preserve current route behavior and do not fabricate payment amounts, order IDs, timestamps, or transaction values.

## Theme and responsive behavior

Use white/light surfaces and the dark reference colors `#17171a` on `#101012`; keep muted text and state labels readable in both modes. Stack state copy and action groups on small screens. Keep footer buttons full width on mobile.

Implementation: `src/modules/payment-result/error/PaymentErrorLayout.tsx`.
