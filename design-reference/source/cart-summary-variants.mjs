export default {
  "section": "cart-summary",
  "title": "Cart: order summary",
  "note": "CartSummary uses source labels Subtotal, Delivery, Tax (8%), and Total, plus Proceed to checkout. Source hard-codes $2.99 delivery and an 8% tax, while checkout uses BDT and calculates delivery at delivery; the values stay neutral and this inconsistency is logged. 10 variants.",
  "frame": {
    "width": 1040,
    "height": 440
  },
  "cols": 2,
  "accent": "hsl(336 100% 63%)",
  "base": "*{box-sizing:border-box}body{margin:0;padding:18px;background:#f7f5f2;color:#28252b;font-family:Inter,system-ui,Arial,sans-serif}.surface{min-height:100%;padding:15px;background:#fff;border:1px solid #ebe8e6;border-radius:18px;box-shadow:0 5px 18px rgba(30,20,25,.04)}h1,h2,h3,p{margin:0}.muted{color:#77737a}.kicker{color:hsl(336 100% 63%);font-size:8px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.title{font-size:16px;line-height:1.15;letter-spacing:-.03em}.small{font-size:8px;line-height:1.4}.line{height:6px;border-radius:8px;background:#efeded}.pill{display:inline-flex;align-items:center;padding:4px 7px;border-radius:99px;background:#f7edf1;color:#9d3f65;font-size:8px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:28px;padding:0 12px;border-radius:99px;background:hsl(336 100% 63%);color:white;font-size:9px;font-weight:700}.btn.ghost{background:#f5f3f2;color:#4f4a50}.photo{display:grid;place-items:center;min-height:68px;border-radius:12px;background:linear-gradient(135deg,#f1eeeb,#f8f6f4);color:#8a858b;font-size:8px}.divider{height:1px;background:#eee}.empty{padding:14px;text-align:center;border-radius:14px;background:#faf8f7}.item{padding:9px;border:1px solid #eee;border-radius:12px}.qty{display:flex;align-items:center;gap:7px;padding:5px 8px;border:1px solid #eee;border-radius:8px;font-size:8px}.field{display:grid;gap:4px}.field label{font-size:8px;font-weight:600}.input{padding:7px 8px;border:1px solid #e8e5e4;border-radius:7px;font-size:8px;color:#858087}.form{display:grid;gap:8px}",
  "variants": [
    {
      "name": "Right-aligned summary card",
      "html": "<section class=\"surface mode0\"><aside class=\"summary\"><h2 class=\"title\">Order summary</h2><div class=\"row\"><span>Subtotal</span><b>$ —</b></div><div class=\"row\"><span>Delivery</span><b>$2.99</b></div><div class=\"row\"><span>Tax (8%)</span><b>$ —</b></div><div class=\"divider\"></div><div class=\"row total\"><span>Total</span><b>$ —</b></div><span class=\"btn\">Proceed to checkout</span></aside></section>",
      "css": ".summary{max-width:330px;margin-left:auto;display:grid;gap:10px;padding:14px;border:1px solid #eee;border-radius:16px}.row{display:flex;justify-content:space-between;align-items:center;font-size:9px;color:#777}.row b{color:#28252b}.total{font-size:12px;font-weight:700}.summary .btn{width:100%}"
    },
    {
      "name": "Two-column label ledger",
      "html": "<section class=\"surface mode1\"><aside class=\"summary\"><h2 class=\"title\">Order summary</h2><div class=\"row\"><span>Subtotal</span><b>$ —</b></div><div class=\"row\"><span>Delivery</span><b>$2.99</b></div><div class=\"row\"><span>Tax (8%)</span><b>$ —</b></div><div class=\"divider\"></div><div class=\"row total\"><span>Total</span><b>$ —</b></div><span class=\"btn\">Proceed to checkout</span></aside></section>",
      "css": ".summary{display:grid;grid-template-columns:1fr auto;gap:8px;padding:12px;background:#faf8f7;border-radius:14px}.summary h2,.summary .divider,.summary .btn{grid-column:1/-1}.row{display:contents}.row span,.row b{font-size:9px;padding:3px 0}.total span,.total b{font-size:13px;font-weight:800}"
    },
    {
      "name": "Inline summary bar",
      "html": "<section class=\"surface mode2\"><aside class=\"summary\"><h2 class=\"title\">Order summary</h2><div class=\"row\"><span>Subtotal</span><b>$ —</b></div><div class=\"row\"><span>Delivery</span><b>$2.99</b></div><div class=\"row\"><span>Tax (8%)</span><b>$ —</b></div><div class=\"divider\"></div><div class=\"row total\"><span>Total</span><b>$ —</b></div><span class=\"btn\">Proceed to checkout</span></aside></section>",
      "css": ".summary{display:flex;align-items:center;gap:12px;padding:10px;border-top:1px solid #eee}.summary h2{margin-right:auto;font-size:13px}.row{display:grid;gap:2px;text-align:right;font-size:8px}.row b{color:#28252b}.summary .divider{display:none}.summary .btn{white-space:nowrap}"
    },
    {
      "name": "Metric tile totals",
      "html": "<section class=\"surface mode3\"><aside class=\"summary\"><h2 class=\"title\">Order summary</h2><div class=\"row\"><span>Subtotal</span><b>$ —</b></div><div class=\"row\"><span>Delivery</span><b>$2.99</b></div><div class=\"row\"><span>Tax (8%)</span><b>$ —</b></div><div class=\"divider\"></div><div class=\"row total\"><span>Total</span><b>$ —</b></div><span class=\"btn\">Proceed to checkout</span></aside></section>",
      "css": ".summary{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:13px;border-radius:14px;background:#faf8f7}.summary h2{grid-column:1/-1}.row{padding:7px;background:#fff;border-radius:8px;font-size:8px}.row.total{grid-column:1/-1}.summary .divider{grid-column:1/-1}.summary .btn{grid-column:1/-1}"
    },
    {
      "name": "Title rail and rows",
      "html": "<section class=\"surface mode4\"><aside class=\"summary\"><h2 class=\"title\">Order summary</h2><div class=\"row\"><span>Subtotal</span><b>$ —</b></div><div class=\"row\"><span>Delivery</span><b>$2.99</b></div><div class=\"row\"><span>Tax (8%)</span><b>$ —</b></div><div class=\"divider\"></div><div class=\"row total\"><span>Total</span><b>$ —</b></div><span class=\"btn\">Proceed to checkout</span></aside></section>",
      "css": ".summary{display:grid;grid-template-columns:100px 1fr;gap:8px}.summary h2{grid-row:1/5;align-self:start}.row{display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #eee;font-size:8px}.row b{color:#28252b}.summary .divider{display:none}.summary .btn{grid-column:2}"
    },
    {
      "name": "Centered checkout card",
      "html": "<section class=\"surface mode5\"><aside class=\"summary\"><h2 class=\"title\">Order summary</h2><div class=\"row\"><span>Subtotal</span><b>$ —</b></div><div class=\"row\"><span>Delivery</span><b>$2.99</b></div><div class=\"row\"><span>Tax (8%)</span><b>$ —</b></div><div class=\"divider\"></div><div class=\"row total\"><span>Total</span><b>$ —</b></div><span class=\"btn\">Proceed to checkout</span></aside></section>",
      "css": ".summary{max-width:310px;margin:auto;padding:14px;background:#fff;border-radius:16px;box-shadow:0 8px 24px rgba(30,20,25,.07);display:grid;gap:9px}.row{display:flex;justify-content:space-between;font-size:9px}.row b{color:#28252b}.summary .btn{width:100%}"
    },
    {
      "name": "Two-column value cards",
      "html": "<section class=\"surface mode6\"><aside class=\"summary\"><h2 class=\"title\">Order summary</h2><div class=\"row\"><span>Subtotal</span><b>$ —</b></div><div class=\"row\"><span>Delivery</span><b>$2.99</b></div><div class=\"row\"><span>Tax (8%)</span><b>$ —</b></div><div class=\"divider\"></div><div class=\"row total\"><span>Total</span><b>$ —</b></div><span class=\"btn\">Proceed to checkout</span></aside></section>",
      "css": ".summary{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:10px;border:1px solid #eee;border-radius:12px}.summary h2{grid-column:1/-1}.row{display:grid;gap:3px;padding:6px;font-size:8px;background:#faf8f7;border-radius:8px}.row b{color:#28252b}.summary .divider{grid-column:1/-1}.row.total{grid-column:1/-1;display:flex;justify-content:space-between}.summary .btn{grid-column:1/-1}"
    },
    {
      "name": "Full-width ledger",
      "html": "<section class=\"surface mode7\"><aside class=\"summary\"><h2 class=\"title\">Order summary</h2><div class=\"row\"><span>Subtotal</span><b>$ —</b></div><div class=\"row\"><span>Delivery</span><b>$2.99</b></div><div class=\"row\"><span>Tax (8%)</span><b>$ —</b></div><div class=\"divider\"></div><div class=\"row total\"><span>Total</span><b>$ —</b></div><span class=\"btn\">Proceed to checkout</span></aside></section>",
      "css": ".summary{display:grid;grid-template-columns:1fr auto;gap:8px;padding:12px}.summary h2{grid-column:1/-1}.row{display:contents}.row span,.row b{font-size:9px;padding:6px 0;border-bottom:1px solid #eee}.row.total span,.row.total b{font-size:13px;border:0}.summary .btn{grid-column:1/-1}"
    },
    {
      "name": "Soft mobile card",
      "html": "<section class=\"surface mode8\"><aside class=\"summary\"><h2 class=\"title\">Order summary</h2><div class=\"row\"><span>Subtotal</span><b>$ —</b></div><div class=\"row\"><span>Delivery</span><b>$2.99</b></div><div class=\"row\"><span>Tax (8%)</span><b>$ —</b></div><div class=\"divider\"></div><div class=\"row total\"><span>Total</span><b>$ —</b></div><span class=\"btn\">Proceed to checkout</span></aside></section>",
      "css": ".summary{display:grid;grid-template-columns:1fr auto;gap:6px;padding:12px;background:#faf8f7;border-radius:14px}.summary h2{grid-column:1/-1}.row{display:contents}.row span,.row b{font-size:8px;padding:5px 0;border-bottom:1px solid #eee}.row.total span,.row.total b{font-size:12px;font-weight:800}.summary .btn{grid-column:1/-1}"
    },
    {
      "name": "Summary chip row",
      "html": "<section class=\"surface mode9\"><aside class=\"summary\"><h2 class=\"title\">Order summary</h2><div class=\"row\"><span>Subtotal</span><b>$ —</b></div><div class=\"row\"><span>Delivery</span><b>$2.99</b></div><div class=\"row\"><span>Tax (8%)</span><b>$ —</b></div><div class=\"divider\"></div><div class=\"row total\"><span>Total</span><b>$ —</b></div><span class=\"btn\">Proceed to checkout</span></aside></section>",
      "css": ".summary{display:flex;align-items:center;gap:9px;flex-wrap:wrap;padding:9px;border:1px solid #eee;border-radius:12px}.summary h2{width:100%;font-size:13px}.row{display:flex;gap:6px;padding:4px 7px;background:#faf8f7;border-radius:7px;font-size:8px}.row b{color:#28252b}.summary .divider{display:none}.summary .btn{margin-left:auto}"
    }
  ]
};
