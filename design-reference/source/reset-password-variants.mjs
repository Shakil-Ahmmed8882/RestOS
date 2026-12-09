export default {
  "section": "reset-password",
  "title": "Reset password: form and success state",
  "note": "ResetPasswordForm supports Set new password and Password reset! states. Both are shown as source states; no token, email, or API values are invented. Three light layouts.",
  "frame": {
    "width": 1040,
    "height": 360
  },
  "cols": 2,
  "accent": "hsl(336 100% 63%)",
  "base": "*{box-sizing:border-box}body{margin:0;padding:18px;background:#f7f5f2;color:#28252b;font-family:Inter,system-ui,Arial,sans-serif}.surface{min-height:100%;padding:15px;background:#fff;border:1px solid #ebe8e6;border-radius:18px;box-shadow:0 5px 18px rgba(30,20,25,.04)}h1,h2,h3,p{margin:0}.muted{color:#77737a}.kicker{color:hsl(336 100% 63%);font-size:8px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.title{font-size:16px;line-height:1.15;letter-spacing:-.03em}.small{font-size:8px;line-height:1.4}.pill{display:inline-flex;align-items:center;padding:4px 7px;border-radius:99px;background:#f7edf1;color:#9d3f65;font-size:8px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:28px;padding:0 12px;border-radius:99px;background:hsl(336 100% 63%);color:white;font-size:9px;font-weight:700}.btn.ghost{background:#f5f3f2;color:#4f4a50}.line{height:7px;border-radius:8px;background:#efeded}.input{padding:8px 9px;border:1px solid #e8e5e4;border-radius:8px;font-size:8px;color:#858087}.field{display:grid;gap:4px}.field label{font-size:8px;font-weight:600}.divider{height:1px;background:#eee}.icon{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#f7edf1;color:hsl(336 100% 63%);font-size:18px}.card{padding:13px;border:1px solid #eee;border-radius:16px;background:#fff}.actions{display:flex;gap:7px;flex-wrap:wrap}",
  "variants": [
    {
      "name": "Form with success state",
      "html": "<section class=\"surface mode0\"><section class=\"reset\"><div class=\"form-state\"><div class=\"kicker\">Account security</div><h1 class=\"title\">Set new password</h1><p class=\"small muted\">Enter a new password to secure your account.</p><div class=\"field\"><label>New password</label><div class=\"input\">••••••••</div></div><div class=\"field\"><label>Confirm password</label><div class=\"input\">••••••••</div></div><span class=\"btn\">Reset password</span></div><div class=\"success-state\"><div class=\"icon\">✓</div><h2 class=\"title\">Password reset!</h2><p class=\"small muted\">Your password has been successfully reset. You can now sign in with your new password.</p></div></section></section>",
      "css": ".reset{max-width:650px;margin:auto;display:grid;grid-template-columns:1fr 170px;gap:12px;align-items:center}.form-state{display:grid;gap:8px}.form-state .title{font-size:16px}.field{display:grid;gap:4px}.field label{font-size:8px;font-weight:600}.input{padding:8px;border:1px solid #e8e5e4;border-radius:8px;font-size:8px;color:#858087}.success-state{display:grid;justify-items:center;gap:8px;text-align:center;padding:12px;background:#faf8f7;border-radius:14px}.success-state .title{font-size:12px}"
    },
    {
      "name": "Stacked responsive states",
      "html": "<section class=\"surface mode1\"><section class=\"reset\"><div class=\"form-state\"><div class=\"kicker\">Account security</div><h1 class=\"title\">Set new password</h1><p class=\"small muted\">Enter a new password to secure your account.</p><div class=\"field\"><label>New password</label><div class=\"input\">••••••••</div></div><div class=\"field\"><label>Confirm password</label><div class=\"input\">••••••••</div></div><span class=\"btn\">Reset password</span></div><div class=\"success-state\"><div class=\"icon\">✓</div><h2 class=\"title\">Password reset!</h2><p class=\"small muted\">Your password has been successfully reset. You can now sign in with your new password.</p></div></section></section>",
      "css": ".reset{max-width:400px;margin:auto;display:grid;gap:10px}.form-state{display:grid;gap:7px;padding:12px;border:1px solid #eee;border-radius:14px}.form-state .title{font-size:14px}.success-state{display:grid;grid-template-columns:36px 1fr;gap:7px;align-items:center;padding:10px;background:#faf8f7;border-radius:12px}.success-state .icon{grid-row:span 2}.success-state .title{font-size:11px}.field{display:grid;gap:4px}.field label{font-size:8px}.input{padding:7px;border:1px solid #eee;border-radius:7px;font-size:8px}"
    },
    {
      "name": "Two-column recovery card",
      "html": "<section class=\"surface mode2\"><section class=\"reset\"><div class=\"form-state\"><div class=\"kicker\">Account security</div><h1 class=\"title\">Set new password</h1><p class=\"small muted\">Enter a new password to secure your account.</p><div class=\"field\"><label>New password</label><div class=\"input\">••••••••</div></div><div class=\"field\"><label>Confirm password</label><div class=\"input\">••••••••</div></div><span class=\"btn\">Reset password</span></div><div class=\"success-state\"><div class=\"icon\">✓</div><h2 class=\"title\">Password reset!</h2><p class=\"small muted\">Your password has been successfully reset. You can now sign in with your new password.</p></div></section></section>",
      "css": ".reset{display:grid;grid-template-columns:1.2fr .8fr;gap:8px;max-width:630px;margin:auto}.form-state{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:12px;background:#faf8f7;border-radius:14px}.form-state>.kicker,.form-state>.title,.form-state>p,.form-state>.btn{grid-column:1/-1}.form-state .title{font-size:14px}.field{display:grid;gap:4px}.field label{font-size:8px}.input{padding:7px;border:1px solid #eee;border-radius:7px;font-size:8px}.success-state{display:grid;justify-items:center;gap:7px;padding:12px;text-align:center}.success-state .title{font-size:12px}"
    }
  ]
};
