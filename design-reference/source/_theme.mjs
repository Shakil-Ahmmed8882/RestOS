// REST-OS chat theme from DARK-THEME.md: bg #0f0f0f, silk surfaces rgba(255,255,255,.04), no hard borders, pink-only accent hsl(336 100% 68%) = #ff5c9d, soft pink glow depth. No blue/amber/red accents.
import { makeKit } from './_chatkit.mjs';
const P = '#ff5c9d';
const gl = (a = .38) => `0 12px 36px rgba(255,92,157,${a}),0 4px 12px rgba(0,0,0,.5)`;
export const T = {
  name: 'REST-OS', bg: '#0f0f0f', side: '#141414', card: 'rgba(255,255,255,.04)', card2: 'rgba(255,255,255,.07)', line: 'rgba(255,255,255,.05)', ink: '#f5f5f5', dim: '#a0a0a0',
  pri: P, priInk: '#fff', badge: P, font: 'Geist', mono: 'Geist Mono', rad: 14, active: 'rgba(255,255,255,.07)', glass: 'rgba(26,26,26,.74)', meBg: P, meInk: '#fff', sk: '#fff',
  userAv: P, hero: 'radial-gradient(50% 160% at 0 0,rgba(255,92,157,.20),transparent 70%),rgba(255,255,255,.04)', avatar: 8, mascot: 'happy',
  fontsUrl: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap',
  brand: `<span style="width:30px;height:30px;border-radius:9px;background:${P};display:inline-flex;align-items:center;justify-content:center;color:#fff;font-weight:800">R</span>RestOS`,
  nav: [['Dashboard', '⌂'], ['Featured recipes', '✎'], ['Orders', '☰'], ['Purchases', '◷'], ['My blogs', '✎'], ['Saved', '♡'], ['Chat', '✉'], ['Profile', '☺']],
  stats: ['Orders', 'Purchases', 'Saved'], listTitle: 'Recent orders', sideTitle: 'Activity',
  msgs: [['bot', 'Hi! Ask me about foods, orders or recipes.', '10:40'], ['me', 'Where can I see my order?', '10:41'], ['bot', 'Open Order list in your dashboard to see every order and its status.', '10:41'], ['me', 'Can I save a food for later?', '10:42'], ['bot', 'Yes. Tap the heart on a food card and find it under Saved.', '10:42']],
  convs: [['Order list', 'Open Order list for statuses.', '10:42', ['Orders', P]], ['Saved foods', 'Tap the heart on a food card.', 'MON', null], ['Purchases', 'Your payments appear here.', 'SUN', null], ['Recipes', 'Add a recipe from the dashboard.', 'AUG 4', null]],
  ph: 'Ask about an order…', chips: ['Where is my order?', 'Save a food', 'Purchases'],
  ctx: { eyebrow: 'Context', title: 'Order list', pin: 'Looking at Order list', rows: [['Section', '<b>Dashboard</b>'], ['Related', '<b>Purchases</b>'], ['Saved', '<b>Foods</b>']], actions: ['Open Order list', 'Saved foods'] },
  status: ['Help', P], sub: 'RestOS help · Order list', popupSub: 'RestOS help', related: ['Order list', 'Purchases', 'Saved'],
  heads: ['radial-gradient(60% 220% at 0 0,rgba(255,92,157,.30),transparent 70%),rgba(255,255,255,.03)', 'radial-gradient(60% 220% at 0 0,rgba(255,92,157,.5),transparent 65%),radial-gradient(40% 200% at 100% 0,rgba(255,92,157,.25),transparent 70%),rgba(255,255,255,.03)', 'linear-gradient(90deg,rgba(255,92,157,.16),rgba(255,255,255,.03))'],
  discs: {
    1: { name: 'Solid pink · waving', bg: P, m: 'waving', glow: gl() },
    2: { name: 'Soft pink sheen · waving', bg: 'radial-gradient(80% 80% at 30% 20%,#ff9cc4,#ff5c9d 55%,#e63c80)', m: 'waving', glow: gl() },
    3: { name: 'Silk disc, pink Fixy · waving', bg: 'rgba(255,255,255,.08)', ring: 'rgba(255,255,255,.14)', mode: 'on-light', m: 'waving', ink: P },
    4: { name: 'White disc, pink Fixy · waving', bg: '#fff', mode: 'on-light', m: 'waving', ink: '#1a1a1a' },
    5: { name: 'Solid pink · blush', bg: P, m: 'blush', glow: gl() },
    6: { name: 'Rose gradient · blush', bg: 'linear-gradient(135deg,#ff9cc4,#ff5c9d)', m: 'blush', glow: gl() },
    7: { name: 'Charcoal disc, pink ring · happy', bg: '#2d2d2d', ring: P, mode: 'on-light', m: 'happy', ink: P },
    8: { name: 'Solid pink · happy', bg: P, m: 'happy', glow: gl() },
    9: { name: 'Pink with big pink glow · antenna', bg: P, m: 'antenna', glow: '0 10px 44px rgba(255,92,157,.55),0 4px 12px rgba(0,0,0,.5)' },
    10: { name: 'Charcoal disc, pink ring · peeking', bg: '#232323', ring: P, mode: 'on-light', m: 'peeking', ink: P },
    11: { name: 'Deep rose gradient · antenna', bg: 'linear-gradient(135deg,#ff5c9d,#d6336f)', m: 'antenna', glow: gl() },
    12: { name: 'Solid pink · clean', bg: P, m: 'clean', glow: gl() },
  },
  iconNote: 'Fixy glyphs are the locked mascots. Discs use REST-OS tokens only: pink #ff5c9d (the only accent), silk surfaces, charcoal #2d2d2d, white. No other hues. Disc is swappable; glyph is not.',
  popupNote: 'No locked REST-OS reference exists, so the backdrop is a mock user dashboard from DARK-THEME.md (silk cards, pink accent; numbers are placeholders bars). Structure = locked borderless glass popup. Copy placeholder; page names (Order list, Purchases, Saved) are real.',
  pageNote: 'Mock dashboard shell from DARK-THEME.md with a new Chat item. Structure = locked inbox + thread + context drawer. Copy placeholder; labels are real route names.',
};
export const K = makeKit(T);
