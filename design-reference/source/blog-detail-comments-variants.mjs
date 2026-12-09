export default {
  "section": "blog-detail-comments",
  "title": "Blog detail: comments and composer",
  "note": "CommentsSection has Popular/Newest sorting, a comment composer, loading/empty states, and scroll loading. With API comments unavailable, the source-owned empty state is shown; 10 variants focus on hierarchy and narrow-width controls.",
  "frame": {
    "width": 1040,
    "height": 520
  },
  "cols": 2,
  "accent": "hsl(336 100% 63%)",
  "base": "*{box-sizing:border-box}body{margin:0;padding:18px;background:#f7f5f2;color:#28252b;font-family:Inter,system-ui,Arial,sans-serif}.surface{min-height:100%;padding:16px;background:#fff;border:1px solid #ebe8e6;border-radius:18px;box-shadow:0 5px 18px rgba(30,20,25,.04)}h1,h2,h3,p{margin:0}.muted{color:#77737a}.kicker{color:hsl(336 100% 63%);font-size:8px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.title{font-size:17px;line-height:1.15;letter-spacing:-.03em}.small{font-size:9px;line-height:1.45}.line{height:6px;border-radius:8px;background:#efeded}.pill{display:inline-flex;align-items:center;padding:4px 8px;border-radius:99px;background:#f7edf1;color:#9d3f65;font-size:8px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:28px;padding:0 12px;border-radius:99px;background:hsl(336 100% 63%);color:white;font-size:9px;font-weight:700}.btn.ghost{background:#f5f3f2;color:#4f4a50}.photo{display:grid;place-items:center;min-height:150px;border-radius:14px;background:linear-gradient(135deg,#f1eeeb,#f8f6f4);color:#8a858b;font-size:8px}.divider{height:1px;background:#eee}.empty{padding:16px;text-align:center;border-radius:14px;background:#faf8f7}.avatar{width:25px;height:25px;border-radius:50%;background:#eee9e7}.price{font-size:18px;font-weight:800}.actions{display:flex;gap:7px;flex-wrap:wrap}",
  "variants": [
    {
      "name": "Header then composer",
      "html": "<section class=\"surface mode0\"><section class=\"comments\"><header class=\"head\"><h2 class=\"title\">Comments (—)</h2><div class=\"sort\"><span class=\"pill\">Popular</span><span class=\"pill\">Newest</span></div></header><div class=\"composer\"><span class=\"avatar\"></span><div class=\"compose-input small muted\">Write a comment…</div><span class=\"btn\">Post</span></div><div class=\"empty\"><div class=\"bubble\">◌</div><h3>Be the first to comment</h3><p class=\"small muted\">Share what you think about this post.</p></div><div class=\"attachment small muted\">Add image</div></section></section>",
      "css": ".comments{display:grid;gap:10px}.head{display:flex;align-items:center;justify-content:space-between}.sort{display:flex;gap:4px}.composer{display:flex;align-items:center;gap:8px;padding:9px;background:#faf8f7;border-radius:14px}.compose-input{flex:1;padding:9px;background:white;border-radius:9px}.empty{padding:14px}.bubble{font-size:22px;color:hsl(336 100% 63%);margin-bottom:5px}"
    },
    {
      "name": "Two-column empty state",
      "html": "<section class=\"surface mode1\"><section class=\"comments\"><header class=\"head\"><h2 class=\"title\">Comments (—)</h2><div class=\"sort\"><span class=\"pill\">Popular</span><span class=\"pill\">Newest</span></div></header><div class=\"composer\"><span class=\"avatar\"></span><div class=\"compose-input small muted\">Write a comment…</div><span class=\"btn\">Post</span></div><div class=\"empty\"><div class=\"bubble\">◌</div><h3>Be the first to comment</h3><p class=\"small muted\">Share what you think about this post.</p></div><div class=\"attachment small muted\">Add image</div></section></section>",
      "css": ".comments{display:grid;grid-template-columns:1fr 1fr;gap:10px}.head,.composer{grid-column:1/-1}.head{display:flex;justify-content:space-between;align-items:center}.sort{display:flex;gap:5px}.composer{order:1}.empty{grid-column:1/-1;padding:18px}.bubble{font-size:21px;color:hsl(336 100% 63%)}.attachment{justify-self:end}"
    },
    {
      "name": "Sort rail and composer",
      "html": "<section class=\"surface mode2\"><section class=\"comments\"><header class=\"head\"><h2 class=\"title\">Comments (—)</h2><div class=\"sort\"><span class=\"pill\">Popular</span><span class=\"pill\">Newest</span></div></header><div class=\"composer\"><span class=\"avatar\"></span><div class=\"compose-input small muted\">Write a comment…</div><span class=\"btn\">Post</span></div><div class=\"empty\"><div class=\"bubble\">◌</div><h3>Be the first to comment</h3><p class=\"small muted\">Share what you think about this post.</p></div><div class=\"attachment small muted\">Add image</div></section></section>",
      "css": ".comments{display:grid;grid-template-columns:140px 1fr;gap:10px}.head{grid-column:1/-1}.head h2{font-size:13px}.sort{display:grid;align-content:start}.composer{grid-column:2;grid-row:2;align-self:start;display:grid;grid-template-columns:auto 1fr}.composer .btn{grid-column:2;justify-self:end}.empty{grid-column:2;grid-row:3}.bubble{display:none}.attachment{grid-column:2;justify-self:end}"
    },
    {
      "name": "Stacked mobile controls",
      "html": "<section class=\"surface mode3\"><section class=\"comments\"><header class=\"head\"><h2 class=\"title\">Comments (—)</h2><div class=\"sort\"><span class=\"pill\">Popular</span><span class=\"pill\">Newest</span></div></header><div class=\"composer\"><span class=\"avatar\"></span><div class=\"compose-input small muted\">Write a comment…</div><span class=\"btn\">Post</span></div><div class=\"empty\"><div class=\"bubble\">◌</div><h3>Be the first to comment</h3><p class=\"small muted\">Share what you think about this post.</p></div><div class=\"attachment small muted\">Add image</div></section></section>",
      "css": ".comments{display:grid;gap:8px}.head{display:flex;flex-direction:column;align-items:flex-start;gap:8px}.sort{display:flex;gap:6px}.composer{display:grid;grid-template-columns:auto 1fr;gap:8px}.composer .btn{grid-column:2;justify-self:end}.empty{padding:12px}.bubble{display:none}"
    },
    {
      "name": "Quiet discussion list",
      "html": "<section class=\"surface mode4\"><section class=\"comments\"><header class=\"head\"><h2 class=\"title\">Comments (—)</h2><div class=\"sort\"><span class=\"pill\">Popular</span><span class=\"pill\">Newest</span></div></header><div class=\"composer\"><span class=\"avatar\"></span><div class=\"compose-input small muted\">Write a comment…</div><span class=\"btn\">Post</span></div><div class=\"empty\"><div class=\"bubble\">◌</div><h3>Be the first to comment</h3><p class=\"small muted\">Share what you think about this post.</p></div><div class=\"attachment small muted\">Add image</div></section></section>",
      "css": ".comments{display:flex;flex-direction:column;gap:9px}.head{order:1;display:flex;justify-content:space-between}.composer{order:2;display:flex;gap:8px;padding:12px}.empty{order:3;display:flex;align-items:center;gap:10px;text-align:left}.empty p{display:none}.bubble{font-size:18px;color:hsl(336 100% 63%)}.attachment{align-self:flex-end}"
    },
    {
      "name": "Soft composer panel",
      "html": "<section class=\"surface mode5\"><section class=\"comments\"><header class=\"head\"><h2 class=\"title\">Comments (—)</h2><div class=\"sort\"><span class=\"pill\">Popular</span><span class=\"pill\">Newest</span></div></header><div class=\"composer\"><span class=\"avatar\"></span><div class=\"compose-input small muted\">Write a comment…</div><span class=\"btn\">Post</span></div><div class=\"empty\"><div class=\"bubble\">◌</div><h3>Be the first to comment</h3><p class=\"small muted\">Share what you think about this post.</p></div><div class=\"attachment small muted\">Add image</div></section></section>",
      "css": ".comments{display:grid;gap:12px;padding:12px;background:#faf8f7;border-radius:16px}.head{display:flex;justify-content:space-between}.sort{display:flex;gap:4px}.composer{background:#fff;border:1px solid #eee;display:flex;align-items:center;gap:8px;padding:8px;border-radius:12px}.empty{background:#fff}.bubble{font-size:20px;color:hsl(336 100% 63%)}"
    },
    {
      "name": "Empty state beside composer",
      "html": "<section class=\"surface mode6\"><section class=\"comments\"><header class=\"head\"><h2 class=\"title\">Comments (—)</h2><div class=\"sort\"><span class=\"pill\">Popular</span><span class=\"pill\">Newest</span></div></header><div class=\"composer\"><span class=\"avatar\"></span><div class=\"compose-input small muted\">Write a comment…</div><span class=\"btn\">Post</span></div><div class=\"empty\"><div class=\"bubble\">◌</div><h3>Be the first to comment</h3><p class=\"small muted\">Share what you think about this post.</p></div><div class=\"attachment small muted\">Add image</div></section></section>",
      "css": ".comments{display:grid;grid-template-columns:1fr 1fr;gap:10px}.head{grid-column:1/-1}.head h2{font-size:14px}.sort{display:flex;gap:4px}.composer{grid-row:2/4;display:flex;align-items:flex-start;flex-direction:column}.composer .btn{align-self:flex-end}.empty{display:grid;grid-template-columns:auto 1fr;align-items:center;text-align:left}.empty h3,.empty p{grid-column:2}.bubble{grid-row:1/3;font-size:20px;color:hsl(336 100% 63%)}"
    },
    {
      "name": "Split actions",
      "html": "<section class=\"surface mode7\"><section class=\"comments\"><header class=\"head\"><h2 class=\"title\">Comments (—)</h2><div class=\"sort\"><span class=\"pill\">Popular</span><span class=\"pill\">Newest</span></div></header><div class=\"composer\"><span class=\"avatar\"></span><div class=\"compose-input small muted\">Write a comment…</div><span class=\"btn\">Post</span></div><div class=\"empty\"><div class=\"bubble\">◌</div><h3>Be the first to comment</h3><p class=\"small muted\">Share what you think about this post.</p></div><div class=\"attachment small muted\">Add image</div></section></section>",
      "css": ".comments{display:grid;grid-template-columns:1fr auto;gap:8px}.head{grid-column:1/-1;display:flex;justify-content:space-between}.sort{display:flex;gap:4px}.composer{grid-column:1;display:flex;gap:8px}.empty{grid-column:2;grid-row:2/4;width:180px;padding:12px}.bubble{font-size:18px;color:hsl(336 100% 63%)}.attachment{grid-column:1}"
    },
    {
      "name": "Centered reading width",
      "html": "<section class=\"surface mode8\"><section class=\"comments\"><header class=\"head\"><h2 class=\"title\">Comments (—)</h2><div class=\"sort\"><span class=\"pill\">Popular</span><span class=\"pill\">Newest</span></div></header><div class=\"composer\"><span class=\"avatar\"></span><div class=\"compose-input small muted\">Write a comment…</div><span class=\"btn\">Post</span></div><div class=\"empty\"><div class=\"bubble\">◌</div><h3>Be the first to comment</h3><p class=\"small muted\">Share what you think about this post.</p></div><div class=\"attachment small muted\">Add image</div></section></section>",
      "css": ".comments{max-width:560px;margin:auto}.head{display:flex;align-items:center;justify-content:space-between}.sort{display:flex;gap:4px}.composer{display:flex;gap:9px;padding:10px;border-bottom:1px solid #eee}.compose-input{background:transparent}.empty{padding:22px}.bubble{font-size:20px;color:hsl(336 100% 63%)}"
    },
    {
      "name": "Compact section rows",
      "html": "<section class=\"surface mode9\"><section class=\"comments\"><header class=\"head\"><h2 class=\"title\">Comments (—)</h2><div class=\"sort\"><span class=\"pill\">Popular</span><span class=\"pill\">Newest</span></div></header><div class=\"composer\"><span class=\"avatar\"></span><div class=\"compose-input small muted\">Write a comment…</div><span class=\"btn\">Post</span></div><div class=\"empty\"><div class=\"bubble\">◌</div><h3>Be the first to comment</h3><p class=\"small muted\">Share what you think about this post.</p></div><div class=\"attachment small muted\">Add image</div></section></section>",
      "css": ".comments{display:grid;gap:7px}.head{display:flex;justify-content:space-between;padding-bottom:8px;border-bottom:1px solid #eee}.sort{display:flex;gap:4px}.composer{display:flex;gap:8px}.empty{display:grid;grid-template-columns:36px 1fr;align-items:center;text-align:left;padding:10px}.empty h3,.empty p{grid-column:2}.bubble{grid-row:1/3;font-size:20px;color:hsl(336 100% 63%)}"
    }
  ]
};
