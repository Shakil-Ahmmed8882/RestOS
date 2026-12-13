import { adminBase, adminSidebar, adminTopbar } from "./_admin-fullpage.mjs";
import { icon } from "./_fullpage-common.mjs";

const heading = `<header class="heading"><span class="eyebrow">Community publishing</span><h1>All blog posts</h1><p>Manage every published article.</p></header>`;
const labels = ["Post", "Category", "Comments", "Votes", "Actions"];
const tableHead = `<div class="table-head">${labels.map((label) => `<span>${label}</span>`).join("")}</div>`;
const empty = `<div class="empty"><span class="empty-icon">${icon("document-text-linear")}</span><h2>No posts yet.</h2></div>`;
const shell = (content) => `<div class="screen"><div class="admin-shell">${adminSidebar("All posts")}<div class="admin-main">${adminTopbar()}<main class="admin-content">${content}</main></div></div></div>`;
const base = `${adminBase}
.heading{margin:0 0 17px}.heading h1{margin:5px 0 3px;font-size:24px;letter-spacing:-.045em}.heading p{margin:0;color:var(--muted);font-size:11px}.posts-panel{overflow:hidden;padding:17px;border-radius:17px;background:var(--surface);box-shadow:var(--shadow)}.table-head{display:grid;grid-template-columns:1.7fr 1fr .65fr .55fr .7fr;gap:10px;padding:11px 13px;border-radius:10px;background:var(--soft-2);color:var(--muted);font-size:7px;font-weight:700;letter-spacing:.09em;text-transform:uppercase}.empty{min-height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:var(--muted)}.empty-icon{display:grid;place-items:center;width:46px;height:46px;border-radius:16px;background:var(--pink-wash);color:var(--pink)}.empty-icon .icon{width:22px;height:22px}.empty h2{margin:0;color:var(--muted);font-size:11px;font-weight:550}.post-intro{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:17px}.post-intro .heading{margin:0}.post-total{padding:7px 11px;border-radius:99px;background:var(--pink-wash);color:var(--pink);font-size:8px;font-weight:650}.list-heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}.list-heading h2{margin:0;font-size:13px}.freshness{color:var(--muted);font-size:8px}
@media(max-width:650px){.admin-content{padding:18px 13px}.post-intro{align-items:flex-start;flex-direction:column;gap:10px}.posts-panel{padding:11px}.table-head{grid-template-columns:1.4fr .9fr .6fr .5fr .6fr;gap:5px;padding:9px 7px;font-size:6px}.empty{min-height:220px}}
`;

const variants = [
  { name: "Article table", html: shell(`${heading}<section class="posts-panel">${tableHead}${empty}</section>`), css: "" },
  { name: "Publication register", html: shell(`<header class="post-intro">${heading}<span class="post-total">0 posts</span></header><section class="posts-panel"><div class="list-heading"><h2>Published articles</h2><span class="freshness">Latest first</span></div>${tableHead}${empty}</section>`), css: ".post-intro{padding:17px 20px;border-radius:17px;background:linear-gradient(110deg,var(--pink-wash),var(--surface) 72%);box-shadow:var(--shadow)}" },
  { name: "Quiet editorial index", html: shell(`<header class="post-intro">${heading}<span class="post-total">0 posts</span></header><section class="posts-panel"><div class="list-heading"><div><span class="eyebrow">Content library</span><h2>All blog posts</h2></div></div>${tableHead}${empty}</section>`), css: ".posts-panel{padding:18px}.list-heading h2{margin-top:3px;font-size:14px}.table-head{background:var(--soft)}" },
];

export default { section: "admin-blog-posts-fullpage", title: "All blog posts: three full-page variations", note: "Uses the current All blog posts title, description, and AllBlogsSection table columns: Post, Category, Comments, Votes, and Actions. The API content is dynamic, and the current empty state is No posts yet.", frame: { width: 1440, height: 1000 }, cols: 3, accent: "hsl(336 100% 63%)", base, variants };

