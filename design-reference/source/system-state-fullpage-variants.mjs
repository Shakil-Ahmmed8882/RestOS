import { mkdirSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { icon, logo, publicBase } from "./_fullpage-common.mjs";

const sourceDir = dirname(fileURLToPath(import.meta.url));
const root = resolve(sourceDir, "..");
const states = [
  {
    slug: "not-found",
    title: "System not found page",
    route: "Global 404 page",
    eyebrow: "404",
    heading: "Page not found",
    body: "The page you're looking for doesn't exist.",
    action: "Go home",
    actionHref: "/",
    iconName: "document-text-linear",
    note: "Uses the global 404 page's current message and return action. Punctuation is normalized to avoid em dashes.",
  },
  {
    slug: "application-error",
    title: "System error page",
    route: "Global error boundary",
    eyebrow: "RestOS",
    heading: "Something went wrong",
    body: "",
    action: "Try again",
    actionHref: "#reset",
    iconName: "shield-warning-bold-duotone",
    note: "Uses the global error boundary's real heading and reset action. Error details are runtime-provided and are not fabricated in this static reference.",
  },
];

const base = `${publicBase}
html,body{min-height:100%;margin:0}.screen{min-height:100vh;display:flex;flex-direction:column;background:var(--canvas);color:var(--ink)}.mast{height:68px;display:flex;align-items:center;width:min(100%,1200px);margin:0 auto;padding:0 28px}.mast .brand{font-size:17px}.main{display:flex;flex:1;align-items:center;justify-content:center;padding:38px 24px 72px}.notice{width:min(100%,920px)}.eyebrow{color:var(--pink);font-size:10px;font-weight:750;letter-spacing:.14em;text-transform:uppercase}.notice h1{margin:9px 0 0;font-size:clamp(38px,5.6vw,66px);line-height:1.01;letter-spacing:-.06em}.notice p{max-width:480px;margin:14px 0 0;color:var(--muted);font-size:14px;line-height:1.65}.action{display:inline-flex;align-items:center;justify-content:center;min-height:44px;margin-top:23px;padding:0 18px;border-radius:999px;background:var(--pink);color:white;font-size:12px;font-weight:700;box-shadow:0 8px 18px rgba(255,66,145,.14)}.state-icon{display:grid;place-items:center;width:64px;height:64px;margin-bottom:20px;border-radius:21px;background:var(--pink-wash);color:var(--pink)}.state-icon .icon{width:30px;height:30px}.layout-center .notice{text-align:center;display:flex;align-items:center;flex-direction:column}.layout-center p{max-width:530px}.layout-center .state-icon{border-radius:50%}.layout-split .notice{display:grid;grid-template-columns:minmax(0,1fr) 260px;align-items:center;gap:50px;padding:20px}.layout-split .state-icon{grid-column:2;grid-row:1/4;width:210px;height:210px;margin:0;border-radius:56px;background:var(--soft)}.layout-split .state-icon .icon{width:80px;height:80px}.layout-open .notice{display:grid;grid-template-columns:86px minmax(0,660px);align-items:start;gap:0 23px;max-width:950px}.layout-open .state-icon{width:70px;height:70px;border-radius:50%;background:var(--pink);color:white}.layout-open .content{padding-top:4px}.layout-open .action{grid-column:2}.layout-open p{grid-column:2}.layout-error .eyebrow{letter-spacing:.12em}.layout-error .state-icon{background:var(--soft)}
@media(max-width:700px){.mast{padding:0 18px}.main{padding:22px 18px 54px}.notice h1{font-size:42px}.notice p{font-size:13px}.layout-split .notice{grid-template-columns:1fr;gap:22px;padding:10px 0}.layout-split .state-icon{grid-column:1;grid-row:1;width:78px;height:78px;border-radius:25px}.layout-split .state-icon .icon{width:36px;height:36px}.layout-open .notice{grid-template-columns:1fr;gap:14px}.layout-open .state-icon{width:58px;height:58px}.layout-open .content,.layout-open p,.layout-open .action{grid-column:1}.layout-center .notice h1{font-size:39px}}
`;

for (const state of states) {
  const target = resolve(root, "support", state.slug);
  mkdirSync(target, { recursive: true });
  const action = `<a class="action" href="${state.actionHref}">${state.action}</a>`;
  const versions = [
    { name: "Centered recovery", cls: "layout-center" },
    { name: "Split notice", cls: "layout-split" },
    { name: "Open system state", cls: "layout-open" },
  ];
  const content = (cls) => `<div class="screen ${cls}"><header class="mast">${logo}</header><main class="main"><section class="notice"><span class="state-icon">${icon(state.iconName)}</span><div class="content"><span class="eyebrow">${state.eyebrow}</span><h1>${state.heading}</h1>${state.body ? `<p>${state.body}</p>` : ""}</div>${action}</section></main></div>`;
  versions.forEach((v, i) => {
    const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${state.title} ${i + 1}: ${v.name}</title><style>${base}\n.${v.cls}{}</style></head><body>${content(v.cls)}</body></html>`;
    writeFileSync(resolve(target, `v${i + 1}.html`), page, "utf8");
  });
  const scale = 0.42, width = 1280, height = 850, pw = Math.round(width * scale), ph = Math.round(height * scale);
  const esc = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const cards = versions.map((v, i) => {
    const body = `<!doctype html><html><head><meta charset="utf-8"><style>${base}\n</style></head><body>${content(v.cls)}</body></html>`;
    return `<article><header><b>0${i + 1}</b><h2>${v.name}</h2></header><div class="preview" style="width:${pw}px;height:${ph}px"><iframe title="${state.title} variation ${i + 1}" srcdoc="${esc(body)}" style="width:${width}px;height:${height}px;transform:scale(${scale})"></iframe></div></article>`;
  }).join("");
  const sheet = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${state.title} contact sheet</title><style>*{box-sizing:border-box}body{margin:0;background:#ececef;color:#1d1b20;font-family:Inter,Arial,sans-serif}.sheet{width:${pw*3+92}px;margin:auto;padding:28px}.heading{display:flex;align-items:end;justify-content:space-between;gap:18px;margin-bottom:20px}.heading h1{margin:0;font-size:24px;letter-spacing:-.04em}.heading p{margin:5px 0 0;color:#77747b;font-size:11px}.heading small{color:#99949b;font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}.grid{display:grid;grid-template-columns:repeat(3,${pw}px);gap:18px}article header{display:flex;align-items:center;gap:8px;margin-bottom:8px}article b{display:grid;place-items:center;width:23px;height:23px;border-radius:50%;background:#ff4291;color:white;font-size:9px}article h2{margin:0;font-size:11px}.preview{position:relative;overflow:hidden;border-radius:13px;background:#fff;box-shadow:0 9px 26px rgba(30,24,29,.1)}iframe{position:absolute;inset:0;border:0;transform-origin:top left}</style></head><body><main class="sheet"><header class="heading"><div><h1>${state.title}</h1><p>Three complete page directions, labeled for review</p></div><small>RestOS design reference</small></header><section class="grid">${cards}</section></main></body></html>`;
  writeFileSync(resolve(target, "contact-sheet.html"), sheet, "utf8");
  writeFileSync(resolve(target, "spec.md"), `# ${state.title}\n\n${state.note}\n\n- Screen: ${state.route}\n- [Contact sheet](contact-sheet.html)\n- [Variation 1: ${versions[0].name}](v1.html)\n- [Variation 2: ${versions[1].name}](v2.html)\n- [Variation 3: ${versions[2].name}](v3.html)\n\nNo app source was changed.\n`, "utf8");
  console.log(target);
}
