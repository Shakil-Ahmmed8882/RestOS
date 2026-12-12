# 01 — chat-final-icon: variant 1 "Solid pink · happy"

Locked 2026-12-10. Pixel target: `reference/chat-final-icon-1.png` (480×420). Source: `source/chat-final-icon-variants.mjs` → variant 1.
Owner's words: "Fixy happy on SOLID pink (the only accent). Mirrors the Help Tag pick. Glyph locked, disc swappable."

## Where it goes
TODO(agent): exact files to create/edit in the app, and files that must not be touched.

## Content
TODO(agent): where every text, number, image and link comes from (real project data only; the demo copy is a stand-in).

## Behaviour and states
TODO(agent): hover, focus, active, empty/loading, motion. Write "none" if static.

## Responsive
TODO(agent): what changes at tablet and mobile.

## Acceptance
- [ ] Matches `reference/chat-final-icon-1.png` side by side at 480px (spacing, sizes, colours within ±2px).
- [ ] Uses the project's tokens from `brand.md`, not new hard-coded colours where a token exists.
- [ ] Typecheck and lint pass.

<!-- exact -->
## Exact markup and CSS (from the source, translate to the project's stack)

```html
<div style="width:480px;height:420px;background:#0f0f0f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px"><div><span style="position:relative;display:inline-flex;width:190px;height:190px;border-radius:50%;padding:0px;box-shadow:0 12px 36px rgba(255,92,157,0.38),0 4px 12px rgba(0,0,0,.5);flex:none"><span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:#ff5c9d;overflow:hidden"><span style="display:flex;width:137px;height:137px"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 4C6.5 4 3 8 3 13.2 3 18 6 21 12 21s9-3 9-7.8C21 8 17.5 4 12 4z" fill="#fff"/><path d="M7 13.6q1.8-2.6 3.6 0M13.4 13.6q1.8-2.6 3.6 0" fill="none" stroke="#14161a" stroke-width="1.7" stroke-linecap="round"/><path d="M9.8 15.6h4.4a2.2 2.2 0 0 1-4.4 0z" fill="#e0113f"/></svg>
</span></span></span></div><div style="display:flex;align-items:flex-end;gap:22px"><span style="position:relative;display:inline-flex;width:96px;height:96px;border-radius:50%;padding:0px;box-shadow:0 12px 36px rgba(255,92,157,0.38),0 4px 12px rgba(0,0,0,.5);flex:none"><span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:#ff5c9d;overflow:hidden"><span style="display:flex;width:69px;height:69px"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 4C6.5 4 3 8 3 13.2 3 18 6 21 12 21s9-3 9-7.8C21 8 17.5 4 12 4z" fill="#fff"/><path d="M7 13.6q1.8-2.6 3.6 0M13.4 13.6q1.8-2.6 3.6 0" fill="none" stroke="#14161a" stroke-width="1.7" stroke-linecap="round"/><path d="M9.8 15.6h4.4a2.2 2.2 0 0 1-4.4 0z" fill="#e0113f"/></svg>
</span></span></span><span style="position:relative;display:inline-flex;width:64px;height:64px;border-radius:50%;padding:0px;box-shadow:0 12px 36px rgba(255,92,157,0.38),0 4px 12px rgba(0,0,0,.5);flex:none"><span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:#ff5c9d;overflow:hidden"><span style="display:flex;width:46px;height:46px"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 4C6.5 4 3 8 3 13.2 3 18 6 21 12 21s9-3 9-7.8C21 8 17.5 4 12 4z" fill="#fff"/><path d="M7 13.6q1.8-2.6 3.6 0M13.4 13.6q1.8-2.6 3.6 0" fill="none" stroke="#14161a" stroke-width="1.7" stroke-linecap="round"/><path d="M9.8 15.6h4.4a2.2 2.2 0 0 1-4.4 0z" fill="#e0113f"/></svg>
</span></span><b style="position:absolute;top:-4px;right:-4px;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:#ff5c9d;color:#fff;font:600 10.5px Geist;display:inline-flex;align-items:center;justify-content:center;border:2px solid #0f0f0f;z-index:2">2</b></span><span style="position:relative;display:inline-flex;width:40px;height:40px;border-radius:50%;padding:0px;box-shadow:0 12px 36px rgba(255,92,157,0.38),0 4px 12px rgba(0,0,0,.5);flex:none"><span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:#ff5c9d;overflow:hidden"><span style="display:flex;width:29px;height:29px"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 4C6.5 4 3 8 3 13.2 3 18 6 21 12 21s9-3 9-7.8C21 8 17.5 4 12 4z" fill="#fff"/><path d="M7 13.6q1.8-2.6 3.6 0M13.4 13.6q1.8-2.6 3.6 0" fill="none" stroke="#14161a" stroke-width="1.7" stroke-linecap="round"/><path d="M9.8 15.6h4.4a2.2 2.2 0 0 1-4.4 0z" fill="#e0113f"/></svg>
</span></span></span><span style="position:relative;display:inline-flex;width:28px;height:28px;border-radius:50%;padding:0px;box-shadow:0 12px 36px rgba(255,92,157,0.38),0 4px 12px rgba(0,0,0,.5);flex:none"><span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:#ff5c9d;overflow:hidden"><span style="display:flex;width:20px;height:20px"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 4C6.5 4 3 8 3 13.2 3 18 6 21 12 21s9-3 9-7.8C21 8 17.5 4 12 4z" fill="#fff"/><path d="M7 13.6q1.8-2.6 3.6 0M13.4 13.6q1.8-2.6 3.6 0" fill="none" stroke="#14161a" stroke-width="1.7" stroke-linecap="round"/><path d="M9.8 15.6h4.4a2.2 2.2 0 0 1-4.4 0z" fill="#e0113f"/></svg>
</span></span></span><span style="position:relative;display:inline-flex;width:56px;height:56px;border-radius:50%;padding:0px;box-shadow:0 12px 36px rgba(255,92,157,0.38),0 4px 12px rgba(0,0,0,.5);flex:none"><span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:#ff5c9d;overflow:hidden"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></span></span></div><div style="display:flex;gap:14px"><div style="padding:12px 16px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.05)"><span style="position:relative;display:inline-flex;width:48px;height:48px;border-radius:50%;padding:0px;box-shadow:0 12px 36px rgba(255,92,157,0.38),0 4px 12px rgba(0,0,0,.5);flex:none"><span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:#ff5c9d;overflow:hidden"><span style="display:flex;width:35px;height:35px"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 4C6.5 4 3 8 3 13.2 3 18 6 21 12 21s9-3 9-7.8C21 8 17.5 4 12 4z" fill="#fff"/><path d="M7 13.6q1.8-2.6 3.6 0M13.4 13.6q1.8-2.6 3.6 0" fill="none" stroke="#14161a" stroke-width="1.7" stroke-linecap="round"/><path d="M9.8 15.6h4.4a2.2 2.2 0 0 1-4.4 0z" fill="#e0113f"/></svg>
</span></span></span></div><div style="padding:12px 16px;border-radius:12px;background:#f4f4f5"><span style="position:relative;display:inline-flex;width:48px;height:48px;border-radius:50%;padding:0px;box-shadow:0 12px 36px rgba(255,92,157,0.38),0 4px 12px rgba(0,0,0,.5);flex:none"><span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:#ff5c9d;overflow:hidden"><span style="display:flex;width:35px;height:35px"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 4C6.5 4 3 8 3 13.2 3 18 6 21 12 21s9-3 9-7.8C21 8 17.5 4 12 4z" fill="#fff"/><path d="M7 13.6q1.8-2.6 3.6 0M13.4 13.6q1.8-2.6 3.6 0" fill="none" stroke="#14161a" stroke-width="1.7" stroke-linecap="round"/><path d="M9.8 15.6h4.4a2.2 2.2 0 0 1-4.4 0z" fill="#e0113f"/></svg>
</span></span></span></div></div></div>
```

