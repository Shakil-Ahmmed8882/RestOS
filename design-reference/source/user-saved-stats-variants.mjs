const pink='hsl(336 100% 63%)';
const entries=[['Total saved','—'],['Blogs','—'],['Foods','—']];
const card=(x)=>`<article><small>${x[0]}</small><b>${x[1]}</b><i>✳</i></article>`;
const variants=[
 {name:'Three soft counters',html:`<main class="a">${entries.map(card).join('')}</main>`,css:`.a{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}article{padding:14px;background:white;border-radius:16px;box-shadow:0 0 0 1px #e7e7e7}small{display:block;color:#777;font-size:9px;text-transform:uppercase;letter-spacing:.07em}b{display:block;font-size:23px;margin-top:16px}i{float:right;color:${pink};font-style:normal}`},
 {name:'Inline collection totals',html:`<main class="b">${entries.map(card).join('')}</main>`,css:`.b{display:flex;background:white;border-radius:16px;box-shadow:0 0 0 1px #e7e7e7}.b article{flex:1;padding:15px}.b article+article{box-shadow:inset 1px 0 #eee}small{font-size:9px;color:#777}.b b{display:inline-block;font-size:21px;margin:9px 0 0}.b i{float:right;color:${pink};font-style:normal;margin-top:8px}`},
 {name:'Collection split',html:`<main class="c">${entries.map(card).join('')}</main>`,css:`.c{display:grid;grid-template-columns:1fr 1fr;gap:8px}.c article{display:flex;align-items:center;gap:12px;padding:12px;background:#fafaf7;border-radius:14px}.c article:first-child{grid-column:1/3;background:#fff0f6}.c small{font-size:9px;color:#777}.c b{font-size:21px;margin-left:auto}.c i{color:${pink};font-style:normal}`},
];
const base=`*{box-sizing:border-box}body{margin:0;background:#fff;color:#1a1a1a;font-family:Geist,Inter,system-ui,Arial,sans-serif;padding:20px}`;
export default {section:'user-saved-stats',title:'Saved collection summary',note:'The source metrics Total saved, Blogs, and Foods are preserved. API counts are unavailable, so values are neutral dashes.',frame:{width:780,height:280},cols:2,accent:pink,base,variants};
