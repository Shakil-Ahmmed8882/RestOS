export default {
  "section": "auth-reset-success-modal",
  "title": "Auth modal: reset link sent",
  "note": "SuccessAuthModal source-owned success copy, spam/junk tip, 10-minute expiry, and Check your email action. Email remains a neutral placeholder. Three light variants.",
  "frame": {
    "width": 1040,
    "height": 330
  },
  "cols": 2,
  "accent": "hsl(336 100% 63%)",
  "base": "*{box-sizing:border-box}body{margin:0;padding:18px;background:#f7f5f2;color:#28252b;font-family:Inter,system-ui,Arial,sans-serif}.surface{min-height:100%;padding:15px;background:#fff;border:1px solid #ebe8e6;border-radius:18px;box-shadow:0 5px 18px rgba(30,20,25,.04)}h1,h2,h3,p{margin:0}.muted{color:#77737a}.kicker{color:hsl(336 100% 63%);font-size:8px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.title{font-size:16px;line-height:1.15;letter-spacing:-.03em}.small{font-size:8px;line-height:1.4}.pill{display:inline-flex;align-items:center;padding:4px 7px;border-radius:99px;background:#f7edf1;color:#9d3f65;font-size:8px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:28px;padding:0 12px;border-radius:99px;background:hsl(336 100% 63%);color:white;font-size:9px;font-weight:700}.btn.ghost{background:#f5f3f2;color:#4f4a50}.line{height:7px;border-radius:8px;background:#efeded}.input{padding:8px 9px;border:1px solid #e8e5e4;border-radius:8px;font-size:8px;color:#858087}.field{display:grid;gap:4px}.field label{font-size:8px;font-weight:600}.divider{height:1px;background:#eee}.icon{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#f7edf1;color:hsl(336 100% 63%);font-size:18px}.card{padding:13px;border:1px solid #eee;border-radius:16px;background:#fff}.actions{display:flex;gap:7px;flex-wrap:wrap}",
  "variants": [
    {
      "name": "Centered confirmation",
      "html": "<section class=\"surface mode0\"><section class=\"success-modal\"><div class=\"icon\">✓</div><div class=\"copy\"><h1 class=\"title\">Check your email</h1><p>We’ve sent a password reset link to <b>—</b></p></div><div class=\"tip\"><b>💡 Pro tip:</b><p>If you don’t see the email, please check your spam or junk folder. Sometimes reset emails end up there!</p></div><p class=\"expire small muted\">The link will expire in 10 minutes for security reasons.</p><span class=\"btn\">Check your email</span></section></section>",
      "css": ".success-modal{max-width:360px;margin:auto;display:grid;justify-items:center;gap:9px;padding:15px;text-align:center}.success-modal .icon{width:45px;height:45px;background:#eaf8ee;color:#249254;font-size:24px}.copy{display:grid;gap:5px}.copy h1{font-size:16px}.copy p{font-size:8px;color:#777}.tip{width:100%;padding:9px;text-align:left;background:#effaf1;border-radius:10px;font-size:8px;color:#2e7145}.tip p{margin-top:4px;line-height:1.4}.success-modal .btn{width:100%}"
    },
    {
      "name": "Guidance rail beside message",
      "html": "<section class=\"surface mode1\"><section class=\"success-modal\"><div class=\"icon\">✓</div><div class=\"copy\"><h1 class=\"title\">Check your email</h1><p>We’ve sent a password reset link to <b>—</b></p></div><div class=\"tip\"><b>💡 Pro tip:</b><p>If you don’t see the email, please check your spam or junk folder. Sometimes reset emails end up there!</p></div><p class=\"expire small muted\">The link will expire in 10 minutes for security reasons.</p><span class=\"btn\">Check your email</span></section></section>",
      "css": ".success-modal{max-width:590px;margin:auto;display:grid;grid-template-columns:140px 1fr;gap:8px;align-items:center;padding:14px}.success-modal .icon{grid-row:1/3;justify-self:center;width:48px;height:48px;background:#eaf8ee;color:#249254;font-size:24px}.copy{display:grid;gap:5px}.copy h1{font-size:15px}.copy p{font-size:8px;color:#777}.tip{grid-column:2;padding:8px;background:#effaf1;border-radius:9px;font-size:8px;color:#2e7145}.tip p{margin-top:4px}.expire{grid-column:2}.success-modal .btn{grid-column:2}"
    },
    {
      "name": "Compact success banner",
      "html": "<section class=\"surface mode2\"><section class=\"success-modal\"><div class=\"icon\">✓</div><div class=\"copy\"><h1 class=\"title\">Check your email</h1><p>We’ve sent a password reset link to <b>—</b></p></div><div class=\"tip\"><b>💡 Pro tip:</b><p>If you don’t see the email, please check your spam or junk folder. Sometimes reset emails end up there!</p></div><p class=\"expire small muted\">The link will expire in 10 minutes for security reasons.</p><span class=\"btn\">Check your email</span></section></section>",
      "css": ".success-modal{display:grid;grid-template-columns:35px 1fr auto;gap:8px;align-items:center;padding:10px;border:1px solid #e4efe6;border-radius:12px}.success-modal .icon{grid-row:1/3;width:32px;height:32px;background:#eaf8ee;color:#249254}.copy h1{font-size:12px}.copy p{font-size:7px;color:#777}.tip{grid-column:2;padding:6px;background:#effaf1;border-radius:8px;font-size:7px;color:#2e7145}.tip p{margin-top:3px}.expire{grid-column:2}.success-modal .btn{grid-column:3;grid-row:1/4;white-space:nowrap}"
    }
  ]
};
