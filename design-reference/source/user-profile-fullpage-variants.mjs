import { asset, dashboardBase, dashboardHeader, dashboardSidebar, icon } from "./_fullpage-common.mjs";

const tastes = [
  ["Italian", "pizza-linear"], ["Japanese", "fork-knife-linear"], ["Thai", "cup-hot-linear"],
  ["French", "chef-hat-bold"], ["Mediterranean", "leaf-linear"], ["Vegetarian", "leaf-linear"],
  ["Vegan", "sprout-linear"], ["Kosher", "check-circle-linear"], ["Lunch", "sun-linear"], ["Dinner", "moon-linear"],
];

const suggestions = [
  ["Profile Tester", "profile-tester.png"], ["Shakil Ahmmed", "shakil.png"],
  ["Zachery Moore", "zachery.png"], ["Levi Perry", "levi.png"],
];

const posts = [
  { title: "Libero incidunt eiu", category: "Perferendis autem qu", image: "blog/libero-incidunt.jpg" },
  { title: "Ut voluptas recusand", category: "Mollit id eaque quo", image: "blog/ut-voluptas.jpg" },
];

const profileCard = (className = "") => `<section class="profile-card panel ${className}"><img src="${asset("profile/maryam.png")}" alt="Maryam Chase"><div class="profile-copy"><h2>Maryam Chase</h2><div class="profile-meta"><span>${icon("user-linear")}User</span><span>Dines frequently</span></div><p>Share a bit about your favorite cuisines, dining habits, or dietary preferences.</p><div class="statline"><span><b>4</b>Posts</span><span><b>7</b>Saved</span><span><b>22</b>Orders</span><span><b>33</b>Comments</span><span><b>0</b>Upvotes</span></div></div><div class="profile-actions"><button class="action-primary">${icon("pen-new-square-linear")}Edit</button><button class="round-action" aria-label="More profile actions">${icon("menu-dots-linear")}</button></div></section>`;

const tastePanel = () => `<section class="taste-panel panel"><div class="section-title"><h3>Tastes <span class="muted">Â· 10</span></h3><button class="text-action">${icon("pen-new-square-linear")}Edit</button></div><div class="taste-grid">${tastes.map(([label, glyph]) => `<div class="taste"><span class="taste-icon">${icon(glyph)}</span><span>${label}</span></div>`).join("")}</div></section>`;

const tabs = () => `<div class="profile-tabs"><span class="selected">${icon("document-text-linear")}Publications <b class="count-badge">4</b></span><span>${icon("bookmark-linear")}Saved <b class="count-badge">7</b></span><span>${icon("bag-3-linear")}Orders <b class="count-badge">22</b></span><span>${icon("chat-round-dots-linear")}Comments <b class="count-badge">33</b></span></div>`;

const postCards = (className = "") => `<div class="post-grid ${className}">${posts.map((post) => `<article class="post-card"><img src="${asset(post.image)}" alt="${post.title}"><div class="post-copy"><span class="eyebrow">${post.category}</span><h4>${post.title}</h4><p>Maryam Chase</p></div></article>`).join("")}</div>`;

const suggestionsPanel = () => `<section class="rail-card panel"><div class="rail-heading"><h3>Suggested</h3><a>See all</a></div>${suggestions.map(([name, image]) => `<div class="suggestion"><img src="${asset(`profile/${image}`)}" alt="${name}"><div class="suggestion-copy"><strong>${name}</strong></div><button>Follow</button></div>`).join("")}</section>`;

const completionPanel = () => `<section class="completion panel"><div class="completion-top"><span>Complete profile</span><b>50%</b></div><div class="progress-track"><span></span></div><div class="missing"><span>${icon("map-point-linear")}Location</span><span>${icon("phone-linear")}Contact number</span><span>${icon("link-linear")}Social link</span></div></section>`;

const pageHeading = `<header class="page-heading"><h1>My profile</h1><p>Manage your public identity, preferences, and activity.</p></header>`;
const nav = dashboardSidebar();
const topbar = dashboardHeader();

