const fs = require("node:fs");
const root = "D:/personal/projects/rest-os/RestOS-Client/design-reference/full-page-variations";
const pages = context.pages();
const existing = pages.find((page) => page.url().includes("dashboard.html")) || pages[0];
state.page = existing;
const html = fs.readFileSync(`${root}/dashboard.html`, "utf8");
const preview = `<!doctype html><html><head><meta charset="utf-8"><style>*{box-sizing:border-box}html,body{margin:0;min-width:1920px;min-height:760px;background:#0d0d0f;color:#f7f4f7;font-family:Inter,Segoe UI,sans-serif}.head{height:112px;padding:28px 48px 12px}.head h1{font-size:26px;margin:0 0 7px}.head p{font-size:13px;color:#aaa2aa;margin:0}.grid{display:grid;grid-template-columns:repeat(3,576px);gap:24px;padding:0 48px}.tile{width:576px}.frame{width:576px;height:360px;overflow:hidden;border-radius:12px}.frame iframe{width:1440px;height:900px;transform:scale(.4);transform-origin:top left;border:0}.label{padding:12px 4px;color:#f5eef4;font-weight:650;font-size:13px}.sub{display:block;color:#aaa2aa;font-weight:400;font-size:11px;margin-top:3px}</style></head><body><header class="head"><h1>User Dashboard Overview</h1><p>Three complete page directions with the requested removals, spacing adjustments, and real icons.</p></header><main class="grid"><article class="tile"><div class="frame"><iframe title="Overview cockpit"></iframe></div><div class="label">01  Overview cockpit<span class="sub">Familiar metrics and activity panels</span></div></article><article class="tile"><div class="frame"><iframe title="Insight canvas"></iframe></div><div class="label">02  Insight canvas<span class="sub">Compact totals above an analytics canvas</span></div></article><article class="tile"><div class="frame"><iframe title="Activity ledger"></iframe></div><div class="label">03  Activity ledger<span class="sub">More room for rankings and activity summaries</span></div></article></main></body></html>`;
await state.page.setViewportSize({ width: 1920, height: 780 });
await state.page.setContent(preview);
await state.page.evaluate((contents) => {
  document.querySelectorAll("iframe").forEach((frame, i) => {
    frame.srcdoc = contents.replace("</head>", `<style>.screen{display:none!important}#v${i + 1}.screen{display:grid!important;grid-template-columns:1fr!important}</style></head>`);
  });
}, html);
await state.page.waitForTimeout(700);
const report = await state.page.locator("iframe").evaluateAll((items) => items.map((frame, i) => {
  const doc = frame.contentDocument;
  const screen = doc?.getElementById(`v${i + 1}`);
  return { variant: i + 1, title: doc?.title, display: screen ? getComputedStyle(screen).display : "missing", text: Boolean(screen?.textContent?.trim()) };
}));
console.log(JSON.stringify(report));
const cdp = await getCDPSession({ page: state.page });
const shot = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
fs.writeFileSync(`${root}/dashboard-sheet.png`, Buffer.from(shot.data, "base64"));
console.log("Saved dashboard-sheet.png");
await state.page.setContent(html);
