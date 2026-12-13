import { adminBase, adminSidebar, adminTopbar } from "./_admin-fullpage.mjs";
import { icon } from "./_fullpage-common.mjs";

const shell = (active, content) => `<div class="screen"><div class="admin-shell">${adminSidebar(active)}<div class="admin-main">${adminTopbar()}<main class="admin-content">${content}</main></div></div></div>`;
const heading = (eyebrow, title, description) => `<header class="heading"><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${description}</p></header>`;
const recipeForm = `<section class="category-form"><label><span class="visually-hidden">New recipe category</span><input placeholder="New recipe category" aria-label="New recipe category"></label><button class="add-action">${icon("add-circle-linear")}Add</button></section>`;
const blogCallout = `<section class="message-panel"><span class="message-icon">${icon("document-text-linear")}</span><h2>Blog categories live in the post editor</h2><p>Each blog post has a category field; the API exposes them automatically. Dedicated CRUD coming soon.</p></section>`;
const discountCallout = `<section class="message-panel"><span class="message-icon">${icon("dollar-minimalistic-linear")}</span><h2>Promo engine coming soon</h2><p>Configure percentage discounts, BOGO deals, and limited-time offers, all from one place.</p></section>`;

const base = `${adminBase}
.heading{margin:0 0 18px}.heading h1{margin:5px 0 3px;font-size:24px;letter-spacing:-.045em}.heading p{margin:0;color:var(--muted);font-size:11px}.category-form{display:flex;align-items:center;gap:10px;padding:14px;border-radius:16px;background:var(--surface);box-shadow:var(--shadow)}.category-form label{flex:1}.category-form input{width:100%;height:40px;padding:0 13px;border:0;outline:none;border-radius:11px;background:var(--soft-2);color:var(--ink);font-size:10px}.category-form input::placeholder{color:var(--muted)}.add-action{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:38px;padding:0 14px;border-radius:999px;background:var(--pink);color:white;font-size:10px;font-weight:650}.add-action .icon{width:15px;height:15px}.category-space{min-height:250px;margin-top:16px}.message-panel{display:flex;flex-direction:column;align-items:center;gap:12px;max-width:690px;margin:38px auto;padding:42px 46px;border-radius:24px;background:var(--surface);text-align:center;box-shadow:var(--shadow)}.message-icon{display:grid;place-items:center;width:54px;height:54px;border-radius:18px;background:var(--pink-wash);color:var(--pink)}.message-icon .icon{width:27px;height:27px}.message-panel h2{margin:0;font-size:17px;letter-spacing:-.025em}.message-panel p{max-width:460px;margin:0;color:var(--muted);font-size:11px;line-height:1.7}.split-layout{display:grid;grid-template-columns:minmax(240px,.8fr) minmax(0,1.4fr);align-items:start;gap:20px}.split-layout .heading{margin:0}.split-layout .category-form{margin-top:17px}.split-layout .category-space{margin-top:0;min-height:280px}.message-ribbon{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:16px;max-width:840px;margin:30px auto;padding:25px 29px;border-radius:20px;background:linear-gradient(110deg,var(--pink-wash),var(--surface) 75%);box-shadow:var(--shadow);text-align:left}.message-ribbon .message-icon{grid-row:span 2}.message-ribbon h2{margin:0;font-size:16px}.message-ribbon p{max-width:560px;margin:0;color:var(--muted);font-size:10px;line-height:1.7}.editorial-message{max-width:820px;margin:20px auto;padding:28px 0;border-top:1px solid rgba(30,24,28,.08);border-bottom:1px solid rgba(30,24,28,.08)}.editorial-message .message-panel{align-items:flex-start;margin:0;padding:18px 6px;background:transparent;box-shadow:none;text-align:left}.editorial-message .message-panel p{max-width:580px}
@media(max-width:650px){.admin-content{padding:18px 13px}.category-form{align-items:stretch;flex-direction:column}.category-form input{height:42px}.split-layout{grid-template-columns:1fr;gap:14px}.split-layout .category-form{margin-top:14px}.category-space{min-height:100px}.message-panel{margin:20px auto;padding:30px 22px;border-radius:20px}.message-ribbon{grid-template-columns:1fr;margin:18px auto;padding:22px}.message-ribbon .message-icon{grid-row:auto}.editorial-message{margin:12px auto;padding:16px 0}}
.visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
`;

