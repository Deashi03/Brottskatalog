// Bygger lagar-data-25.js: namn, SFS-nummer och kapitelrubriker för varje författning som har brott i katalogen.
// Lagnamn och kapitelrubriker hämtas ur Lagbokens data:  node scripts/build_lagar_25.mjs ../Lagbok
// Kör efter att brott ur en ny författning eller ett nytt kapitel har lagts till, och därefter build_shell_17.mjs.
import fs from 'node:fs';import path from 'node:path';
import { loadCatalog } from './lagar25_catalog.mjs';
const root=path.resolve(import.meta.dirname,'..'),lagbok=path.resolve(process.argv[2]||path.join(root,'../Lagbok'));
const {W,base}=loadCatalog(root);
const {lawKey,chapterOf}=W.BK_LAGAR25;
// Namn som inte går att härleda ur källorna.
const TITLE={TBL:['','Trafikbrottslagen'],RTVL:['','Radio- och tv-lagen'],LRO:['Lagen om ','ansvar och ersättning vid radiologiska olyckor']};
const PRE=/^((?:Lagen|Förordningen|Kungörelsen) (?:om|med|angående)\s+(?:(?:straff|förbud|skydd|åtgärder|vissa|visst|viss|den|särskild|särskilda|bestämmelser|för|mot|om) )*)(.+)$/;
const laws={};
for(const c of base){
 const k=lawKey(c),sfs=[c.lawCompletenessSourceURL,c.sourceURL,c.statuteSource].map(u=>/sfs-(\d{4})-(\d+)/.exec(u||'')).find(Boolean);
 if(!sfs)throw Error('SFS-nummer saknas: '+c.id);
 const l=laws[k]??={sfs:sfs[1]+':'+sfs[2],ch:new Set(),ref:c.ref};
 if(l.sfs!==sfs[1]+':'+sfs[2])throw Error('Två SFS-nummer för '+k);
 const n=chapterOf(c);if(n)l.ch.add(n);
}
const out={};
for(const k of Object.keys(laws).sort((a,b)=>a.localeCompare(b,'sv'))){
 const l=laws[k],f=path.join(lagbok,'data/laws',l.sfs.replace(':','-')+'.json');
 const src=fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):null;
 const own=/(lagen|förordningen|balken)$/i.test(k)&&!/^(Lagen|Förordningen)\b/.test(k);
 const full=/^(Lagen|Förordningen)\b/.test(k)||own?k:src?.title||k;
 const m=TITLE[k]?[0,...TITLE[k]]:PRE.exec(full)||[0,'',full];
 const official=(src?.officialTitle||l.ref.replace(/ \d+( [a-z])?([:–§ ].*)?$/,'')).trim();
 const ch={};
 if(l.ch.size>1)for(const n of [...l.ch].sort((a,b)=>parseInt(a)-parseInt(b))){
  const t=src?.chapters.find(x=>x.number===n)?.title;if(!t)throw Error('Kapitelrubrik saknas: '+k+' '+n);
  ch[n]=t.replace(/^Om\s+/,'').replace(/^./,s=>s.toLocaleUpperCase('sv')).replace(/m\. ?m\./,'m.m.');
 }
 out[k]=[m[1],m[2],l.sfs,official,ch];
}
fs.writeFileSync(path.join(root,'lagar-data-25.js'),'/* Genererad av scripts/build_lagar_25.mjs – redigera inte för hand.\n * nyckel (som i kortens lagrum): [nedtonad början, namn att sortera på, SFS, officiell rubrik, {kapitel: rubrik} när brotten finns i flera kapitel] */\nwindow.BK_LAGAR_DATA25={\n'+Object.entries(out).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n};\n');
console.log('BUILT lagar-data-25.js: '+Object.keys(out).length+' författningar, '+Object.values(out).filter(v=>Object.keys(v[4]).length).length+' med kapitelvy');
