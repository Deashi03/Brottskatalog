import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
// 3.1: frågornas ordning, texterna om rättsområden och häktningsvyns fyra grunder.
const root=new URL('../',import.meta.url),read=f=>fs.readFileSync(new URL(f,root),'utf8');
const html=read('index.html'),sw=read('service-worker.js');
assert.ok(html.includes('<script src="./rattsomrade-31.js"></script>')&&sw.includes('./rattsomrade-31.js'));
const b=await chromium.launch(process.env.BK_CHROME?{executablePath:process.env.BK_CHROME}:{});
try{const p=await (await b.newContext({serviceWorkers:'block'})).newPage(),err=[];p.on('pageerror',e=>err.push(String(e)));
await p.goto(process.env.BK_BASE_URL||'http://127.0.0.1:8765/');await p.waitForFunction(()=>window.BK_OVNING26);
const r=await p.evaluate(()=>{
 const O=BK_OVNING26,D=BK_OVNING_DATA26,bad=[],ids=O.tree().flatMap(t=>t.crimes.map(c=>c.id));let x=11;const rnd=()=>(x=(x*16807)%2147483647)/2147483647;
 const brott=q=>q.for||q.crime,falla=q=>O.arFalla({q});let pass=0,fallor=0,par=0,n=0;
 const kolla=(l,namn)=>{pass++;const from=O.FALLA_FRAN(l.length);
  l.forEach((q,i)=>{n++;if(falla(q)){fallor++;if(i<from&&l.some((y,j)=>j>=i&&!falla(y)))bad.push(namn+': fälla på plats '+(i+1)+' av '+l.length);}if(i&&brott(q)===brott(l[i-1]))par++;});
  if(l.length>1&&O.facit(l[0])==='inget'&&l.some(y=>!falla(y)&&O.facit(y)!=='inget'))bad.push(namn+': börjar med Inget brott');};
 for(let i=0;i+3<=ids.length;i+=3)for(const m of ['kort','normal'])for(const t of [undefined,['typ']])kolla(O.buildSession(ids.slice(i,i+3),m,{},rnd,1,t),ids[i]+' '+m);
 // De första brotten i 3 kap.: inte alla frågor om mord först.
 const tre=O.tree()[0].chapters[0].crimes.slice(0,3).map(c=>c.id),foljd=O.buildSession(tre,'normal',{},rnd,1).map(brott);
 for(let i=0;i<60;i++){const s=ids.slice(i*6,i*6+10);if(s.length>2)kolla(O.buildRep(s,{},rnd,1),'rep '+i);}
 const T=BK_OMRADE31.texter,utan=O.tree().filter(t=>t.law.k!=='BrB').map(t=>t.law.k);
 const svarta=/[—–→]|\b(ska skall|etc)\b/;
 return {bad,pass,fallor,andel:par/n,tre,foljd,utan,ord:Object.fromEntries(Object.entries(T).map(([k,v])=>[k,O.ordI(v)])),brist:Object.entries(T).filter(([,v])=>!v.namn||!v.ingress||v.delar.length<4||v.begrepp.length<5||v.kallor.length<3||!v.delar.some(d=>d[0]==='Historia')||v.kallor.some(k=>!/^https:\/\//.test(k[1]))||svarta.test(JSON.stringify([v.ingress,v.delar,v.begrepp]))).map(x=>x[0])};});
assert.deepEqual(r.bad,[]);assert.ok(r.fallor>100,'fällorna finns kvar: '+r.fallor);assert.ok(r.andel<.04,'samma brott två gånger i rad: '+r.andel);
assert.equal(new Set(r.foljd.slice(0,4)).size>=2,true,'mord, dråp och barnadråp ska blandas: '+r.foljd);
// Varje lag utanför brottsbalken som går att öva har en text på 350–750 ord.
for(const k of r.utan)assert.ok(r.ord[k]>=350&&r.ord[k]<=750,k+': '+r.ord[k]+' ord');
assert.deepEqual(r.brist,[]);
// Texten kommer före lagens första brott, går att hoppa över, och en fråga om ett annat brott kommer inte först efter inlärningen.
await p.evaluate(()=>{const t=BK_OVNING26.tree().find(x=>x.law.k==='NSL');localStorage.setItem('brottskatalog.ova26.lar',JSON.stringify({ids:t.crimes.slice(0,2).map(c=>c.id),i:0,steg:0,typer:['typ']}));location.hash='#ova/lar';});
await p.waitForSelector('.ova31-text');assert.equal(await p.locator('.ova30-steg').count(),0);assert.equal(await p.locator('[data-ova-omr-klar]').count(),2);
await p.locator('.ova30-kan[data-ova-omr-klar]').click();await p.waitForSelector('.ova30-steg');
await p.locator('[data-ova-lar-bak]').click();await p.waitForSelector('.ova31-text');await p.locator('.ova26-start[data-ova-omr-klar]').click();
await p.locator('[data-ova-lar-steg="2"]').click();assert.match(await p.locator('.ova30-steg').innerText(),/Steg 3 av 4/);
await p.locator('[data-ova-lar-nasta]').click();await p.locator('[data-ova-lar-nasta]').click();await p.waitForFunction(()=>/Steg 1 av 4/.test(document.querySelector('.ova30-steg')?.innerText));
assert.equal(await p.locator('.ova31-text').count(),0,'texten visas bara före lagens första brott');
// Från väljaren går texten att läsa när som helst.
await p.evaluate(()=>{location.hash='#ova/valj';});await p.locator('[data-ova-toggle="l:1994-1009"],[data-ova-toggle^="l:"]:has-text("Sjölagen")').first().click();
await p.locator('[data-ova-omr="SjöL"]').click();await p.waitForSelector('.ova31-text');assert.match(await p.locator('.ova31-text h1').innerText(),/till sjöss/);
// Häktningsvyn.
const h=await p.evaluate(()=>{const d=document.createElement('div');d.innerHTML=BK_KORT30.haktning(BK_DATA.crimes.find(c=>c.id==='stold')).body;return [...d.querySelectorAll('.custody-head')].map(x=>x.innerText||x.textContent);});
assert.deepEqual(h.map(x=>x.replace(/\s+/g,' ').trim()),['RB 24:1 första stycketHuvudregeln','RB 24:1 andra stycketHäktningspresumtion','RB 24:2Generalregeln','RB 24:3Utredningshäktning']);
assert.deepEqual(err,[]);
console.log('PASS v31',JSON.stringify({pass:r.pass,fallor:r.fallor,andel:+r.andel.toFixed(4),ord:r.ord}));}finally{await b.close();}