const pages = [
  {
    slug: "recipe-categories", active: "Recipe categories", title: "Recipe categories: three full-page variations", note: "Uses the current Recipe categories heading, description, New recipe category input, and Add action. Category names are dynamic, so the empty grid remains empty.",
    variants: [
      { name: "Simple category desk", html: shell("Recipe categories", `${heading("Recipe management", "Recipe categories", "Group recipes for easy browsing.")}${recipeForm}<div class="category-space"></div>`), css: "" },
      { name: "Split create and collection", html: shell("Recipe categories", `<div class="split-layout"><div>${heading("Recipe management", "Recipe categories", "Group recipes for easy browsing.")}${recipeForm}</div><div class="category-space"></div></div>`), css: "" },
      { name: "Quiet category register", html: shell("Recipe categories", `${heading("Recipe management", "Recipe categories", "Group recipes for easy browsing.")}<section class="category-form">${recipeForm.replace("<section class=\"category-form\">", "").replace("</section>", "")}</section><div class="category-space"></div>`), css: ".category-form{padding:16px 18px;background:linear-gradient(110deg,var(--pink-wash),var(--surface) 75%)}" },
    ],
  },
  {
    slug: "blog-categories", active: "Blog categories", title: "Blog categories: three full-page variations", note: "Uses the current Blog categories heading, description, and BlogCategoriesSection guidance. No unimplemented category controls or records are added.",
    variants: [
      { name: "Centered editorial note", html: shell("Blog categories", `${heading("Blog management", "Blog categories", "Group posts for easy discovery.")}${blogCallout}`), css: "" },
      { name: "Left aligned guidance", html: shell("Blog categories", `${heading("Blog management", "Blog categories", "Group posts for easy discovery.")}<div class="editorial-message">${blogCallout}</div>`), css: ".editorial-message .message-panel{max-width:100%}" },
      { name: "Soft publishing callout", html: shell("Blog categories", `${heading("Blog management", "Blog categories", "Group posts for easy discovery.")}<section class="message-ribbon">${blogCallout.replace("<section class=\"message-panel\">", "").replace("</section>", "")}</section>`), css: "" },
    ],
  },
  {
    slug: "discounts", active: "Discounts", title: "Discounts & offers: three full-page variations", note: "Uses the current Discounts & offers heading, description, Promo engine coming soon label, and the existing explanation of percentage discounts, BOGO deals, and limited-time offers.",
    variants: [
      { name: "Centered feature note", html: shell("Discounts", `${heading("Offers", "Discounts & offers", "Promotions, coupons, and seasonal deals.")}${discountCallout}`), css: "" },
      { name: "Offer announcement", html: shell("Discounts", `${heading("Offers", "Discounts & offers", "Promotions, coupons, and seasonal deals.")}<section class="message-ribbon">${discountCallout.replace("<section class=\"message-panel\">", "").replace("</section>", "")}</section>`), css: "" },
      { name: "Quiet feature introduction", html: shell("Discounts", `${heading("Offers", "Discounts & offers", "Promotions, coupons, and seasonal deals.")}<div class="editorial-message">${discountCallout}</div>`), css: ".editorial-message .message-panel{max-width:100%}" },
    ],
  },
];

export const build = () => pages.map((page) => ({
  ...page,
  frame: { width: 1440, height: 1000 },
  cols: 3,
  accent: "hsl(336 100% 63%)",
  base,
  variants: page.variants.map((variant) => ({ ...variant, css: variant.css ?? "" })),
}));

