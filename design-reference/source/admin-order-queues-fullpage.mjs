import { adminBase, adminSidebar, adminTopbar } from "./_admin-fullpage.mjs";
import { icon } from "./_fullpage-common.mjs";

const pages = [
  { slug: "pending-orders", title: "Pending orders", description: "Orders awaiting preparation.", active: "Pending", eyebrow: "Order management" },
  { slug: "purchaed-orders", title: "Purchased orders", description: "Orders that have been paid for.", active: "Purchased", eyebrow: "Order management" },
  { slug: "order-history", title: "Order history", description: "Completed and archived orders.", active: "History", eyebrow: "Order management" },
];

const columns = ["Order", "Customer", "Total", "Status", "Placed", "Actions"];
const iconMark = icon("bag-3-linear");
const variants = [
  { name: "Quiet order ledger", layout: "ledger" },
  { name: "Queue first", layout: "queue" },
  { name: "Page led register", layout: "register" },
];

const makePage = (page, variant) => {
  const heading = `<header class="heading"><span class="eyebrow">${page.eyebrow}</span><h1>${page.title}</h1><p>${page.description}</p></header>`;
  const tableHead = `<div class="table-head">${columns.map((label) => `<span>${label}</span>`).join("")}</div>`;
  const empty = `<div class="empty"><span class="empty-icon">${iconMark}</span><h2>No orders found.</h2></div>`;
  let content;
  if (variant.layout === "ledger") {
    content = `${heading}<section class="orders-panel"><div class="panel-head"><div><h2>${page.title}</h2><p>${page.description}</p></div></div>${tableHead}${empty}</section>`;
  } else if (variant.layout === "queue") {
    content = `<section class="queue-head"><div>${heading}</div><span class="queue-mark">${icon("clock-circle-linear")}${page.active}</span></section><section class="orders-panel queue-panel"><div class="panel-head"><div><span class="eyebrow">Orders</span><h2>${page.title}</h2></div></div>${tableHead}${empty}</section>`;
  } else {
    content = `<div class="register-intro">${heading}<span class="register-label">${icon("bag-3-linear")}${page.active}</span></div><section class="orders-panel register-panel"><div class="panel-head"><h2>Orders</h2><p>${page.description}</p></div>${tableHead}${empty}</section>`;
  }
  return `<div class="screen"><div class="admin-shell">${adminSidebar(page.active)}<div class="admin-main">${adminTopbar()}<main class="admin-content ${variant.layout}">${content}</main></div></div></div>`;
};

const shared = `${adminBase}
.heading{margin:0 0 17px}.heading h1{margin:5px 0 3px;font-size:24px;letter-spacing:-.045em}.heading p{margin:0;color:var(--muted);font-size:11px}.orders-panel{overflow:hidden;padding:17px;border-radius:17px;background:var(--surface);box-shadow:var(--shadow)}.panel-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}.panel-head h2{margin:0;font-size:13px}.panel-head p{margin:4px 0 0;color:var(--muted);font-size:9px}.table-head{display:grid;grid-template-columns:.8fr 1.4fr .65fr .75fr 1.2fr .9fr;gap:10px;padding:11px 13px;border-radius:10px;background:var(--soft-2);color:var(--muted);font-size:7px;font-weight:700;letter-spacing:.09em;text-transform:uppercase}.empty{min-height:280px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:var(--muted)}.empty-icon{display:grid;place-items:center;width:44px;height:44px;border-radius:15px;background:var(--pink-wash);color:var(--pink)}.empty-icon .icon{width:20px;height:20px}.empty h2{margin:0;color:var(--muted);font-size:11px;font-weight:550}.queue-head{display:flex;align-items:end;justify-content:space-between;gap:16px;margin-bottom:18px}.queue-head .heading{margin:0}.queue-mark,.register-label{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:99px;background:var(--pink-wash);color:var(--pink);font-size:9px;font-weight:650}.queue-mark .icon,.register-label .icon{width:14px;height:14px}.queue-panel .panel-head{margin-bottom:12px}.queue-panel .panel-head h2{margin-top:3px}.register-intro{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:14px;padding:17px 19px;border-radius:17px;background:linear-gradient(110deg,var(--pink-wash),var(--surface) 72%);box-shadow:var(--shadow)}.register-intro .heading{margin:0}.register-panel .panel-head{display:block;padding:0 1px 12px}.register-panel .panel-head p{margin-top:4px}.register-panel .table-head{background:var(--soft)}
@media(max-width:900px){.admin-content{padding-inline:18px}.table-head{grid-template-columns:.7fr 1.3fr .7fr .8fr .8fr .7fr;gap:7px}.table-head span:nth-child(5){display:none}}
@media(max-width:650px){.admin-content{padding:17px 12px}.queue-head{align-items:flex-start;flex-direction:column}.queue-mark{margin-top:-7px}.register-intro{align-items:flex-start;flex-direction:column;padding:14px}.orders-panel{padding:11px}.panel-head h2{font-size:12px}.table-head{grid-template-columns:.7fr 1.15fr .75fr .7fr;gap:5px;padding:9px 7px;font-size:6px}.table-head span:nth-child(3),.table-head span:nth-child(5),.table-head span:nth-child(6){display:none}.empty{min-height:200px}}
`;

export const build = () => pages.map((page) => ({
  ...page,
  title: `${page.title}: three full-page variations`,
  note: `Uses the page's actual title, description, and OrdersSection columns. The filtered orders are dynamic, so no customer or order rows are invented. The empty state uses the current app copy.`,
  frame: { width: 1440, height: 1000 },
  cols: 3,
  accent: "hsl(336 100% 63%)",
  base: shared,
  variants: variants.map((variant) => ({ ...variant, html: makePage(page, variant), css: "" })),
}));

