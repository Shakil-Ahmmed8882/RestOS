import { mkdirSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "./admin-order-queues-fullpage.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const escapeAttr = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const themeScript = `<script>document.addEventListener("click",e=>{if(e.target.closest("[data-theme-toggle]"))document.querySelectorAll(".screen").forEach(x=>x.classList.toggle("theme-dark"))});</script>`;

for (const page of build()) {
  const target = resolve(root, "admin-dashboard", page.slug);
  mkdirSync(target, { recursive: true });
  for (const [i, variant] of page.variants.entries()) {
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${page.title} ${i + 1}: ${variant.name}</title><style>${page.base}${variant.css}</style></head><body>${variant.html}${themeScript}</body></html>`;
    writeFileSync(resolve(target, `v${i + 1}.html`), html);
  }

  const scale = 0.4;
  const width = Math.round(page.frame.width * scale);
  const height = Math.round(page.frame.height * scale);
  const cards = page.variants.map((variant, i) => {
    const preview = `<!doctype html><html><head><style>${page.base}${variant.css}</style></head><body>${variant.html}${themeScript}</body></html>`;
    return `<article><div class="label"><b>0${i + 1}</b><strong>${variant.name}</strong></div><div class="preview"><iframe title="Variation ${i + 1}: ${variant.name}" srcdoc="${escapeAttr(preview)}" style="width:${page.frame.width}px;height:${page.frame.height}px;transform:scale(${scale})"></iframe></div></article>`;
  }).join("");
  const sheet = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${page.title} design variations</title><style>*{box-sizing:border-box}body{margin:0;background:#ececef;color:#1d1b20;font-family:Inter,Arial,sans-serif}.sheet{width:${width * 3 + 80}px;margin:auto;padding:24px 28px}.head{display:flex;justify-content:space-between;align-items:end;margin-bottom:18px}.head h1{font-size:24px;margin:0;letter-spacing:-.04em}.head p{margin:5px 0 0;color:#77747b;font-size:11px}.head small{color:#99949b;text-transform:uppercase;letter-spacing:.12em;font-weight:bold}.grid{display:grid;grid-template-columns:repeat(3,${width}px);gap:18px}.label{display:flex;align-items:center;gap:9px;margin:0 0 8px}.label b{display:grid;place-items:center;width:24px;height:24px;background:#ff4291;color:white;border-radius:50%;font-size:10px}.label strong{font-size:13px}.preview{width:${width}px;height:${height}px;position:relative;overflow:hidden;border-radius:12px;background:#f3f3f5;box-shadow:0 8px 24px #1e181c18}iframe{position:absolute;top:0;left:0;transform-origin:top left;border:0}</style></head><body><main class="sheet"><header class="head"><div><h1>${page.title}</h1><p>Three complete page directions for review</p></div><small>RestOS design reference</small></header><section class="grid">${cards}</section></main></body></html>`;
  writeFileSync(resolve(target, "contact-sheet.html"), sheet);
  const spec = `# ${page.title}\n\n${page.note}\n\n- [Contact sheet](contact-sheet.html)\n${page.variants.map((variant, i) => `- [Variation ${i + 1}: ${variant.name}](v${i + 1}.html)`).join("\n")}\n\nNo app code changed. PNG rendering and browser review require the user's existing Chrome tab attached to Playwriter.\n`;
  writeFileSync(resolve(target, "spec.md"), spec);
  console.log(target);
}

