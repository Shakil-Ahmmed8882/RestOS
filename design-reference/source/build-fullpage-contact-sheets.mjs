import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const sourceDir = dirname(fileURLToPath(import.meta.url));
const referenceRoot = resolve(sourceDir, "..");

const pages = [
  { source: "food-discovery-fullpage-variants.mjs", slug: "food-discovery", title: "Food discovery", round: "sheet-r1" },
  { source: "food-detail-fullpage-variants.mjs", slug: "food-detail", title: "Food detail", round: "sheet-r1" },
  { source: "user-profile-fullpage-variants.mjs", slug: "user-profile", title: "User profile", round: "sheet-r1" },
];

const themeScript = `<script>document.addEventListener("click",event=>{const button=event.target.closest("[data-theme-toggle]");if(button){document.querySelectorAll(".screen").forEach(screen=>screen.classList.toggle("theme-dark"));}});</script>`;

const escAttr = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

for (const page of pages) {
  const moduleUrl = pathToFileURL(resolve(sourceDir, page.source)).href;
  const { default: spec } = await import(`${moduleUrl}?round=${Date.now()}`);
  const { width, height } = spec.frame;
  const scale = 0.4;
  const previewWidth = Math.round(width * scale);
  const previewHeight = Math.round(height * scale);
  const referenceDir = resolve(referenceRoot, "reference", "all-rest", page.slug);
  mkdirSync(referenceDir, { recursive: true });
  spec.variants.forEach((variant, index) => {
    const number = String(index + 1).padStart(2, "0");
    const variantDoc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${page.title} variation ${number}: ${variant.name}</title><style>${spec.base}\n${variant.css ?? ""}</style></head><body>${variant.html}${themeScript}</body></html>`;
    writeFileSync(resolve(referenceDir, `v${index + 1}.html`), variantDoc, "utf8");
  });
  const previewFrames = spec.variants.map((variant, index) => {
    const srcdoc = `<!doctype html><html><head><meta charset="utf-8"><style>${spec.base}\n${variant.css ?? ""}</style></head><body>${variant.html}${themeScript}</body></html>`;
    const number = String(index + 1).padStart(2, "0");
    return `<article class="variant"><div class="variant-label"><span class="variant-number">${number}</span><h2>${variant.name}</h2></div><div class="preview" style="width:${previewWidth}px;height:${previewHeight}px"><iframe title="${page.title} variation ${number}: ${variant.name}" srcdoc="${escAttr(srcdoc)}" style="width:${width}px;height:${height}px;transform:scale(${scale})"></iframe></div></article>`;
  }).join("");
  const sheetWidth = previewWidth * 3 + 28 * 2 + 56;
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${page.title} design variations</title>
<style>
*{box-sizing:border-box}html,body{margin:0;min-height:100%;font-family:Inter,Arial,sans-serif;background:#ececef;color:#1d1b20}.sheet{width:${sheetWidth}px;margin:0 auto;padding:22px 28px 28px}.sheet-heading{display:flex;align-items:end;justify-content:space-between;gap:18px;margin-bottom:16px}.sheet-heading h1{margin:0;font-size:24px;letter-spacing:-.04em}.sheet-heading p{margin:5px 0 0;color:#727077;font-size:11px}.sheet-brand{color:#a49fa5;font-size:10px;letter-spacing:.13em;text-transform:uppercase;font-weight:700}.variant-grid{display:grid;grid-template-columns:repeat(3,${previewWidth}px);gap:18px}.variant-label{display:flex;align-items:center;gap:9px;margin:0 0 8px}.variant-number{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#ff4291;color:white;font-size:10px;font-weight:700}.variant-label h2{margin:0;font-size:13px;letter-spacing:-.01em}.preview{overflow:hidden;position:relative;border-radius:12px;background:#f3f3f5;box-shadow:0 8px 24px rgba(30,24,28,.09)}iframe{display:block;transform-origin:top left;border:0;background:#f3f3f5}
</style></head><body><main class="sheet"><header class="sheet-heading"><div><h1>${page.title}</h1><p>Three complete page directions, labeled for review</p></div><span class="sheet-brand">RestOS design reference</span></header><section class="variant-grid">${previewFrames}</section></main></body></html>`;
  const outputDir = resolve(referenceRoot, "lab", page.slug);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(resolve(outputDir, `${page.round}.html`), html, "utf8");
  writeFileSync(resolve(referenceDir, "contact-sheet.html"), html, "utf8");
  console.log(resolve(referenceDir, "contact-sheet.html"));
}

const indexPath = resolve(referenceRoot, "reference", "all-rest", "index.html");
const index = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>RestOS full-page variations</title><style>*{box-sizing:border-box}body{margin:0;background:#f3f3f5;color:#1d1b20;font-family:Inter,Arial,sans-serif}.wrap{max-width:1080px;margin:0 auto;padding:48px 28px}.brand{color:#ff4291;font-size:10px;font-weight:700;letter-spacing:.15em;text-transform:uppercase}h1{margin:9px 0;font-size:32px;letter-spacing:-.045em}.intro{max-width:620px;color:#77747b;font-size:14px;line-height:1.65}.pages{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:30px}.page{padding:22px;border-radius:18px;background:#fff;box-shadow:0 10px 28px rgba(34,22,29,.05)}.page h2{margin:0 0 8px;font-size:18px}.page p{min-height:40px;margin:0 0 17px;color:#77747b;font-size:11px;line-height:1.6}.page a{display:inline-flex;padding:10px 15px;border-radius:999px;background:#fff0f6;color:#d92c77;font-size:11px;font-weight:700;text-decoration:none}.count{display:block;margin-top:14px;color:#99949b;font-size:10px} @media(max-width:760px){.pages{grid-template-columns:1fr}}</style></head><body><main class="wrap"><span class="brand">RestOS design reference</span><h1>Full-page design variations</h1><p class="intro">Three complete page directions for each supplied screen. Open a labeled contact sheet or a single version to compare its full page layout.</p><section class="pages">${pages.map((page) => `<article class="page"><h2>${page.title}</h2><p>Three full-page variations using the page content and RestOS visual language.</p><a href="./${page.slug}/contact-sheet.html">Open contact sheet</a><span class="count"><a href="./${page.slug}/v1.html">Version 1</a> &nbsp; <a href="./${page.slug}/v2.html">Version 2</a> &nbsp; <a href="./${page.slug}/v3.html">Version 3</a></span></article>`).join("")}</section></main></body></html>`;
mkdirSync(dirname(indexPath), { recursive: true });
writeFileSync(indexPath, index, "utf8");
writeFileSync(resolve(dirname(indexPath), "README.md"), "# RestOS full-page references\n\nThree full-page variations each are provided for food discovery, food detail, and the user profile. The contact sheets are labeled. Each page folder also contains the three standalone full-page HTML references. PNG contact sheets are pending a Playwriter-enabled Chrome tab for visual rendering and review.\n", "utf8");
console.log(indexPath);