```css
/* shared */
*{box-sizing:border-box;margin:0}body{background:#0f0f0f;color:#f5f5f5;font-family:Geist,sans-serif;font-size:14px;line-height:1.45;overflow:hidden}
  b{font-weight:600}.dim{color:#a0a0a0}.mono{font-family:Geist Mono,monospace;letter-spacing:.06em;text-transform:uppercase}
  .app{display:flex;width:1440px;height:900px;position:relative;background:#0f0f0f}
  .sd{width:260px;flex:none;border-right:1px solid rgba(255,255,255,.05);padding:20px 14px;background:#141414}
  .sd .br{display:flex;align-items:center;gap:10px;font-weight:700;font-size:16px;padding:4px 8px 18px}
  .ni{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:10px;color:#a0a0a0;font-weight:500;margin-top:2px}.ni.on{background:rgba(255,255,255,.07);color:#f5f5f5}
  .ni b.u{margin-left:auto;min-width:18px;height:18px;border-radius:9px;background:#ff5c9d;color:#fff;font-size:10.5px;display:inline-flex;align-items:center;justify-content:center}
  .mn{flex:1;display:flex;flex-direction:column;min-width:0}.tb{height:64px;flex:none;display:flex;align-items:center;gap:16px;padding:0 28px;border-bottom:1px solid rgba(255,255,255,.05)}
  .srch{margin-left:auto;width:260px;height:38px;border-radius:12px;background:rgba(255,255,255,.07);color:#a0a0a0;display:flex;align-items:center;padding:0 14px;gap:8px}.avd{width:34px;height:34px;border-radius:50%;background:#ff5c9d}
  .pg{position:relative;flex:1;display:flex;min-height:0}.cd{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:20px}
  .pn{position:relative;overflow:hidden;border-radius:18px;display:flex;flex-direction:column;box-shadow:0 30px 80px rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.05)}
  .w{position:absolute;right:28px;bottom:28px;display:flex;flex-direction:column;align-items:flex-end;gap:14px}
  .cl{position:absolute;right:450px;bottom:30px;display:flex;align-items:center;gap:12px}
  .abn,.ibn{width:30px;height:30px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,.07);color:#a0a0a0;flex:none;box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 2px 6px rgba(0,0,0,.3)}
  .sbn{width:34px;height:34px;border-radius:50%;background:#ff5c9d;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex:none;box-shadow:0 2px 8px rgba(0,0,0,.35)}
  .inp{display:flex;align-items:center;gap:10px;padding:0 8px 0 16px;border-radius:99px;color:#a0a0a0;background:rgba(255,255,255,.07)}
  .chp{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:99px;background:rgba(255,255,255,.07);color:#f5f5f5;font-size:12px;font-weight:500;white-space:nowrap;box-shadow:0 1px 0 rgba(255,255,255,.06) inset}
  .ms{flex:1;overflow:hidden;padding:20px 24px;display:flex;flex-direction:column;gap:12px}
  .m{max-width:72%;display:flex;flex-direction:column;gap:4px}.m span{padding:11px 14px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.05);font-size:14px;line-height:1.45}.m i{font:400 10px Geist Mono;color:#a0a0a0;font-style:normal}
  .m.me{align-self:flex-end;align-items:flex-end}.m.me span{background:#ff5c9d;color:#fff;border-color:transparent}
  .cv{display:flex;gap:12px;padding:12px;border-radius:12px;align-items:flex-start}.cv.on{background:rgba(255,255,255,.07)}.cv b{font-size:13.5px}.cv small{display:block;color:#a0a0a0;font-size:12px;margin-top:2px}
  .cv .tm{margin-left:auto;font:400 10px Geist Mono;color:#a0a0a0}.btn{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px 14px;border-radius:12px;font-weight:600;font-size:13px;background:#ff5c9d;color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.3)}.btn.g{background:rgba(255,255,255,.07);color:#f5f5f5}
/* this variant */

```

Fonts: https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap
