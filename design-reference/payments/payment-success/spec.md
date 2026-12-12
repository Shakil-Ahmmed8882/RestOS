# Payment success

## Locked reference

Implement [v3](v3.html): a 980px receipt sheet with a two-column confirmation header, amount aligned right, a horizontal divider, two-column payment record, and a centered two-action rail. Use the reference Geist type scale, widths, spacing, tabular currency/transaction data, and pink primary action. Keep the result free of confetti, oversized status icons, extra cards, and decorative outer borders.

## Real payment data

Read amount, item names, quantities, order IDs, and transaction ID from the existing verified checkout session/callback state. Persist the real cart line items before redirect so the returned success page can display the order name and confirmed item count. Never use the example `৳9.99` or sample transaction string from the static HTML as live content. Clear the cart and pending session fields only after the success page loads; invalidate payment and order caches as before.

Keep the exact reference copy: `Payment confirmed · Paid`, `Your order is in the kitchen.`, `We’ll keep you updated as it moves along.`, `Amount paid`, `Order`, `Items`, `Status`, `Transaction`, `Paid`, `View my purchases`, `Browse more food`, and `Secured by SSLCommerz`.

## Theme and responsive behavior

Use a light white surface and a dark `#17171a` sheet over `#101012`. Keep text and action contrast readable in both modes. At mobile widths stack the header, payment record, and actions; let long transaction IDs wrap without clipping.

Implementation: `src/modules/payment-result/success/PaymentSuccessLayout.tsx` and checkout pending session keys in `src/modules/checkout/hooks/usePlaceOrderAndPay.ts`.
