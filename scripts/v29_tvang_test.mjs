import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {fileURLToPath,pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
// 2.9: Öva tvångsmedel. Fristående frågor om rättegångsbalken 23–28 kap. och JO-beslut: form, källor, täckning och ett pass på iPhone-bredd.
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const w={};vm.runInNewContext(fs.readFileSync(path.join(root,'ovning-data-26.js'),'utf8'),{window:w});
const T=w.BK_OVNING_DATA26.tvang,bad=[];
const blad=JSON.parse(fs.readFileSync(path.join(root,'kallor/blad/jo-tvangsmedel.json'),'utf8')).fall;
assert.ok(Array.isArray(T)&&T.length>=60,'minst 60 frågor om tvångsmedel: '+(T&&T.length));
const seen=new Set(),chapters=new Set();
for(const q of T){
 const where=q.q.slice(0,60);
 if(seen.has(q.q))bad.push(where+': frågan finns två gånger');seen.add(q.q);
 if(!/^RB \d+(–\d+)? kap\.$/.test(q.g))bad.push(where+': g ska ange kapitel');
 if(![1,2,3].includes(q.n))bad.push(where+': nivå saknas');
 if(!/\?$/.test(q.q))bad.push(where+': frågan ska sluta med frågetecken');
 if(q.a.length!==4||new Set(q.a.map(a=>a[0])).size!==4)bad.push(where+': fyra olika svarsalternativ krävs');
 for(const a of q.a){if(a[0].startsWith('@'))bad.push(where+': brotts-id hör inte hemma här');if(a[1].length<15||!/[.!?]$/.test(a[1]))bad.push(where+': förklaring saknas eller är för kort: '+a[0]);}
 // Det rätta svaret får inte avslöjas av att det är mycket längre än de andra.
 const longest=Math.max(...q.a.slice(1).map(a=>a[0].length));
 if(q.a[0][0].length>longest*1.5)bad.push(where+': rätt svar är mer än en halv gång längre än det längsta felaktiga');
 const rb=[...q.s.matchAll(/(\d+):\d+/g)].map(m=>+m[1]);
 if(!/RB \d+:\d+/.test(q.s))bad.push(where+': källan ska ange lagrum i rättegångsbalken');
 rb.forEach(n=>{if(n<23||n>28)bad.push(where+': lagrum utanför 23–28 kap.');chapters.add(n);});
 const jo=[...JSON.stringify(q).matchAll(/JO dnr (\d+-\d{4})/g)].map(m=>m[1]);
 if(q.k==='jo'){
  if(!/JO dnr \d+-\d{4}/.test(q.s))bad.push(where+': märkt JO men källan anger inget diarienummer');
  if(/JO/.test(q.q)||q.a.some(x=>/\bJO\b/.test(x[0])))bad.push(where+': frågan och svarsalternativen får inte kräva att man har läst JO-beslutet');
  if(!/JO/.test(q.a[0][1]))bad.push(where+': JO-beslutet ska anges i förklaringen till det rätta svaret');
 }else if(q.k!==undefined||jo.length)bad.push(where+': JO-beslut får bara åberopas i frågor märkta k:jo');
 for(const d of jo){const f=blad['jo/'+d];if(!f)bad.push(where+': JO dnr '+d+' finns inte i källbladet');else if(f.status!=='last')bad.push(where+': JO dnr '+d+' är inte antecknat som läst');}
}
for(let n=23;n<=28;n++)if(!chapters.has(n))bad.push('RB '+n+' kap. saknar frågor');
assert.deepEqual(bad,[],'\n'+bad.join('\n'));
const jo=T.filter(q=>q.k==='jo').length;assert.ok(jo>=20,'minst 20 bedömningsfrågor ur JO-beslut: '+jo);

let chromium;try{({chromium}=await import('playwright'));}catch{({chromium}=createRequire('/')('playwright'));}
const b=await chromium.launch({args:['--no-sandbox']}),errors=[];
try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});p.on('pageerror',e=>errors.push(e.message));
 await p.goto(pathToFileURL(path.join(root,'index.html')).href+'#ova/tvang');await p.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});
 const r=await p.evaluate(()=>{const O=window.BK_OVNING26,all=O.tvangAll(),kort=O.buildTvang('kort',{}),normal=O.buildTvang('normal',{}),allt=O.buildTvang('allt',{});
  const miss=all[all.length-1],st={};all.forEach(q=>st[q.id]=[1,0,1,Date.now()]);st[miss.id]=[0,1,0,1];
  return {n:all.length,uniq:new Set(all.map(q=>q.id)).size,kort:kort.length,normal:normal.length,allt:allt.length,levels:normal.map(q=>q.n),again:O.buildTvang('kort',st).some(q=>q.id===miss.id),
   crime:O.buildSession(['stold'],'allt',{}).some(q=>String(q.id).startsWith('tv:'))};});
 assert.equal(r.n,T.length);assert.equal(r.uniq,r.n);assert.equal(r.kort,10);assert.equal(r.normal,20);assert.equal(r.allt,r.n);
 assert.deepEqual(r.levels,[...r.levels].sort(),'lättast först');assert.ok(r.again,'en missad fråga kommer tillbaka');assert.ok(!r.crime,'de fristående frågorna blandas inte in i brottspassen');
 await p.waitForSelector('[data-ova-tvang]');
 assert.ok((await p.locator('[data-ova-tvang]').innerText()).includes('Öva tvångsmedel'));
 assert.equal(await p.evaluate(()=>{const r=document.querySelector('[data-ova-tvang]').getBoundingClientRect();return r.right<=innerWidth&&r.height>=44;}),true,'knappen ryms och går att träffa');
 await p.locator('[data-ova-size="kort"]').click();await p.locator('[data-ova-tvang]').click();await p.waitForSelector('.ova26-opt');
 assert.match(await p.locator('.ova26-card .kicker').innerText(),/^Tvångsmedel · RB \d+(–\d+)? kap\.$/i);
 assert.equal(await p.locator('.ova26-opt').count(),4);
 // Svara fel på alla tio och kontrollera förklaring, källa, flaggning och sammanställningen.
 let joLabel=false;
 for(let i=0;i<10;i++){
  const k=await p.evaluate(()=>{const x=window.BK_OVNING26.state;return {bad:x.qs[x.i].opts.findIndex(a=>!a.ok),jo:x.qs[x.i].q.k==='jo'};});
  await p.locator('.ova26-opt').nth(k.bad).click();await p.waitForSelector('.ova26-fb.bad');
  const fb=await p.locator('.ova26-card').innerText();assert.ok(/Rätt svar/.test(fb)&&/Källa: .*RB \d+:\d+/.test(fb),'förklaring och källa visas: '+fb.slice(0,80));
  if(k.jo){assert.ok(fb.includes('Bedömning ur ett JO-beslut')&&/JO dnr \d+-\d{4}/.test(fb));joLabel=true;}
  if(i===0){await p.locator('[data-ova-flag]').click();assert.equal(await p.locator('[data-ova-flag]').innerText(),'Flaggad');}
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'ryms i bredd');
  await p.locator('[data-ova-next]').click();
 }
 // 2.10: de tio frågor som blev fel kommer tillbaka innan passet avslutas. Svara rätt på dem.
 for(let i=0;i<10;i++){assert.match(await p.locator('.ova26-card .kicker').innerText(),/^IGEN/i);
  const k=await p.evaluate(()=>{const s=window.BK_OVNING26.state;return s.qs[s.i].opts.findIndex(o=>o.ok);});
  await p.locator('.ova26-opt').nth(k).click();await p.waitForSelector('.ova26-fb');await p.locator('[data-ova-next]').click();}
 await p.waitForSelector('.ova26-missed');
 assert.equal(await p.locator('.ova26-missed > div').count(),10);
 assert.match(await p.locator('.ova26-missed b').first().innerText(),/^RB \d+(–\d+)? kap\.$/);
 assert.match(await p.evaluate(()=>JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>/flags/.test(k))))[0].brott),/^RB /);
 assert.deepEqual(errors,[]);
 console.log('PASS v29 tvångsmedel: '+T.length+' frågor ('+jo+' ur JO-beslut), RB 23–28 kap. täckta, pass och sammanställning fungerar'+(joLabel?'':' (inget JO-fall i det slumpade passet)'));
}finally{await b.close();}
