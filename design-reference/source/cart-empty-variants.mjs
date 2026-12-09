export default {
  "section": "cart-empty",
  "title": "Cart: empty state",
  "note": "CartLayout source-owned empty state and Browse menu link. Three light variants; no cart contents or imagery invented.",
  "frame": {
    "width": 1040,
    "height": 300
  },
  "cols": 2,
  "accent": "hsl(336 100% 63%)",
  "base": "*{box-sizing:border-box}body{margin:0;padding:18px;background:#f7f5f2;color:#28252b;font-family:Inter,system-ui,Arial,sans-serif}.surface{min-height:100%;padding:15px;background:#fff;border:1px solid #ebe8e6;border-radius:18px;box-shadow:0 5px 18px rgba(30,20,25,.04)}h1,h2,h3,p{margin:0}.muted{color:#77737a}.kicker{color:hsl(336 100% 63%);font-size:8px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.title{font-size:16px;line-height:1.15;letter-spacing:-.03em}.small{font-size:8px;line-height:1.4}.line{height:6px;border-radius:8px;background:#efeded}.pill{display:inline-flex;align-items:center;padding:4px 7px;border-radius:99px;background:#f7edf1;color:#9d3f65;font-size:8px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:28px;padding:0 12px;border-radius:99px;background:hsl(336 100% 63%);color:white;font-size:9px;font-weight:700}.btn.ghost{background:#f5f3f2;color:#4f4a50}.photo{display:grid;place-items:center;min-height:68px;border-radius:12px;background:linear-gradient(135deg,#f1eeeb,#f8f6f4);color:#8a858b;font-size:8px}.divider{height:1px;background:#eee}.empty{padding:14px;text-align:center;border-radius:14px;background:#faf8f7}.item{padding:9px;border:1px solid #eee;border-radius:12px}.qty{display:flex;align-items:center;gap:7px;padding:5px 8px;border:1px solid #eee;border-radius:8px;font-size:8px}.field{display:grid;gap:4px}.field label{font-size:8px;font-weight:600}.input{padding:7px 8px;border:1px solid #e8e5e4;border-radius:7px;font-size:8px;color:#858087}.form{display:grid;gap:8px}",
  "variants": [
    {
      "name": "Centered empty state",
      "html": "<section class=\"surface mode0\"><div class=\"empty-state\"><div class=\"icon\">◌</div><h2>Your cart is empty</h2><p>Add a few delicious dishes to get started.</p><span class=\"btn\">Browse menu</span></div></section>",
      "css": ".empty-state{max-width:420px;margin:auto;text-align:center;padding:20px}.icon{color:hsl(336 100% 63%);font-size:22px;margin-bottom:7px}.empty-state h2{font-size:14px;margin-bottom:5px}.empty-state p{font-size:9px;color:#777;margin-bottom:10px}"
    },
    {
      "name": "Left-aligned callout",
      "html": "<section class=\"surface mode1\"><div class=\"empty-state\"><div class=\"icon\">◌</div><h2>Your cart is empty</h2><p>Add a few delicious dishes to get started.</p><span class=\"btn\">Browse menu</span></div></section>",
      "css": ".empty-state{display:grid;grid-template-columns:34px 1fr auto;align-items:center;gap:8px;padding:14px;background:#faf8f7;border-radius:14px}.icon{color:hsl(336 100% 63%);font-size:22px}.empty-state h2{font-size:12px}.empty-state p{grid-column:2;color:#777;font-size:8px}.empty-state .btn{grid-column:3;grid-row:1/3}"
    },
    {
      "name": "Compact action row",
      "html": "<section class=\"surface mode2\"><div class=\"empty-state\"><div class=\"icon\">◌</div><h2>Your cart is empty</h2><p>Add a few delicious dishes to get started.</p><span class=\"btn\">Browse menu</span></div></section>",
      "css": ".empty-state{display:flex;align-items:center;gap:9px;padding:12px;border:1px solid #eee;border-radius:12px}.icon{color:hsl(336 100% 63%);font-size:18px}.empty-state h2{font-size:11px}.empty-state p{font-size:8px;color:#777;flex:1}.empty-state .btn{white-space:nowrap}"
    }
  ]
};
