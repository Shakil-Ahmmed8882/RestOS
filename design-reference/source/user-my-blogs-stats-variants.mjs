const pink='hsl(336 100% 63%)';
const rows=[['Total','—'],['Approved','—'],['Pending','—']];
const item=(x)=>`<article><small>${x[0]}</small><b>${x[1]}</b><i>✳</i></article>`;
const variants=[
 {name:'Three quiet tiles',html:`<main class="tiles">${rows.map(item).join('')}</main>`,css:`.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.tiles article{padding:16px;background:white;border-radius:17px;box-shadow:0 0 0 1px #e7e7e7}.tiles small{display:block;color:#777;font-size:10px;text-transform:uppercase;letter-spacing:.08em}.tiles b{display:block;font-size:25px;margin-top:16px}.tiles i{float:right;color:${pink};font-style:normal}`},
 {name:'Inline counters',html:`<main class="inline">${rows.map(item).join('')}</main>`,css:`.inline{display:grid;grid-template-columns:repeat(3,1fr);gap:0;background:white;border-radius:17px;box-shadow:0 0 0 1px #e7e7e7}.inline article{padding:15px;display:flex;align-items:center;gap:12px}.inline article+article{box-shadow:inset 1px 0 #eee}.inline small{font-size:10px;color:#777}.inline b{font-size:20px;margin-left:auto}.inline i{color:${pink};font-style:normal}`},
 {name:'Status-led strip',html:`<main class="strip">${rows.map(item).join('')}</main>`,css:`.strip{display:flex;gap:9px}.strip article{flex:1;padding:12px 15px;background:#f9f9f6;border-radius:14px;display:grid;grid-template-columns:1fr auto;align-items:center}.strip small{font-size:10px;color:#777}.strip b{grid-column:1;font-size:20px;margin-top:8px}.strip i{grid-column:2;grid-row:1/3;color:${pink};font-style:normal}`},
];
const base=`*{box-sizing:border-box}body{margin:0;background:#fff;color:#1a1a1a;font-family:Geist,Inter,system-ui,Arial,sans-serif;padding:20px}`;
export default {section:'user-my-blogs-stats',title:'My blogs status summary',note:'Three light layouts for the source metrics Total, Approved, and Pending. API counts are unavailable, so values stay neutral.',frame:{width:780,height:280},cols:2,accent:pink,base,variants};
