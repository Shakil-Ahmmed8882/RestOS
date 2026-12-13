import { adminBase, adminSidebar, adminTopbar } from "./_admin-fullpage.mjs";
import { icon } from "./_fullpage-common.mjs";

const shell = (active, content) => `<div class="screen"><div class="admin-shell">${adminSidebar(active)}<div class="admin-main">${adminTopbar()}<main class="admin-content">${content}</main></div></div></div>`;
const base = `${adminBase}
.page-header{margin:0 0 17px}.page-header h1{margin:5px 0 3px;font-size:24px;letter-spacing:-.045em}.page-header p{margin:0;color:var(--muted);font-size:11px}.not-found{min-height:360px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:11px;padding:36px;border-radius:20px;background:var(--surface);text-align:center;box-shadow:var(--shadow)}.state-icon{display:grid;place-items:center;width:52px;height:52px;border-radius:17px;background:var(--pink-wash);color:var(--pink)}.state-icon .icon{width:25px;height:25px}.not-found h2{margin:0;font-size:17px;letter-spacing:-.025em}.not-found p{max-width:430px;margin:0;color:var(--muted);font-size:10px;line-height:1.7}.back-action{min-height:36px;margin-top:5px;padding:0 16px;border-radius:999px;background:var(--pink);color:white;font-size:9px;font-weight:650}.state-wrap{max-width:760px;margin:34px auto}.state-header{padding:19px 21px;border-radius:18px;background:linear-gradient(110deg,var(--pink-wash),var(--surface) 75%);box-shadow:var(--shadow)}.state-header .page-header{margin:0}.split-state{display:grid;grid-template-columns:.75fr 1.25fr;gap:18px;align-items:stretch}.split-state .not-found{min-height:320px}.split-state .state-aside{display:flex;align-items:center;padding:22px;border-radius:18px;background:var(--pink);color:#fff}.state-aside p{margin:0;font-size:14px;line-height:1.6;font-weight:600}.not-found-quiet{background:transparent;box-shadow:none}.not-found-quiet .state-icon{width:44px;height:44px;background:var(--surface)}
@media(max-width:650px){.admin-content{padding:18px 13px}.not-found{min-height:280px;padding:25px 19px}.state-wrap{margin:18px auto}.state-header{padding:15px}.split-state{grid-template-columns:1fr;gap:10px}.split-state .not-found{min-height:240px}.state-aside{min-height:95px}}
`;

export const makeDetailSpec = ({ kind, active, pageTitle, pageDescription, emptyTitle, emptyDescription, buttonLabel }) => {
  const heading = pageTitle ? `<header class="page-header"><h1>${pageTitle}</h1><p>${pageDescription}</p></header>` : "";
  const errorText = `<section class="not-found"><span class="state-icon">${icon(kind === "food" ? "bag-3-linear" : "user-linear")}</span><h2>${emptyTitle}</h2>${emptyDescription ? `<p>${emptyDescription}</p>` : ""}${buttonLabel ? `<button class="back-action">${buttonLabel}</button>` : ""}</section>`;
  const variants = [
    { name: "Centered not found", html: shell(active, `${heading}${errorText}`), css: "" },
    { name: "Soft detail header", html: shell(active, `<div class="state-wrap">${heading ? `<section class="state-header">${heading}</section>` : ""}${errorText}</div>`), css: ".state-wrap .not-found{margin-top:14px}" },
    { name: "Split recovery state", html: shell(active, `${heading}<section class="split-state"><aside class="state-aside" aria-hidden="true"></aside>${errorText}</section>`), css: ".split-state .not-found{min-height:340px}" },
  ];
  return { section: `admin-${kind}-detail-fullpage`, title: `${pageTitle || "Food details"}: three full-page variations`, note: `Uses the current ${emptyTitle} state${emptyDescription ? ` and its explanation` : ""}${pageTitle ? `, ${pageTitle}, and ${pageDescription}` : ""}. This reference documents the route's real not-found fallback without inventing dynamic records.`, frame: { width: 1440, height: 1000 }, cols: 3, accent: "hsl(336 100% 63%)", base, variants };
};

