import { mkdirSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { icon, publicBase, publicFooter, publicHeader } from "./_fullpage-common.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const wrap = (content, active = "Home") => {
  const header = publicHeader()
    .replace('class="active">Home', active === "Home" ? 'class="active">Home' : '>Home')
    .replace('<a>Blog</a>', active === "Blog" ? '<a class="active">Blog</a>' : '<a>Blog</a>');
  return `<div class="screen">${header}<main class="page-wrap">${content}</main>${publicFooter()}</div>`;
};

const states = [
  {
    title: "Food detail: not found",
    slug: "food-detail-not-found",
    active: "Home",
    eyebrow: "Food",
    heading: "Dish not found",
    body: "This food item is no longer available.",
    action: "",
    actionHref: "",
    iconName: "fork-knife-linear",
    note: "The /food-details/[id] route is dynamic. These page directions use the exact current missing-dish message; they do not invent a dish record or nutrition data.",
  },
  {
    title: "Article detail: not found",
    slug: "article-detail-not-found",
    active: "Blog",
    eyebrow: "Article",
    heading: "Article not found",
    body: "The post you're looking for may have been removed.",
    action: "Back to articles",
    actionHref: "/blog",
    iconName: "document-text-linear",
    note: "The /blog/[id] route is dynamic. These page directions use its current missing-article state and real return action without adding sample story content.",
  },
  {
    title: "Recipe detail: not found",
    slug: "recipe-detail-not-found",
    active: "Home",
    eyebrow: "Recipe",
    heading: "Recipe not found.",
    body: "",
    action: "",
    actionHref: "",
    iconName: "chef-hat-bold",
    note: "The /recipe/[id] route is dynamic. The API record is unavailable here, so these page directions preserve the current not-found text and avoid invented ingredients, imagery, or method steps.",
  },
];

function stateMarkup(state, variant) {
  const action = state.action
    ? `<a class="return-link" href="${state.actionHref}"><span>${state.action}</span></a>`
    : "";
  const crumb = state.active === "Blog"
    ? `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog">Blog</a><span>/</span><strong>Article</strong></nav>`
    : `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/food">Food</a><span>/</span><strong>${state.eyebrow}</strong></nav>`;
  if (variant === 1) return `<div class="${state.slug} layout-center">${crumb}<section class="message centered"><span class="state-icon">${icon(state.iconName)}</span><span class="eyebrow">${state.eyebrow}</span><h1>${state.heading}</h1>${state.body ? `<p>${state.body}</p>` : ""}${action}</section></div>`;
  if (variant === 2) return `<div class="${state.slug} layout-split">${crumb}<section class="message split"><div class="split-copy"><span class="eyebrow">${state.eyebrow}</span><h1>${state.heading}</h1>${state.body ? `<p>${state.body}</p>` : ""}${action}</div><span class="state-icon split-icon">${icon(state.iconName)}</span></section></div>`;
  return `<div class="${state.slug} layout-open">${crumb}<section class="message open"><div class="open-icon">${icon(state.iconName)}</div><div><span class="eyebrow">${state.eyebrow}</span><h1>${state.heading}</h1>${state.body ? `<p>${state.body}</p>` : ""}${action}</div></section></div>`;
}

const base = `${publicBase}
.page-wrap{min-height:calc(100vh - 72px);padding:28px 32px 0}.page-wrap .site-footer{margin-top:0}.crumbs{display:flex;align-items:center;gap:9px;min-height:30px;color:var(--muted);font-size:11px}.crumbs a:hover{color:var(--pink)}.crumbs strong{color:var(--ink);font-weight:600}.message{color:var(--ink)}.message .eyebrow{display:block;color:var(--pink);font-size:10px;font-weight:750;letter-spacing:.14em;text-transform:uppercase}.message h1{margin:9px 0 0;font-size:clamp(30px,4vw,48px);line-height:1.04;letter-spacing:-.05em}.message p{max-width:480px;margin:12px 0 0;color:var(--muted);font-size:14px;line-height:1.65}.state-icon{display:grid;place-items:center;width:64px;height:64px;border-radius:22px;background:var(--pink-wash);color:var(--pink)}.state-icon .icon{width:30px;height:30px}.return-link{display:inline-flex;align-items:center;gap:8px;min-height:42px;margin-top:20px;padding:0 16px;border-radius:999px;background:var(--pink);color:#fff;font-size:12px;font-weight:700;box-shadow:0 8px 18px rgba(255,66,145,.14)}.return-link .icon{width:15px;height:15px}.layout-center{display:grid;grid-template-rows:auto 1fr;min-height:610px}.centered{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px 0 65px;text-align:center}.centered h1{font-size:clamp(32px,4.2vw,50px)}.centered p{max-width:470px}.centered .return-link{margin-top:23px}.layout-split{display:grid;grid-template-rows:auto 1fr;min-height:610px}.split{display:grid;grid-template-columns:minmax(0,1fr) 250px;align-items:center;gap:50px;max-width:920px;width:100%;margin:0 auto;padding:55px 20px 90px}.split-copy{max-width:600px}.split-icon{width:190px;height:190px;border-radius:48px;background:var(--soft);justify-self:center}.split-icon .icon{width:72px;height:72px}.layout-open{display:grid;grid-template-rows:auto 1fr;min-height:610px}.open{display:grid;grid-template-columns:92px minmax(0,610px);align-content:center;align-items:start;gap:24px;max-width:900px;width:100%;margin:0 auto;padding:45px 20px 90px}.open-icon{display:grid;place-items:center;width:72px;height:72px;border-radius:50%;background:var(--pink);color:white}.open-icon .icon{width:32px;height:32px}.open h1{max-width:620px}.open p{max-width:520px}.article-detail-not-found .centered{padding-bottom:72px}.article-detail-not-found .state-icon{border-radius:50%}.recipe-detail-not-found .message h1{font-size:clamp(28px,3.6vw,42px)}
@media(max-width:760px){.page-wrap{padding:18px 17px 0}.layout-center,.layout-split,.layout-open{min-height:560px}.centered{padding:20px 0 50px}.centered h1{font-size:36px}.centered p{font-size:13px}.split{grid-template-columns:1fr;gap:28px;align-content:center;padding:46px 4px 70px}.split-icon{grid-row:1;width:88px;height:88px;border-radius:28px;justify-self:start}.split-icon .icon{width:38px;height:38px}.split h1{font-size:38px}.open{grid-template-columns:1fr;gap:17px;align-content:center;padding:48px 4px 75px}.open-icon{width:58px;height:58px}.open-icon .icon{width:26px;height:26px}.open h1{font-size:38px}.message p{font-size:13px}}
`;

