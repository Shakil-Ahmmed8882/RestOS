import { adminBase, adminSidebar, adminTopbar } from "./_admin-fullpage.mjs";
import { icon } from "./_fullpage-common.mjs";

export const createFoodFormSpec = ({ title, description, mode }) => {
  const actionLabel = mode === "edit" ? "Update dish" : "Add dish";
  const heading = `<header class="heading"><span class="eyebrow">Menu management</span><h1>${title}</h1><p>${description}</p></header>`;
  const fields = `<div class="field"><label for="food-name">Name</label><input id="food-name" aria-label="Name"></div><div class="field"><label for="food-description">Description</label><textarea id="food-description" rows="3" aria-label="Description"></textarea></div><div class="field-row"><div class="field"><label for="food-price">Price ($)</label><input id="food-price" type="number" step="0.01" aria-label="Price ($)"></div><div class="field"><label for="food-category">Category</label><select id="food-category" aria-label="Category"><option>Select a category</option></select></div></div><div class="field"><label for="food-image">Image URL</label><input id="food-image" placeholder="https://" aria-label="Image URL"></div><label class="availability"><input type="checkbox" checked>Available for ordering</label><button class="submit">${actionLabel}</button>`;
  const form = (className = "") => `<form class="food-form ${className}">${fields}</form>`;
  const shell = (content) => `<div class="screen"><div class="admin-shell">${adminSidebar("All foods")}<div class="admin-main">${adminTopbar()}<main class="admin-content">${content}</main></div></div></div>`;
  const base = `${adminBase}
.heading{margin:0 0 18px}.heading h1{margin:5px 0 3px;font-size:24px;letter-spacing:-.045em}.heading p{margin:0;color:var(--muted);font-size:11px}.food-form{display:grid;gap:15px;padding:21px;border-radius:18px;background:var(--surface);box-shadow:var(--shadow)}.field{display:grid;gap:6px}.field label{font-size:9px;font-weight:650}.field input,.field textarea,.field select{width:100%;min-height:40px;padding:10px 12px;border:0;outline:none;border-radius:11px;background:var(--soft-2);color:var(--ink);font-size:10px}.field textarea{min-height:84px;resize:vertical}.field input::placeholder{color:var(--muted)}.field-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}.availability{display:flex;align-items:center;gap:9px;color:var(--ink);font-size:10px}.availability input{width:15px;height:15px;accent-color:var(--pink)}.submit{min-height:40px;padding:0 17px;border-radius:999px;background:var(--pink);color:#fff;font-size:10px;font-weight:700}.form-wrap{max-width:760px}.wide-wrap{max-width:920px}.intro{display:flex;align-items:end;justify-content:space-between;gap:22px;margin-bottom:17px;padding:18px 20px;border-radius:18px;background:linear-gradient(110deg,var(--pink-wash),var(--surface) 75%);box-shadow:var(--shadow)}.intro .heading{margin:0}.intro-mark{display:grid;place-items:center;width:42px;height:42px;border-radius:14px;background:var(--surface);color:var(--pink)}.intro-mark .icon{width:20px;height:20px}.form-section{max-width:760px;margin:auto}.form-section .food-form{padding:24px}
@media(max-width:650px){.admin-content{padding:18px 13px}.food-form{padding:16px;gap:13px}.field-row{grid-template-columns:1fr;gap:13px}.intro{align-items:flex-start;padding:15px}.intro-mark{display:none}.form-section .food-form{padding:17px}}
`;
  const variants = [
    { name: "Focused form", html: shell(`${heading}<section class="form-wrap">${form()}</section>`), css: ".form-wrap{margin-inline:auto}" },
    { name: "Soft menu workspace", html: shell(`<section class="intro">${heading}<span class="intro-mark">${icon("chef-hat-bold")}</span></section><section class="form-wrap wide-wrap">${form()}</section>`), css: "" },
    { name: "Centered editor", html: shell(`<section class="form-section">${heading}${form()}</section>`), css: ".form-section .heading{max-width:640px;margin:0 auto 18px}" },
  ];
  return { section: `admin-food-${mode}-fullpage`, title: `${title}: three full-page variations`, note: `Uses the current ${title} heading, description, Name, Description, Price ($), Category, Image URL, Available for ordering, and ${actionLabel} controls. Category values and existing food values are dynamic, so no sample records are shown.`, frame: { width: 1440, height: 1000 }, cols: 3, accent: "hsl(336 100% 63%)", base, variants };
};

export default createFoodFormSpec({ title: "Add food", description: "Create a new menu item.", mode: "create" });

