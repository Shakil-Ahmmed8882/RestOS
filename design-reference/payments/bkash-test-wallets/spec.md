# bKash sandbox test wallets

## Locked reference

Implement [v1](v1.html) exactly: Geist typography; bKash logo and sandbox title on one header row; fine header divider; three recommended credentials in one shaded band; success and failure wallets in paired lists; and the footer action aligned right. Preserve the reference spacing, type scale, button size, row height, and column proportions. Do not add glow, gradients, decorative outer outlines, invented copy, or extra payment details.

## Multipage checkout behavior

This is page two of the existing `MultipageModal` used by the sign-in/sign-up flow. The bKash option is selected on page one; the user presses the page-one Continue action to open this wallet page. The standard multipage Back control returns to the provider chooser without losing the bKash selection. Escape also steps back. The modal must not open another modal layer.

Show this helper only when the public bKash base URL identifies the sandbox. The bottom `Continue to bKash` action calls the existing `runWithProvider("bkash")` payment flow. Keep the loading and disabled states.

## Exact wallet content

- Recommended success wallet: `01619777283`
- PIN: `12121`
- OTP: `123456`
- Success wallets: `01770618575`, `01929918378`, `01770618576`, `01877722345`, `01619777282`, `01619777283`
- Failure wallets: `01823074818` — `Debit Block`; `01823074817` — `Insufficient Balance`
- Labels: `Sandbox mode`, `Test wallets`, `Use these details on the bKash sandbox`, `Success`, `Failure`, `Sandbox credentials only.`, `Continue to bKash`

Every credential and phone number has a copy action. Keep real bKash logo proportions; retain a high-contrast pink primary action and legible copy buttons in both themes. The data must never be shown outside sandbox mode.

## Responsive behavior

At desktop widths use the reference 1020px sheet, three credential columns, and 1.5/.85 paired wallet columns. At narrow widths stack credentials and wallet groups, keep the footer action full width, and allow the wallet sheet to scroll within the viewport. Preserve the same typography and labels.

Implementation: `src/modules/cart/sections/payment-demo/PaymentDemoModal.tsx`.
