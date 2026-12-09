const pink='hsl(336 100% 63%)';
const entries=[['Lifetime spent','৳—','— confirmed'],['Completed','—','Paid orders'],['Awaiting payment','—','Resume below'],['Orders placed','—','৳— total']];
const card=(x)=>`<article><small>${x[0]}</small><b>${x[1]}</b><span>${x[2]}</span></article>`;
const variants=[
 {name:'Four metric cards',html:`<main class="grid">${entries.map(card).join('')}</main>`,css:`.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}article{padding:14px;background:white;border-radius:16px;box-shadow:0 0 0 1px #e7e7e7}small,span{display:block;color:#777;font-size:9px}b{display:block;font-size:20px;margin:16px 0 4px}`},
 {name:'Payment summary rail',html:`<main class="rail">${entries.map(card).join('')}</main>`,css:`.rail{display:flex;gap:8px}article{flex:1;padding:12px;background:#fafaf7;border-radius:14px}small{font-size:9px;color:#777;min-height:24px}b{font-size:18px;display:block;margin:10px 0 3px}span{font-size:8px;color:#777}`},
 {name:'Amounts in focus',html:`<main class="focus">${entries.map(card).join('')}</main>`,css:`.focus{display:grid;grid-template-columns:1fr 1fr;gap:8px}article{display:grid;grid-template-columns:1fr auto;align-items:center;padding:13px 15px;background:white;border-radius:14px;box-shadow:0 0 0 1px #e7e7e7}small{font-size:9px;color:#777}b{grid-column:2;grid-row:1/3;font-size:20px}span{font-size:8px;color:#777;margin-top:5px}`},
];
const base=`*{box-sizing:border-box}body{margin:0;background:#fff;color:#1a1a1a;font-family:Geist,Inter,system-ui,Arial,sans-serif;padding:20px}`;
export default {section:'user-purchases-stats',title:'Purchases summary: light variations',note:'The source labels and hints are preserved. BDT totals and payment counts are unavailable, so all dynamic values are neutral dashes.',frame:{width:900,height:340},cols:2,accent:pink,base,variants};
