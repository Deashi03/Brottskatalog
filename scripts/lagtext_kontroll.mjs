// Jämför lagtexten på alla brottskort utanför brottsbalken med riksdagens text i den lydelse som gäller en viss dag.
//   node scripts/lagtext_kontroll.mjs [ÅÅÅÅ-MM-DD] [katalog för nedladdade lagar]
// Kräver Playwright och nät till data.riksdagen.se. Skriver ut kort som avviker. Ändrar ingenting.
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {promisify} from 'node:util';import {execFile} from 'node:child_process';
import {pathToFileURL} from 'node:url';import {chromium} from 'playwright';
const root=path.resolve(import.meta.dirname,'..'),dag=process.argv[2]||new Date().toISOString().slice(0,10),dir=process.argv[3]||path.join(os.tmpdir(),'lagtext-'+dag),kor=promisify(execFile);
if(!/^\d{4}-\d\d-\d\d$/.test(dag))throw Error('Ange dagen som ÅÅÅÅ-MM-DD');
fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch();let kort;
try{const p=await b.newPage();await p.goto(pathToFileURL(path.join(root,'index.html')).href);await p.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});
 kort=await p.evaluate(()=>BK_APP17.crimes.filter(c=>c.law&&!c.stageType&&BK_LAGAR25.lawKey(c)!=='BrB').map(c=>({id:c.id,ref:c.shortRef,law:c.law,sfs:((JSON.stringify([c.lawCompletenessSourceURL,c.sourceURL,c.lawSource,c.statuteSource]).match(/sfs-(\d{4}-\d+)/)||[])[1]||(String(c.ref||'').match(/\b\d{4}:\d+\b/)||[''])[0]).replace('-',':')})));
}finally{await b.close();}
const sfs=[...new Set(kort.map(c=>c.sfs).filter(Boolean))],fel=[],ko=[...sfs];
await Promise.all(Array.from({length:8},async()=>{for(let s;(s=ko.shift());){const f=path.join(dir,s.replace(':','-')+'.txt');
 if(!fs.existsSync(f)||fs.statSync(f).size<300)await kor('curl',['-sSfL','--retry','3','-o',f,'https://data.riksdagen.se/dokument/sfs-'+s.replace(':','-')+'.text']).catch(()=>fel.push(s));}}));
const rensa=s=>s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/(Lag|Förordning) \(\d{4}:\d+\)\.?/g,'').toLowerCase().replace(/[^0-9a-zåäöé§]+/g,'');
// Riksdagens text innehåller både gällande och kommande lydelser, märkta /Upphör att gälla U:datum/ och /Träder i kraft I:datum/.
const gallande=t=>t.replace(/\r/g,'').split(/\n(?=\s*(?:\d+ kap\. )?(?:\/[^/\n]*\/\s*)?\d+(?: [a-z])? § )/).filter(s=>{const h=s.slice(0,160),u=h.match(/\/Upphör att gälla U:(\d{4}-\d\d-\d\d)/),i=h.match(/\/Träder i kraft I:(\d{4}-\d\d-\d\d|den)/);return !(u&&u[1]<=dag)&&!(i&&(i[1]==='den'||i[1]>dag));}).join('\n').replace(/\/(?:Upphör|Träder|Ny beteckning)[^/]{0,80}\//g,'');
const text={};let ok=0;const avviker=[];
for(const c of kort){const f=path.join(dir,c.sfs.replace(':','-')+'.txt');if(!c.sfs||!fs.existsSync(f)){avviker.push(c.ref+' ('+c.id+'): lagtexten kunde inte hämtas');continue;}
 const t=text[c.sfs]??=rensa(gallande(fs.readFileSync(f,'utf8'))),delar=c.law.split(/(?<=[.:;])\s+|\n/).filter(p=>rensa(p).length>20),brist=delar.filter(p=>!t.includes(rensa(p)));
 if(brist.length)avviker.push(c.ref+' ('+c.id+'): '+brist[0].trim().slice(0,160));else ok++;}
console.log(kort.length+' kort, '+sfs.length+' författningar, lydelse '+dag+': '+ok+' stämmer, '+avviker.length+' avviker');
for(const a of avviker)console.log('- '+a);if(fel.length)console.log('Kunde inte hämtas: '+fel.join(', '));
process.exitCode=avviker.length?1:0;
