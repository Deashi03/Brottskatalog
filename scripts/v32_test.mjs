import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
// 3.2: texterna om rättsområden för lagarna som ännu saknar övningsfrågor, och källbladen för samma områden.
const root=new URL('../',import.meta.url),read=f=>fs.readFileSync(new URL(f,root),'utf8');
const html=read('index.html'),sw=read('service-worker.js');
assert.ok(html.indexOf('src="./rattsomrade-32.js"')>html.indexOf('src="./rattsomrade-31.js"')&&sw.includes('"./rattsomrade-32.js"'));
const b=await chromium.launch(process.env.BK_CHROME?{executablePath:process.env.BK_CHROME}:{});
try{const p=await (await b.newContext({serviceWorkers:'block'})).newPage(),err=[];p.on('pageerror',e=>err.push(String(e)));
await p.goto(process.env.BK_BASE_URL||'http://127.0.0.1:8765/');await p.waitForFunction(()=>window.BK_OVNING26&&window.BK_BOOT17?.ready===true);
const r=await p.evaluate(()=>{
 const O=BK_OVNING26,R=BK_OMRADE31,T=R.texter,svarta=/[—–→]|\b(ska skall|etc)\b/,antal={};
 for(const c of BK_APP17.crimes)if(!c.stageType){const k=BK_LAGAR25.lawKey(c);if(k!=='BrB')antal[k]=(antal[k]||0)+1;}
 const plats={};for(const [id,l] of Object.entries(R.omraden))for(const k of l)(plats[k]??=[]).push(id);
 const text=Object.fromEntries(Object.entries(R.omraden).map(([id,l])=>[id,T[l[0]]]));
 return {antal,plats,omraden:R.omraden,saknar:Object.keys(antal).filter(k=>!T[k]),okanda:Object.keys(plats).filter(k=>!antal[k]),dubbla:Object.keys(plats).filter(k=>plats[k].length>1),
  olika:Object.entries(R.omraden).filter(([id,l])=>l.some(k=>T[k]!==text[id])).map(x=>x[0]),vapen:T['Vapenförordningen']===T.VapenL,
  ord:Object.fromEntries(Object.entries(text).map(([id,v])=>[id,O.ordI(v)])),
  brist:Object.entries(text).filter(([,v])=>!v.namn||!v.ingress||v.delar.length<5||v.begrepp.length<5||v.kallor.length<3||v.delar.filter(d=>d[0]==='Historia').length!==1||v.delar.at(-1)[0]!=='Så tänker du i en verklig situation'||v.kallor.some(k=>!/^https:\/\//.test(k[1]))||svarta.test(JSON.stringify([v.namn,v.ingress,v.delar,v.begrepp]))).map(x=>x[0])};});
// Varje lag utanför brottsbalken har exakt en text, och varje text håller längden 350–750 ord.
assert.deepEqual([r.saknar,r.okanda,r.dubbla,r.olika,r.brist],[[],[],[],[],[]]);assert.ok(r.vapen);
for(const [id,n] of Object.entries(r.ord))assert.ok(n>=350&&n<=750,id+': '+n+' ord');
// Källbladen täcker samma lagar och säger vad som är läst.
const status={last:0,delvis:0,olast:0,ej:0};
for(const [id,lagar] of Object.entries(r.omraden)){const bl=JSON.parse(read('kallor/blad/omr-'+id+'.json'));
 assert.deepEqual(Object.keys(bl.forfattningar).sort(),[...lagar].sort(),id+': lagarna i källbladet');
 for(const [k,f] of Object.entries(bl.forfattningar)){assert.match(f.lydelse,/^\d{4}:\d+$/);assert.equal(f.brott,r.antal[k],k+': antal brott i källbladet');}
 for(const [k,f] of Object.entries(bl.fall)){assert.ok(f.status in status&&f.namn,id+' '+k);status[f.status]++;}}
// Två lagar med samma text: texten visas en gång per inlärning, före områdets första brott, och kommer tillbaka när man backar.
await p.evaluate(()=>{const T=BK_OMRADE31.texter,t=k=>BK_OVNING26.tree().find(x=>x.law.k===k).crimes[0].id;T.KnivL=T.SpelL;T['SjöL']=T.SpelL;
 localStorage.setItem('brottskatalog.ova26.lar',JSON.stringify({ids:[t('KnivL'),t('SjöL')],i:0,steg:0,typer:['typ']}));location.hash='#ova/lar';});
await p.waitForSelector('.ova31-text');assert.match(await p.locator('.ova31-text h1').innerText(),/Spel om pengar/);
await p.locator('.ova26-start[data-ova-omr-klar]').click();await p.waitForSelector('.ova30-steg');
await p.locator('[data-ova-lar-bak]').click();await p.waitForSelector('.ova31-text');await p.locator('.ova26-start[data-ova-omr-klar]').click();
for(let i=0;i<4;i++)await p.locator('[data-ova-lar-nasta]').click();
await p.waitForFunction(()=>/^2\/2$/.test(document.querySelector('.ova26-top>span')?.innerText));assert.equal(await p.locator('.ova31-text').count(),0,'samma text visas inte två gånger');
assert.deepEqual(err,[]);
console.log('PASS v32',JSON.stringify({lagar:Object.keys(r.plats).length,ord:[Math.min(...Object.values(r.ord)),Math.max(...Object.values(r.ord))],status}));}finally{await b.close();}
