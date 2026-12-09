export default {
  "section": "food-detail-related",
  "title": "Food detail: related foods and empty state",
  "note": "RelatedFoodsSection falls back to source top-selling foods and then renders this source-owned empty state. No API food cards are invented; three light layout variants.",
  "frame": {
    "width": 1040,
    "height": 300
  },
  "cols": 2,
  "accent": "hsl(336 100% 63%)",
  "base": "*{box-sizing:border-box}body{margin:0;padding:18px;background:#f7f5f2;color:#28252b;font-family:Inter,system-ui,Arial,sans-serif}.surface{min-height:100%;padding:16px;background:#fff;border:1px solid #ebe8e6;border-radius:18px;box-shadow:0 5px 18px rgba(30,20,25,.04)}h1,h2,h3,p{margin:0}.muted{color:#77737a}.kicker{color:hsl(336 100% 63%);font-size:8px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.title{font-size:17px;line-height:1.15;letter-spacing:-.03em}.small{font-size:9px;line-height:1.45}.line{height:6px;border-radius:8px;background:#efeded}.pill{display:inline-flex;align-items:center;padding:4px 8px;border-radius:99px;background:#f7edf1;color:#9d3f65;font-size:8px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:28px;padding:0 12px;border-radius:99px;background:hsl(336 100% 63%);color:white;font-size:9px;font-weight:700}.btn.ghost{background:#f5f3f2;color:#4f4a50}.photo{display:grid;place-items:center;min-height:150px;border-radius:14px;background:linear-gradient(135deg,#f1eeeb,#f8f6f4);color:#8a858b;font-size:8px}.divider{height:1px;background:#eee}.empty{padding:16px;text-align:center;border-radius:14px;background:#faf8f7}.avatar{width:25px;height:25px;border-radius:50%;background:#eee9e7}.price{font-size:18px;font-weight:800}.actions{display:flex;gap:7px;flex-wrap:wrap}",
  "variants": [
    {
      "name": "Quiet recommendation",
      "html": "<section class=\"surface mode0\"><div class=\"related\"><div class=\"kicker\">Food details</div><h2 class=\"title\">Recommended Foods</h2><div class=\"empty\"><div class=\"photo\" style=\"min-height:48px;margin-bottom:8px\">—</div><h3 style=\"font-size:12px;margin-bottom:4px\">No foods available</h3><p class=\"small muted\">Come back later for more delicious options!</p></div></div></section>",
      "css": ".related{display:grid;grid-template-columns:1fr 2fr;align-items:center;gap:14px}.empty{display:grid;grid-template-columns:65px 1fr;text-align:left;align-items:center;column-gap:10px}.empty .photo{grid-row:span 2}"
    },
    {
      "name": "Open empty state",
      "html": "<section class=\"surface mode1\"><div class=\"related\"><div class=\"kicker\">Food details</div><h2 class=\"title\">Recommended Foods</h2><div class=\"empty\"><div class=\"photo\" style=\"min-height:48px;margin-bottom:8px\">—</div><h3 style=\"font-size:12px;margin-bottom:4px\">No foods available</h3><p class=\"small muted\">Come back later for more delicious options!</p></div></div></section>",
      "css": ".related{max-width:520px;margin:auto;text-align:center}.empty{margin-top:14px;padding:24px}.empty .photo{max-width:150px;margin:0 auto 10px}"
    },
    {
      "name": "Compact follow-up",
      "html": "<section class=\"surface mode2\"><div class=\"related\"><div class=\"kicker\">Food details</div><h2 class=\"title\">Recommended Foods</h2><div class=\"empty\"><div class=\"photo\" style=\"min-height:48px;margin-bottom:8px\">—</div><h3 style=\"font-size:12px;margin-bottom:4px\">No foods available</h3><p class=\"small muted\">Come back later for more delicious options!</p></div></div></section>",
      "css": ".related{display:flex;align-items:center;justify-content:space-between;gap:18px}.empty{display:flex;align-items:center;gap:12px;text-align:left;padding:12px}.empty .photo{width:55px;min-height:45px}.empty h3,.empty p{text-align:left}"
    }
  ]
};