const variantsFor = (state) => [
  { name: "Quiet center", html: wrap(stateMarkup(state, 1), state.active), css: "." + state.slug + ".layout-center .message{max-width:670px}." + state.slug + ".layout-center .centered{margin:0 auto}" },
  { name: "Editorial split", html: wrap(stateMarkup(state, 2), state.active), css: "." + state.slug + ".layout-split .split{max-width:1000px}." + state.slug + ".layout-split .split-icon{box-shadow:0 18px 48px rgba(34,22,29,.07)}" },
  { name: "Open message", html: wrap(stateMarkup(state, 3), state.active), css: "." + state.slug + ".layout-open .open{max-width:980px}." + state.slug + ".layout-open .open-icon{box-shadow:0 12px 28px rgba(255,66,145,.2)}" },
];

function writeBundle(state) {
  const output = resolve(root, "public", state.slug);
  mkdirSync(output, { recursive: true });
  const frame = { width: 1440, height: 900 };
  const scale = 0.38;
  const previewWidth = Math.round(frame.width * scale);
  const previewHeight = Math.round(frame.height * scale);
  const variants = variantsFor(state);
  const esc = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  variants.forEach((variant, index) => {
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${state.title} ${index + 1}: ${variant.name}</title><style>${base}\n${variant.css}</style></head><body>${variant.html}</body></html>`;
    writeFileSync(resolve(output, `v${index + 1}.html`), html, "utf8");
  });
  const cards = variants.map((variant, index) => {
    const srcdoc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${base}\n${variant.css}</style></head><body>${variant.html}</body></html>`;
    return `<article class="variant"><header><b>0${index + 1}</b><h2>${variant.name}</h2></header><div class="preview" style="width:${previewWidth}px;height:${previewHeight}px"><iframe title="${state.title} variation ${index + 1}" srcdoc="${esc(srcdoc)}" style="width:${frame.width}px;height:${frame.height}px;transform:scale(${scale})"></iframe></div></article>`;
  }).join("");
  const sheet = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${state.title} design variations</title><style>*{box-sizing:border-box}body{margin:0;background:#ececef;color:#1d1b20;font-family:Inter,Arial,sans-serif}.sheet{width:min(100%,${previewWidth * 3 + 104}px);margin:auto;padding:30px}.sheet-head{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:22px}.sheet-head h1{margin:0;font-size:25px;letter-spacing:-.04em}.sheet-head p{margin:6px 0 0;color:#77747b;font-size:12px}.sheet-head small{color:#9a959c;font-size:9px;font-weight:700;letter-spacing:.13em;text-transform:uppercase}.grid{display:grid;grid-template-columns:repeat(3,${previewWidth}px);gap:19px}.variant header{display:flex;align-items:center;gap:8px;margin-bottom:8px}.variant header b{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#ff4291;color:white;font-size:10px}.variant h2{margin:0;font-size:12px}.preview{position:relative;overflow:hidden;border-radius:14px;background:#fff;box-shadow:0 9px 25px rgba(30,24,29,.1)}iframe{position:absolute;inset:0;border:0;transform-origin:top left}@media(max-width:1100px){.grid{grid-template-columns:repeat(2,${previewWidth}px)}}@media(max-width:740px){.sheet{padding:18px}.grid{grid-template-columns:${previewWidth}px}.sheet-head{align-items:flex-start;flex-direction:column}}</style></head><body><main class="sheet"><header class="sheet-head"><div><h1>${state.title}</h1><p>Three complete page directions, labeled for review</p></div><small>RestOS design reference</small></header><section class="grid">${cards}</section></main></body></html>`;
  writeFileSync(resolve(output, "contact-sheet.html"), sheet, "utf8");
  const spec = `# ${state.title}\n\n${state.note}\n\n- [Contact sheet](contact-sheet.html)\n- [Variation 1: ${variants[0].name}](v1.html)\n- [Variation 2: ${variants[1].name}](v2.html)\n- [Variation 3: ${variants[2].name}](v3.html)\n\nNo application source was changed.\n`;
  writeFileSync(resolve(output, "spec.md"), spec, "utf8");
  console.log(output);
}

for (const state of states) writeBundle(state);
