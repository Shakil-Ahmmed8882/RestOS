import { adminBase, adminSidebar, adminTopbar } from "./_admin-fullpage.mjs";
import { icon } from "./_fullpage-common.mjs";

const heading = `<header class="heading"><span class="eyebrow">System events</span><h1>Activity log</h1><p>System and user activity over time.</p></header>`;
const empty = `<section class="activity-panel"><h2>Recent activity</h2><div class="empty"><span class="empty-icon">${icon("clock-circle-linear")}</span><p>No activity recorded yet.</p></div></section>`;
const shell = (content) => `<div class="screen"><div class="admin-shell">${adminSidebar("Activity log")}<div class="admin-main">${adminTopbar()}<main class="admin-content">${content}</main></div></div></div>`;
const base = `${adminBase}
.heading{margin:0 0 18px}.heading h1{margin:5px 0 3px;font-size:24px;letter-spacing:-.045em}.heading p{margin:0;color:var(--muted);font-size:11px}.activity-panel{padding:19px 20px;border-radius:18px;background:var(--surface);box-shadow:var(--shadow)}.activity-panel h2{margin:0;font-size:13px}.empty{min-height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:var(--muted)}.empty-icon{display:grid;place-items:center;width:46px;height:46px;border-radius:16px;background:var(--pink-wash);color:var(--pink)}.empty-icon .icon{width:22px;height:22px}.empty p{margin:0;font-size:11px}.activity-summary{display:flex;align-items:end;justify-content:space-between;gap:16px;margin-bottom:17px;padding:18px 20px;border-radius:18px;background:linear-gradient(110deg,var(--pink-wash),var(--surface) 75%);box-shadow:var(--shadow)}.activity-summary .heading{margin:0}.period{display:inline-flex;align-items:center;gap:7px;padding:7px 10px;border-radius:99px;background:var(--surface);color:var(--muted);font-size:8px}.period .icon{width:13px;height:13px}.timeline{display:grid;grid-template-columns:1fr 1fr;gap:15px}.timeline .activity-panel{min-height:360px}.activity-panel .empty{min-height:260px}.quiet-panel{max-width:920px;margin:18px auto;padding:24px}.quiet-panel h2{color:var(--muted);font-size:11px;font-weight:600}.quiet-panel .empty{min-height:380px}
@media(max-width:650px){.admin-content{padding:18px 13px}.activity-summary{align-items:flex-start;flex-direction:column;padding:16px}.activity-panel{padding:15px}.timeline{grid-template-columns:1fr;gap:12px}.timeline .activity-panel{min-height:260px}.activity-panel .empty{min-height:220px}.quiet-panel{margin:10px auto;padding:18px}.quiet-panel .empty{min-height:280px}}
`;
const variants = [
  { name: "Recent events", html: shell(`${heading}${empty}`), css: "" },
  { name: "Timeline page", html: shell(`<section class="activity-summary">${heading}</section>${empty}`), css: ".activity-summary .heading{margin:0}" },
  { name: "Quiet event register", html: shell(`${heading}<section class="activity-panel quiet-panel"><h2>Recent activity</h2><div class="empty"><span class="empty-icon">${icon("clock-circle-linear")}</span><p>No activity recorded yet.</p></div></section>`), css: "" },
];

export default { section: "admin-activity-log-fullpage", title: "Activity log: three full-page variations", note: "Uses the current Activity log title, description, Recent activity heading, and No activity recorded yet empty state. Activity events are dynamic and not invented.", frame: { width: 1440, height: 1000 }, cols: 3, accent: "hsl(336 100% 63%)", base, variants };

