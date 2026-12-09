export default {
  "section": "recipe-detail",
  "title": "Recipe detail: ingredients and method",
  "note": "Mounted RecipeDetailsSection fields only. API recipe title, image, category, description, timings, servings, ingredients, and steps are unavailable and use neutral placeholders. Three light layouts.",
  "frame": {
    "width": 1040,
    "height": 380
  },
  "cols": 2,
  "accent": "hsl(336 100% 63%)",
  "base": "*{box-sizing:border-box}body{margin:0;padding:18px;background:#f7f5f2;color:#28252b;font-family:Inter,system-ui,Arial,sans-serif}.surface{min-height:100%;padding:16px;background:#fff;border:1px solid #ebe8e6;border-radius:18px;box-shadow:0 5px 18px rgba(30,20,25,.04)}h1,h2,h3,p{margin:0}.muted{color:#77737a}.kicker{color:hsl(336 100% 63%);font-size:8px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.title{font-size:17px;line-height:1.15;letter-spacing:-.03em}.small{font-size:9px;line-height:1.45}.line{height:6px;border-radius:8px;background:#efeded}.pill{display:inline-flex;align-items:center;padding:4px 8px;border-radius:99px;background:#f7edf1;color:#9d3f65;font-size:8px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:28px;padding:0 12px;border-radius:99px;background:hsl(336 100% 63%);color:white;font-size:9px;font-weight:700}.btn.ghost{background:#f5f3f2;color:#4f4a50}.photo{display:grid;place-items:center;min-height:150px;border-radius:14px;background:linear-gradient(135deg,#f1eeeb,#f8f6f4);color:#8a858b;font-size:8px}.divider{height:1px;background:#eee}.empty{padding:16px;text-align:center;border-radius:14px;background:#faf8f7}.avatar{width:25px;height:25px;border-radius:50%;background:#eee9e7}.price{font-size:18px;font-weight:800}.actions{display:flex;gap:7px;flex-wrap:wrap}",
  "variants": [
    {
      "name": "Reading column",
      "html": "<section class=\"surface mode0\"><article class=\"recipe\"><div class=\"photo\">Recipe image unavailable</div><div class=\"content\"><span class=\"pill\">Category —</span><h1 class=\"title\">—</h1><p class=\"small muted\">—</p><div class=\"meta small muted\">Prep — min · Cook — min · Servings —</div><div class=\"divider\"></div><div class=\"columns\"><section><h2>Ingredients</h2><div class=\"line\"></div><div class=\"line\"></div><div class=\"line short\"></div></section><section><h2>Steps</h2><div class=\"step\"><b>1</b><div class=\"line\"></div></div><div class=\"step\"><b>2</b><div class=\"line short\"></div></div></section></div></div></article></section>",
      "css": ".recipe{max-width:560px;margin:auto;display:grid;gap:10px}.photo{min-height:92px}.content{display:grid;gap:8px}.meta{display:flex;gap:10px;flex-wrap:wrap}.columns{display:grid;grid-template-columns:.8fr 1.2fr;gap:16px}.columns h2{font-size:11px;margin-bottom:7px}.columns section{display:grid;align-content:start;gap:7px}.step{display:flex;align-items:center;gap:8px}.step b{display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#f7edf1;color:#9d3f65;font-size:8px}"
    },
    {
      "name": "Image and method split",
      "html": "<section class=\"surface mode1\"><article class=\"recipe\"><div class=\"photo\">Recipe image unavailable</div><div class=\"content\"><span class=\"pill\">Category —</span><h1 class=\"title\">—</h1><p class=\"small muted\">—</p><div class=\"meta small muted\">Prep — min · Cook — min · Servings —</div><div class=\"divider\"></div><div class=\"columns\"><section><h2>Ingredients</h2><div class=\"line\"></div><div class=\"line\"></div><div class=\"line short\"></div></section><section><h2>Steps</h2><div class=\"step\"><b>1</b><div class=\"line\"></div></div><div class=\"step\"><b>2</b><div class=\"line short\"></div></div></section></div></div></article></section>",
      "css": ".recipe{display:grid;grid-template-columns:.8fr 1.2fr;gap:14px}.photo{height:100%;min-height:210px}.content{display:grid;align-content:start;gap:8px}.meta{display:flex;gap:8px}.columns{display:grid;grid-template-columns:1fr;gap:9px}.columns section{display:grid;grid-template-columns:78px 1fr;align-items:center;gap:5px}.columns h2{font-size:10px}.step{display:flex;gap:6px}.step b{color:hsl(336 100% 63%)}"
    },
    {
      "name": "Ingredient side rail",
      "html": "<section class=\"surface mode2\"><article class=\"recipe\"><div class=\"photo\">Recipe image unavailable</div><div class=\"content\"><span class=\"pill\">Category —</span><h1 class=\"title\">—</h1><p class=\"small muted\">—</p><div class=\"meta small muted\">Prep — min · Cook — min · Servings —</div><div class=\"divider\"></div><div class=\"columns\"><section><h2>Ingredients</h2><div class=\"line\"></div><div class=\"line\"></div><div class=\"line short\"></div></section><section><h2>Steps</h2><div class=\"step\"><b>1</b><div class=\"line\"></div></div><div class=\"step\"><b>2</b><div class=\"line short\"></div></div></section></div></div></article></section>",
      "css": ".recipe{display:grid;grid-template-columns:1fr 160px;gap:10px}.recipe>.photo{grid-column:2;grid-row:1/4;min-height:220px}.recipe>.content{display:grid;grid-template-columns:1fr;align-content:start;gap:7px}.recipe .columns{display:grid;grid-template-columns:1fr;gap:8px}.recipe .columns section{display:grid;grid-template-columns:75px 1fr;gap:5px}.recipe .columns h2{font-size:10px}.recipe .step{display:flex;gap:5px}.recipe .step b{font-size:8px;color:hsl(336 100% 63%)}"
    }
  ]
};