const variants = [
  {
    name: "Identity First",
    html: `<div class="screen"><div class="dash-shell">${nav}<div class="dash-main">${topbar}<main class="dashboard-content v1">${pageHeading}<div class="profile-layout"><div class="profile-primary">${profileCard()}${tastePanel()}<section class="publication-panel panel">${tabs()}${postCards()}</section></div><aside class="profile-rail">${suggestionsPanel()}${completionPanel()}</aside></div></main></div></div></div>`,
    css: `${dashboardBase}.dashboard-content{padding-top:26px}.profile-layout{display:grid;grid-template-columns:minmax(0,1fr) 275px;gap:16px;align-items:start}.profile-primary{display:grid;gap:14px}.profile-card{min-height:154px}.profile-actions{display:flex;gap:7px}.profile-actions .action-primary{min-height:34px;padding-inline:13px;font-size:10px}.profile-actions .icon{width:13px;height:13px}.profile-actions .round-action{width:32px;height:32px}.profile-actions .round-action .icon{width:16px;height:16px}.taste-panel{padding:16px 18px}.text-action{display:inline-flex;align-items:center;gap:6px;background:transparent;color:var(--pink);font-size:10px;font-weight:650}.text-action .icon{width:13px;height:13px}.publication-panel{padding:14px}.publication-panel .profile-tabs{margin-bottom:14px}.profile-tabs .icon{width:14px;height:14px}.post-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.post-card img{height:142px}.profile-rail{gap:14px}`,
  },
  {
    name: "Taste Collection",
    html: `<div class="screen"><div class="dash-shell">${nav}<div class="dash-main">${topbar}<main class="dashboard-content v2">${pageHeading}<section class="profile-banner panel">${profileCard("banner-profile")}<div class="banner-note"></div></section><div class="profile-layout">${tastePanel()}<aside class="profile-rail">${completionPanel()}${suggestionsPanel()}</aside></div><section class="publication-panel panel"><div class="publication-heading"><div><h2>Publications</h2></div><span class="count-badge">4</span></div>${tabs()}${postCards("post-grid-wide")}</section></main></div></div></div>`,
    css: `${dashboardBase}.dashboard-content{padding-top:24px}.profile-banner{display:block;padding:13px}.banner-profile{box-shadow:none;padding:12px 10px;min-height:145px}.banner-profile>img{width:82px;height:82px}.banner-note{align-self:center;padding:8px 14px 8px 18px;box-shadow:inset 1px 0 rgba(25,20,24,.055)}.banner-note p{margin:8px 0 0;color:var(--muted);font-size:10px;line-height:1.6}.profile-layout{display:grid;grid-template-columns:minmax(0,1fr) 255px;gap:14px;align-items:start;margin-top:14px}.taste-panel{padding:17px 18px}.taste-grid{grid-template-columns:repeat(5,minmax(0,1fr));gap:13px 10px}.taste .taste-icon{width:45px;height:45px}.profile-rail{gap:12px}.profile-rail .completion{order:0}.profile-rail .rail-card{order:1}.publication-panel{margin-top:14px;padding:16px}.publication-heading{display:flex;align-items:end;justify-content:space-between;margin:0 0 12px}.publication-heading h2{margin:4px 0 0;font-size:17px}.publication-panel .profile-tabs{margin-bottom:13px}.profile-tabs .icon{width:14px;height:14px}.post-grid-wide{grid-template-columns:repeat(2,minmax(0,1fr))}.post-card img{height:122px}.profile-actions{display:flex;gap:7px}.profile-actions .action-primary{min-height:33px;padding-inline:12px;font-size:10px}.profile-actions .icon{width:13px;height:13px}.profile-actions .round-action{width:31px;height:31px}.profile-actions .round-action .icon{width:16px;height:16px}`,
  },
  {
    name: "Community Profile",
    html: `<div class="screen"><div class="dash-shell">${nav}<div class="dash-main">${topbar}<main class="dashboard-content v3">${pageHeading}<div class="profile-masthead">${profileCard("masthead-profile")}<div class="masthead-aside panel"><span class="eyebrow">Posts</span><div class="activity-number"><strong>4</strong></div></div></div><div class="community-layout"><aside class="profile-rail">${completionPanel()}${suggestionsPanel()}</aside><div class="community-main">${tastePanel()}<section class="publication-panel panel"><div class="publication-heading"><div><h2>Publications</h2></div><span class="count-badge">4</span></div>${tabs()}${postCards("post-grid-wide")}</section></div></div></main></div></div></div>`,
    css: `${dashboardBase}.dashboard-content{padding-top:24px}.profile-masthead{display:grid;grid-template-columns:minmax(0,1fr) 240px;gap:14px}.masthead-profile{min-height:150px;padding:20px}.masthead-aside{display:flex;flex-direction:column;justify-content:center;padding:18px}.activity-number{display:flex;align-items:baseline;gap:8px;margin:8px 0;color:var(--muted);font-size:10px}.activity-number strong{color:var(--ink);font-size:30px;letter-spacing:-.04em}.mini-stats{display:flex;gap:11px;padding-top:10px;box-shadow:inset 0 1px rgba(25,20,24,.05)}.mini-stats span{display:grid;gap:2px;color:var(--muted);font-size:8px}.mini-stats b{color:var(--ink);font-size:11px}.community-layout{display:grid;grid-template-columns:260px minmax(0,1fr);gap:14px;margin-top:14px;align-items:start}.profile-rail{gap:12px}.community-main{display:grid;gap:14px}.taste-panel{padding:15px 18px}.taste-grid{grid-template-columns:repeat(5,minmax(0,1fr));gap:11px 8px}.taste .taste-icon{width:42px;height:42px}.publication-panel{padding:15px}.publication-heading{display:flex;align-items:end;justify-content:space-between;margin:0 0 12px}.publication-heading h2{margin:4px 0 0;font-size:17px}.publication-panel .profile-tabs{margin-bottom:12px}.profile-tabs .icon{width:14px;height:14px}.post-grid-wide{grid-template-columns:repeat(2,minmax(0,1fr))}.post-card img{height:126px}.profile-actions{display:flex;gap:7px}.profile-actions .action-primary{min-height:33px;padding-inline:12px;font-size:10px}.profile-actions .icon{width:13px;height:13px}.profile-actions .round-action{width:31px;height:31px;font-size:16px;letter-spacing:-2px}`,
  },
];

export default {
  section: "user-profile-fullpage",
  title: "User profile: three full-page variations",
  note: "Three complete dashboard profile compositions based on the provided profile screenshot. Names, profile copy, counts, taste labels, completion details, and publication titles match visible app content. Portraits are cropped from the supplied screenshot; post photos come from live public blog records.",
  frame: { width: 1440, height: 1020 },
  cols: 3,
  accent: "hsl(336 100% 63%)",
  base: dashboardBase,
  variants,
};
