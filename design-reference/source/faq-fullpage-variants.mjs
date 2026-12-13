import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { publicBase, publicFooter, publicHeader } from "./_fullpage-common.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const faqSource = readFileSync(resolve(here, "../../src/modules/faq/data/faq.data.ts"), "utf8");
const items = [...faqSource.matchAll(/question:\s*"([^"]+)"\s*,\s*answer:\s*"([^"]+)"/gs)].map(([, question, answer]) => ({
  question,
  answer: answer.replaceAll("â€”", ",").replaceAll("â€™", "'").replaceAll("â€œ", '"').replaceAll("â€", '"'),
}));
if (items.length !== 14) throw new Error(`Expected 14 FAQ records, found ${items.length}`);
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const questionRows = items.map((item, index) => `<article class="faq-row ${index === 0 ? "open" : ""}"><button aria-expanded="${index === 0}"><span>${esc(item.question)}</span><b>${index === 0 ? "−" : "+"}</b></button>${index === 0 ? `<p>${esc(item.answer)}</p>` : ""}</article>`).join("");
const heading = `<header class="faq-heading"><p>Help center</p><h1>Frequently asked questions</h1><div>Everything you need to know about running and ordering with RestOS.</div></header>`;
const list = `<section class="faq-list" aria-label="Frequently asked questions">${questionRows}</section>`;
const header = publicHeader();
const footer = publicFooter();
const base = `${publicBase}
.faq-main{padding-top:54px;padding-bottom:58px}.faq-heading{max-width:700px;margin:0 auto 28px;text-align:center}.faq-heading>p{margin:0;color:var(--pink);font-size:11px;font-weight:700}.faq-heading h1{margin:8px 0 0;font-size:36px;line-height:1.08;letter-spacing:-.05em}.faq-heading>div{margin:11px auto 0;color:var(--muted);font-size:12px;line-height:1.7}.faq-list{display:grid;gap:8px;max-width:830px;margin:0 auto}.faq-row{overflow:hidden;border-radius:15px;background:var(--surface);box-shadow:var(--shadow)}.faq-row button{display:flex;align-items:center;justify-content:space-between;gap:17px;width:100%;min-height:57px;padding:14px 17px;background:transparent;color:var(--ink);text-align:left;font-size:11px;font-weight:600}.faq-row button b{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--pink-wash);color:var(--pink);font-size:14px;font-weight:500}.faq-row>p{margin:0;padding:0 17px 17px;color:var(--muted);font-size:10px;line-height:1.75}.faq-layout{display:grid;grid-template-columns:minmax(210px,.6fr) minmax(0,1.4fr);gap:40px;align-items:start}.faq-layout .faq-heading{position:sticky;top:90px;margin:0;text-align:left}.faq-layout .faq-heading>div{margin-left:0}.faq-layout .faq-list{width:100%;max-width:none}.faq-banner{padding:25px 28px;border-radius:22px;background:linear-gradient(110deg,var(--pink-wash),var(--surface) 75%);box-shadow:var(--shadow)}.faq-banner .faq-heading{max-width:780px;margin:0 auto;text-align:left}.faq-banner .faq-heading>div{margin-left:0}.faq-wide .faq-list{max-width:1000px;margin-top:22px;grid-template-columns:1fr 1fr;gap:10px}.faq-wide .faq-row:first-child{grid-column:1/-1}.faq-wide .faq-row:first-child>p{max-width:680px}
@media(max-width:800px){.faq-layout{grid-template-columns:1fr;gap:20px}.faq-layout .faq-heading{position:static}.faq-wide .faq-list{grid-template-columns:1fr}.faq-wide .faq-row:first-child{grid-column:auto}}
@media(max-width:650px){.wrap{padding-inline:18px}.faq-main{padding-top:30px;padding-bottom:38px}.faq-heading h1{font-size:29px}.faq-heading{margin-bottom:21px}.faq-row button{min-height:54px;padding:13px;font-size:10px}.faq-row>p{padding:0 13px 14px}.faq-banner{padding:19px}.faq-layout{gap:17px}}
`;

const variants = [
  { name: "Centered help center", html: `<div class="screen theme-light">${header}<main class="wrap faq-main">${heading}${list}</main>${footer}</div>`, css: "" },
  { name: "Editorial question rail", html: `<div class="screen theme-light">${header}<main class="wrap faq-main"><div class="faq-layout">${heading}${list}</div></main>${footer}</div>`, css: "" },
  { name: "Wide answer library", html: `<div class="screen theme-light">${header}<main class="wrap faq-main"><section class="faq-banner">${heading}</section><div class="faq-wide">${list}</div></main>${footer}</div>`, css: "" },
];

export default { section: "faq-fullpage", title: "FAQ: three full-page variations", note: "Uses the actual Help center title, description, and all 14 FAQ questions and answers from the app. The first question is open, matching the current accordion default. Source punctuation corrupted in the TypeScript file is cleaned for the reference copy.", frame: { width: 1440, height: 1200 }, cols: 3, accent: "hsl(336 100% 63%)", base, variants };

