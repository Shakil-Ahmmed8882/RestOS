// Shared chat kit for the per-project chat variation rounds (Help Tag, REST-OS). Structure = what the owner locked in FixMate/CAS:
// popup = borderless glass + floating input; page = inbox + thread (accent header) + context drawer; icon = Fixy glyph on a swappable disc.
// A project only supplies a theme object T (tokens, nav, copy, disc list). Copy is placeholder; vocabulary is the project's own.
import fs from 'node:fs';

const glyph = (name, mode, pri) => {
  let s = fs.readFileSync(new URL(`../assets/fixy/fixy-${name}-${mode}.svg`, import.meta.url), 'utf8').replace('width="96" height="96"', 'width="100%" height="100%"');
  if (mode === 'on-light') s = s.replaceAll('#2f6fed', pri);
  return s;
};
const P = {
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', send: '<path d="M4 12l16-8-6 16-3-7z"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', dots: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  clip: '<path d="M20 11l-8.5 8.5a5 5 0 01-7-7L13 4a3.3 3.3 0 014.7 4.7L9.5 17a1.7 1.7 0 01-2.4-2.4L14 7.7"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>', link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
};
export const ic = (n, s = 16) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none">${P[n]}</svg>`;

export function makeKit(T) {
  const sk = (w, h = 9, o = .3) => `<i style="display:block;width:${w}%;height:${h}px;border-radius:6px;background:${T.sk};opacity:${o};margin:6px 0"></i>`;
  const pl = (t, c) => `<span style="display:inline-block;padding:3px 9px;border-radius:99px;font:600 10.5px ${T.mono};color:${c};background:${c}22;white-space:nowrap">${t}</span>`;
  const X = (c, s) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="${c}" stroke-width="2.8" stroke-linecap="round">${P.x}</svg>`;

  // disc: T.discs[n] = {name,bg,m,mode,ring,glow,ink}
  const LG = (n, s = 56, { open = false, badge = false, flat = false, m } = {}) => {
    const c = T.discs[n], mode = c.mode || 'on-color', pad = c.ring ? Math.max(2, Math.round(s * .05)) : 0;
    const inner = Math.round((s - pad * 2) * .72);
    const g = open ? X(c.ink || '#fff', Math.round(s * .42)) : `<span style="display:flex;width:${inner}px;height:${inner}px">${glyph(m || c.m, mode, c.glyphColor || T.pri)}</span>`;
    const sh = flat ? 'none' : (c.glow || '0 14px 36px rgba(0,0,0,.55)');
    const b = badge && !open ? `<b style="position:absolute;top:-4px;right:-4px;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:${T.badge};color:#fff;font:600 10.5px ${T.font};display:inline-flex;align-items:center;justify-content:center;border:2px solid ${T.bg};z-index:2">2</b>` : '';
    return `<span style="position:relative;display:inline-flex;width:${s}px;height:${s}px;border-radius:50%;padding:${pad}px;${c.ring ? `background:${c.ring};` : ''}box-shadow:${sh};flex:none"><span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:${c.bg};overflow:hidden">${g}</span>${b}</span>`;
  };
  const av = (s = 30, m = T.mascot, n = T.avatar) => LG(n, s, { flat: true, m });

  const css = `*{box-sizing:border-box;margin:0}body{background:${T.bg};color:${T.ink};font-family:${T.font},sans-serif;font-size:14px;line-height:1.45;overflow:hidden}
  b{font-weight:600}.dim{color:${T.dim}}.mono{font-family:${T.mono},monospace;letter-spacing:.06em;text-transform:uppercase}
  .app{display:flex;width:1440px;height:900px;position:relative;background:${T.bg}}
  .sd{width:260px;flex:none;border-right:1px solid ${T.line};padding:20px 14px;background:${T.side}}
  .sd .br{display:flex;align-items:center;gap:10px;font-weight:700;font-size:16px;padding:4px 8px 18px}
  .ni{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:10px;color:${T.dim};font-weight:500;margin-top:2px}.ni.on{background:${T.active};color:${T.ink}}
  .ni b.u{margin-left:auto;min-width:18px;height:18px;border-radius:9px;background:${T.badge};color:#fff;font-size:10.5px;display:inline-flex;align-items:center;justify-content:center}
  .mn{flex:1;display:flex;flex-direction:column;min-width:0}.tb{height:64px;flex:none;display:flex;align-items:center;gap:16px;padding:0 28px;border-bottom:1px solid ${T.line}}
  .srch{margin-left:auto;width:260px;height:38px;border-radius:12px;background:${T.card2};color:${T.dim};display:flex;align-items:center;padding:0 14px;gap:8px}.avd{width:34px;height:34px;border-radius:50%;background:${T.userAv}}
  .pg{position:relative;flex:1;display:flex;min-height:0}.cd{background:${T.card};border:1px solid ${T.line};border-radius:${T.rad}px;padding:20px}
  .pn{position:relative;overflow:hidden;border-radius:18px;display:flex;flex-direction:column;box-shadow:0 30px 80px rgba(0,0,0,.5);border:1px solid ${T.line}}
  .w{position:absolute;right:28px;bottom:28px;display:flex;flex-direction:column;align-items:flex-end;gap:14px}
  .cl{position:absolute;right:450px;bottom:30px;display:flex;align-items:center;gap:12px}
  .abn,.ibn{width:30px;height:30px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;background:${T.card2};color:${T.dim};flex:none;box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 2px 6px rgba(0,0,0,.3)}
  .sbn{width:34px;height:34px;border-radius:50%;background:${T.pri};color:${T.priInk};display:inline-flex;align-items:center;justify-content:center;flex:none;box-shadow:0 2px 8px rgba(0,0,0,.35)}
  .inp{display:flex;align-items:center;gap:10px;padding:0 8px 0 16px;border-radius:99px;color:${T.dim};background:${T.card2}}
  .chp{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:99px;background:${T.card2};color:${T.ink};font-size:12px;font-weight:500;white-space:nowrap;box-shadow:0 1px 0 rgba(255,255,255,.06) inset}
  .ms{flex:1;overflow:hidden;padding:20px 24px;display:flex;flex-direction:column;gap:12px}
  .m{max-width:72%;display:flex;flex-direction:column;gap:4px}.m span{padding:11px 14px;border-radius:14px;background:${T.card2};border:1px solid ${T.line};font-size:14px;line-height:1.45}.m i{font:400 10px ${T.mono};color:${T.dim};font-style:normal}
  .m.me{align-self:flex-end;align-items:flex-end}.m.me span{background:${T.meBg};color:${T.meInk};border-color:transparent}
  .cv{display:flex;gap:12px;padding:12px;border-radius:12px;align-items:flex-start}.cv.on{background:${T.active}}.cv b{font-size:13.5px}.cv small{display:block;color:${T.dim};font-size:12px;margin-top:2px}
  .cv .tm{margin-left:auto;font:400 10px ${T.mono};color:${T.dim}}.btn{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px 14px;border-radius:12px;font-weight:600;font-size:13px;background:${T.pri};color:${T.priInk};box-shadow:0 2px 8px rgba(0,0,0,.3)}.btn.g{background:${T.card2};color:${T.ink}}`;

  const MSG = T.msgs;
  const msgs = (list = MSG, seen = false) => `<div class="ms">${list.map(([r, t, tm]) => `<div class="m ${r === 'me' ? 'me' : ''}"><span>${t}</span><i>${tm}${seen && r === 'me' ? ' · Seen' : ''}</i></div>`).join('')}</div>`;
  const cin = (ph = T.ph) => `<div style="padding:12px 24px 18px;border-top:1px solid ${T.line};display:flex;align-items:center;gap:10px"><span class="ibn">${ic('clip', 16)}</span><div class="inp" style="flex:1;height:44px">${ph}</div><span class="sbn">${ic('send', 15)}</span></div>`;
  const chip = (t, i = 'bolt') => `<span class="chp">${ic(i, 13)}${t}</span>`;
  const MA = [T.mascot, T.mascot, T.mascot, T.mascot];
  const cv = (i, on) => { const [t, p, tm, tag] = T.convs[i]; return `<div class="cv ${on ? 'on' : ''}">${av(40, MA[i % 4])}<div style="flex:1;min-width:0"><div style="display:flex"><b>${t}</b><span class="tm">${tm}</span></div><small>${p}</small>${tag ? `<div style="margin-top:6px">${pl(tag[0], tag[1])}</div>` : ''}</div></div>`; };
  const convs = (on = 0) => T.convs.map((_, i) => cv(i, i === on)).join('');

  const nav = (act) => T.nav.map(([n, k]) => `<div class="ni ${n === act ? 'on' : ''}"><span style="width:18px;text-align:center;color:${n === act ? T.pri : T.dim}">${k}</span>${n}${n === 'Chat' ? '<b class="u">2</b>' : ''}</div>`).join('');
  const shell = (act, title, inner) => `<div class="app"><aside class="sd"><div class="br">${T.brand}</div>${nav(act)}</aside><div class="mn"><header class="tb"><b style="font-size:18px">${title}</b><span class="srch">${ic('search', 15)}Search</span><span class="avd"></span></header><div class="pg">${inner}</div></div></div>`;
  const dash = () => T.backdropImg ? `<div class="app"><img src="${T.backdropImg}" style="width:1440px;height:900px;display:block"/></div>` : shell('Overview', 'Overview', `<div style="flex:1;padding:28px 32px;display:flex;flex-direction:column;gap:20px;overflow:hidden"><div class="cd" style="padding:28px;background:${T.hero}"><div class="mono dim" style="font-size:10px">Welcome back</div><b style="font-size:34px;letter-spacing:-.03em;display:block;margin:6px 0 8px">Your name</b>${sk(46, 10, .2)}${sk(36, 10, .15)}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${T.stats.map((s) => `<div class="cd"><span class="mono dim" style="font-size:10px">${s}</span>${sk(30, 26, .3)}</div>`).join('')}</div><div style="display:grid;grid-template-columns:1.4fr 1fr;gap:16px"><div class="cd" style="height:230px"><b>${T.listTitle}</b>${sk(70, 12, .22)}${sk(55, 12, .22)}${sk(64, 12, .22)}</div><div class="cd" style="height:230px"><b>${T.sideTitle}</b>${sk(60, 12, .22)}${sk(48, 12, .22)}</div></div></div>`);

  const hd = (sub = '', m = T.mascot, st = '') => `<div style="display:flex;align-items:center;gap:10px;padding:16px 18px;${st}">${av(30, m)}<div style="flex:1"><b style="font-size:15px">Fixy</b>${sub ? `<div class="dim" style="font-size:11.5px;margin-top:1px">${sub}</div>` : ''}</div><span class="abn">${ic('x', 15)}</span></div>`;
  const lines = (list = MSG.slice(1), role = false, rule = false) => `<div class="ms" style="padding:6px 18px;gap:0">${list.map(([r, t, tm]) => `<div style="margin-bottom:14px;font-size:14px;line-height:1.5;color:${r === 'me' ? T.dim : T.ink};${rule ? `padding-left:12px;border-left:2px solid ${r === 'me' ? T.line : T.pri}` : ''}"><div class="mono" style="font-size:9.5px;margin-bottom:3px;color:${r === 'me' ? T.dim : T.pri}">${r === 'me' ? 'You' : 'Fixy'}${role ? ` · ${tm}` : ''}</div>${t}</div>`).join('')}</div>`;
  const fin = (ph = T.ph, pad = '0 14px 16px') => `<div style="padding:${pad}"><div class="inp" style="height:48px;box-shadow:0 10px 30px rgba(0,0,0,.35)">${ph}<span class="sbn" style="margin-left:auto">${ic('send', 14)}</span></div></div>`;
  const blob = (c, x, y, w = 220) => `<i style="position:absolute;${x};${y};width:${w}px;height:${w}px;border-radius:50%;background:${c};filter:blur(50px);pointer-events:none"></i>`;
  const tint = (a = '44') => blob(`${T.pri}${a}`, 'left:-60px', 'top:-60px') + blob(`${T.pri}${a}`, 'right:-80px', 'bottom:20px', 200);
  const glass = (inner, st = '', w = 380, h = 560, g = '') => `<div class="pn" style="width:${w}px;height:${h}px;background:${T.glass};backdrop-filter:blur(26px) saturate(1.3);${st}">${g}<div style="position:relative;display:flex;flex-direction:column;height:100%">${inner}</div></div>`;
  const host = (n, panel) => dash() + `<div class="cl"><span class="mono dim" style="font-size:10px">Closed state →</span>${LG(n, 56, { badge: true })}</div><div class="w">${panel}${LG(n, 56, { open: true })}</div>`;
  const ctxChip = `<div style="margin:0 14px 10px;padding:9px 12px;border-radius:12px;border:1px solid ${T.line};background:${T.card2};display:flex;align-items:center;gap:10px;font-size:12.5px"><span class="mono dim" style="font-size:9.5px">${T.ctx.eyebrow}</span><b style="flex:1;font-weight:500">${T.ctx.title}</b>${pl(T.status[0], T.status[1])}</div>`;

  // ---- page parts
  const col = (w, inner, st = '') => `<div style="width:${w};flex:none;border-right:1px solid ${T.line};${st}">${inner}</div>`;
  const search = `<div style="padding:0 16px 8px"><div class="inp" style="border-radius:10px;height:38px;gap:8px;padding:0 12px">${ic('search', 15)}Search conversations</div></div>`;
  const inboxHead = `<div style="padding:18px 16px 8px;display:flex;align-items:center"><b style="font-size:18px;flex:1">Chat</b><span class="abn">${ic('plus', 15)}</span></div>`;
  const inbox = (inner = search + `<div style="padding:4px 8px">${convs(0)}</div>`) => col('340px', inboxHead + inner);
  const th = (st = '', sub = T.sub) => `<div style="position:relative;display:flex;align-items:center;gap:12px;padding:16px 24px;border-bottom:1px solid ${T.line};${st}">${av(42, T.mascot)}<div style="flex:1"><b style="font-size:16px">Fixy</b><div style="font-size:12.5px;margin-top:2px;opacity:.8">${sub}</div></div>${pl(T.status[0], T.status[1])}<span class="abn">${ic('dots', 15)}</span></div>`;
  const thread = (head = th(`background:${T.heads[0]}`), body = msgs(), foot = cin(), st = '') => `<div style="flex:1;display:flex;flex-direction:column;min-width:0;${st}">${head}<div style="flex:1;display:flex;flex-direction:column;min-height:0">${body}</div>${foot}</div>`;
  const rec = (rows) => rows.map(([k, v]) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid ${T.line};font-size:13px"><span class="dim">${k}</span>${v}</div>`).join('');
  const drawer = () => `<div style="width:290px;flex:none;border-left:1px solid ${T.line};padding:22px"><div class="mono dim" style="font-size:10px;margin-bottom:12px">${T.ctx.eyebrow}</div><b style="font-size:16px">${T.ctx.title}</b>${rec(T.ctx.rows)}<div style="display:grid;gap:8px;margin-top:18px">${T.ctx.actions.map((a, i) => `<span class="btn ${i ? 'g' : ''}">${a}</span>`).join('')}</div></div>`;
  const pg = (b) => shell('Chat', 'Chat', b);

  const specBase = { fonts: T.fontsUrl, accent: T.pri, wait: 8000, sheetBg: '#000', base: css };

  const icon = {
    ...specBase, section: 'chat-icon', title: `${T.name} chat icon: Fixy on ${T.name} colours`, note: T.iconNote, frame: { width: 480, height: 420 }, cols: 3,
    variants: Array.from({ length: 12 }, (_, i) => i + 1).map((n) => ({
      name: T.discs[n].name,
      html: `<div style="width:480px;height:420px;background:${T.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px"><div>${LG(n, 190)}</div><div style="display:flex;align-items:flex-end;gap:22px">${LG(n, 96)}${LG(n, 64, { badge: true })}${LG(n, 40)}${LG(n, 28)}${LG(n, 56, { open: true })}</div><div style="display:flex;gap:14px"><div style="padding:12px 16px;border-radius:12px;background:${T.card};border:1px solid ${T.line}">${LG(n, 48)}</div><div style="padding:12px 16px;border-radius:12px;background:#f4f4f5">${LG(n, 48)}</div></div></div>`,
    })),
  };

  const popup = {
    ...specBase, section: 'chat-popup', title: `${T.name} chat popup: borderless glass pick, 12 variations`, note: T.popupNote, frame: { width: 1440, height: 900 }, cols: 2,
    variants: [
      ['Baseline: glass, floating input', 1, glass(hd() + lines() + fin())],
      ['Wider 440, role + time labels', 2, glass(hd('Online') + lines(MSG.slice(1), true) + fin(), '', 440)],
      ['Tall 420×640 + suggestion chips', 3, glass(hd() + lines() + `<div style="padding:0 14px 10px;display:flex;gap:7px;flex-wrap:wrap">${T.chips.map((c) => chip(c)).join('')}</div>` + fin(), '', 420, 640)],
      ['Light-edge hairline border', 4, `<div style="padding:1.5px;border-radius:19.5px;background:linear-gradient(135deg,rgba(255,255,255,.5),rgba(255,255,255,.08) 40%,rgba(255,255,255,.3));box-shadow:0 30px 80px rgba(0,0,0,.6)">${glass(hd() + lines() + fin(), 'border:0;box-shadow:none;border-radius:18px')}</div>`],
      ['Accent-tinted glass', 5, glass(hd(T.popupSub) + lines() + fin(), '', 380, 560, tint('55'))],
      ['Compact 340×460', 6, glass(hd() + lines(MSG.slice(1, 4)) + fin('Ask…'), '', 340, 460)],
      ['Accent rule on Fixy lines', 7, glass(hd() + lines(MSG.slice(1), false, true) + fin())],
      ['Pinned context chip above input', 8, glass(hd(T.ctx.pin) + lines(MSG.slice(1, 4)) + ctxChip + fin())],
      ['Fixy peeks over the top edge', 9, `<div style="position:relative;padding-top:22px"><span style="position:absolute;left:22px;top:-6px;z-index:2">${LG(9, 52, { flat: true })}</span>${glass(`<div style="height:34px"></div>` + lines() + fin())}</div>`],
      ['No header, floating avatar', 10, glass(`<span class="abn" style="position:absolute;right:12px;top:12px;z-index:2">${ic('x', 15)}</span><div style="display:flex;gap:12px;padding:18px 18px 0">${av(34, T.mascot)}<div style="padding-top:2px;font-size:14px;line-height:1.5">${MSG[0][1]}</div></div><div style="height:6px"></div>${lines(MSG.slice(1))}${fin()}`)],
      ['Header band: "How can I help?"', 11, glass(`<div style="position:relative;padding:18px;background:${T.heads[2]}"><div style="display:flex;gap:10px;align-items:center">${av(32, T.mascot)}<b style="font-size:19px;letter-spacing:-.03em">How can I help?</b></div><span class="abn" style="position:absolute;right:12px;top:12px">${ic('x', 15)}</span></div>${lines(MSG.slice(1, 4))}${fin()}`)],
      ['Flat-corner anchor to the bubble', 12, glass(hd() + lines() + fin(), 'border-radius:22px 22px 6px 22px')],
    ].map(([name, n, panel]) => ({ name: `${name} · icon ${String(n).padStart(2, '0')}`, html: host(n, panel) })),
  };

  const heads = T.heads;
  const page = {
    ...specBase, section: 'chat-page', title: `${T.name} chat page: locked structure (inbox + thread + context drawer), 12 variations`, note: T.pageNote, frame: { width: 1440, height: 900 }, cols: 2,
    variants: [
      ['Baseline', pg(inbox() + thread() + drawer())],
      ['Stronger accent header', pg(inbox() + thread(th(`background:${heads[1]}`)) + drawer())],
      ['Soft accent-wash header', pg(inbox() + thread(th(`background:${heads[2]}`)) + drawer())],
      ['Inbox filter tabs', pg(inbox(`<div style="display:flex;gap:8px;padding:0 16px 10px">${['All', 'Unread · 2', 'Open', 'Done'].map((t, i) => `<span class="chp" style="${i ? '' : `background:${T.pri};color:${T.priInk}`}">${t}</span>`).join('')}</div><div style="padding:4px 8px">${convs(0)}</div>`) + thread() + drawer())],
      ['Inbox grouped', pg(inbox(`<div style="padding:0 8px"><div class="mono dim" style="padding:10px 14px 4px;font-size:9.5px">Needs attention · 1</div>${cv(0, true)}<div class="mono dim" style="padding:10px 14px 4px;font-size:9.5px">Earlier</div>${cv(1)}${cv(2)}${cv(3)}</div>`) + thread() + drawer())],
      ['Avatar rail inbox', pg(col('84px', `<div style="padding:16px 0;display:flex;flex-direction:column;align-items:center;gap:14px"><span class="abn" style="width:42px;height:42px">${ic('plus', 17)}</span>${MA.map((m, i) => `<span style="position:relative">${av(46, m)}${i === 0 ? `<b style="position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;border-radius:9px;background:${T.badge};color:#fff;font:600 10.5px ${T.font};display:inline-flex;align-items:center;justify-content:center">2</b>` : ''}</span>`).join('')}</div>`) + thread() + drawer())],
      ['Pinned context card in the thread', pg(inbox() + thread(undefined, `<div style="margin:16px 24px 0;padding:14px 16px;border-radius:14px;background:${T.card2};border:1px solid ${T.line};display:flex;align-items:center;gap:14px"><span class="mono dim" style="font-size:10px">${T.ctx.eyebrow}</span><b style="flex:1;font-weight:500">${T.ctx.title}</b>${pl(T.status[0], T.status[1])}</div>${msgs()}`) + drawer())],
      ['Day separator + "Seen"', pg(inbox() + thread(undefined, `<div class="ms"><div style="text-align:center"><span class="mono dim" style="font-size:9.5px;background:${T.card2};padding:4px 10px;border-radius:60px">Today</span></div>${MSG.map(([r, t, tm]) => `<div class="m ${r === 'me' ? 'me' : ''}"><span>${t}</span><i>${tm}${r === 'me' ? ' · Seen' : ''}</i></div>`).join('')}</div>`) + drawer())],
      ['Accent hairline under the header', pg(inbox() + thread(th(`background:transparent`) + `<div style="height:2px;background:linear-gradient(90deg,transparent,${T.pri},transparent)"></div>`) + drawer())],
      ['Related-pages drawer', pg(inbox() + thread() + `<div style="width:290px;flex:none;border-left:1px solid ${T.line};padding:22px"><div class="mono dim" style="font-size:10px;margin-bottom:12px">Related pages</div>${T.related.map((r) => `<div class="cd" style="padding:14px;margin-bottom:10px;display:flex;align-items:center;gap:10px">${ic('link', 15)}<b style="font-weight:500">${r}</b></div>`).join('')}<div class="btn" style="margin-top:16px">${T.ctx.actions[0]}</div></div>`)],
      ['Soft accent glow in the thread corner', pg(inbox() + thread(undefined, msgs(), cin(), `background:radial-gradient(45% 35% at 95% 100%,${T.pri}26,transparent 70%),radial-gradient(40% 30% at 5% 95%,${T.pri}18,transparent 70%)`) + drawer())],
      ['Big composer + quick actions', pg(inbox() + thread(undefined, msgs(), `<div style="padding:12px 24px 18px;border-top:1px solid ${T.line}"><div style="display:flex;gap:8px;margin-bottom:10px">${T.chips.map((c) => chip(c)).join('')}</div><div class="cd" style="display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px"><span class="ibn">${ic('clip', 17)}</span><span style="flex:1;color:${T.dim};font-size:14px">${T.ph}</span><span class="btn" style="padding:8px 14px">Send ${ic('send', 14)}</span></div></div>`) + drawer())],
    ].map(([name, html]) => ({ name, html })),
  };
  return { icon, popup, page };
}
