export default {
  "section": "auth-forgot-modal",
  "title": "Auth modal: request password reset",
  "note": "ForgotPasswordForm source-owned heading, description, Email field, Send reset link action, and Back to Sign in link. Email uses the source neutral placeholder. Three light modal treatments.",
  "frame": {
    "width": 1040,
    "height": 360
  },
  "cols": 2,
  "accent": "hsl(336 100% 63%)",
  "base": "*{box-sizing:border-box}body{margin:0;padding:18px;background:#f7f5f2;color:#28252b;font-family:Inter,system-ui,Arial,sans-serif}.surface{min-height:100%;padding:15px;background:#fff;border:1px solid #ebe8e6;border-radius:18px;box-shadow:0 5px 18px rgba(30,20,25,.04)}h1,h2,h3,p{margin:0}.muted{color:#77737a}.kicker{color:hsl(336 100% 63%);font-size:8px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.title{font-size:16px;line-height:1.15;letter-spacing:-.03em}.small{font-size:8px;line-height:1.4}.pill{display:inline-flex;align-items:center;padding:4px 7px;border-radius:99px;background:#f7edf1;color:#9d3f65;font-size:8px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:28px;padding:0 12px;border-radius:99px;background:hsl(336 100% 63%);color:white;font-size:9px;font-weight:700}.btn.ghost{background:#f5f3f2;color:#4f4a50}.line{height:7px;border-radius:8px;background:#efeded}.input{padding:8px 9px;border:1px solid #e8e5e4;border-radius:8px;font-size:8px;color:#858087}.field{display:grid;gap:4px}.field label{font-size:8px;font-weight:600}.divider{height:1px;background:#eee}.icon{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#f7edf1;color:hsl(336 100% 63%);font-size:18px}.card{padding:13px;border:1px solid #eee;border-radius:16px;background:#fff}.actions{display:flex;gap:7px;flex-wrap:wrap}",
  "variants": [
    {
      "name": "Centered reset dialog",
      "html": "<section class=\"surface mode0\"><section class=\"forgot\"><div class=\"icon\">✉</div><h1 class=\"title\">Reset password</h1><p class=\"small muted\">Enter your email and we’ll send you a link to reset your password.</p><div class=\"field\"><label>Email</label><div class=\"input\">you@example.com</div></div><span class=\"btn\">Send reset link</span><a class=\"small muted\">Back to Sign in</a></section></section>",
      "css": ".forgot{max-width:350px;margin:auto;display:grid;gap:8px;padding:13px}.forgot .icon{margin:auto}.forgot .title,.forgot>p{text-align:center}.forgot .title{font-size:16px}.field{display:grid;gap:4px}.field label{font-size:8px;font-weight:600}.input{padding:8px;border:1px solid #e8e5e4;border-radius:8px;font-size:8px}.forgot .btn{width:100%}.forgot>a{text-align:center}"
    },
    {
      "name": "Split guidance and form",
      "html": "<section class=\"surface mode1\"><section class=\"forgot\"><div class=\"icon\">✉</div><h1 class=\"title\">Reset password</h1><p class=\"small muted\">Enter your email and we’ll send you a link to reset your password.</p><div class=\"field\"><label>Email</label><div class=\"input\">you@example.com</div></div><span class=\"btn\">Send reset link</span><a class=\"small muted\">Back to Sign in</a></section></section>",
      "css": ".forgot{max-width:580px;margin:auto;display:grid;grid-template-columns:140px 1fr;gap:9px;align-items:center;padding:13px}.forgot .icon{grid-row:span 3;justify-self:center}.forgot .title{font-size:15px}.forgot>p{grid-column:2}.field{grid-column:2;display:grid;gap:4px}.field label{font-size:8px}.input{padding:8px;border:1px solid #e8e5e4;border-radius:8px;font-size:8px}.forgot .btn,.forgot>a{grid-column:2}"
    },
    {
      "name": "Compact action panel",
      "html": "<section class=\"surface mode2\"><section class=\"forgot\"><div class=\"icon\">✉</div><h1 class=\"title\">Reset password</h1><p class=\"small muted\">Enter your email and we’ll send you a link to reset your password.</p><div class=\"field\"><label>Email</label><div class=\"input\">you@example.com</div></div><span class=\"btn\">Send reset link</span><a class=\"small muted\">Back to Sign in</a></section></section>",
      "css": ".forgot{max-width:330px;margin:auto;display:grid;grid-template-columns:1fr auto;gap:7px;padding:12px;border-radius:14px;background:#faf8f7}.forgot .icon{grid-column:2;grid-row:1/3}.forgot .title{font-size:14px}.forgot>p{grid-column:1}.field{grid-column:1/-1;display:grid;gap:4px}.field label{font-size:8px}.input{padding:7px;border:1px solid #e8e5e4;border-radius:8px;font-size:8px}.forgot .btn{grid-column:1/-1}.forgot>a{grid-column:1/-1;text-align:center}"
    }
  ]
};
