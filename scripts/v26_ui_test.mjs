import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
// 2.6–3.0: Lär dig brotten i iPhone-bredd: startvyn, väljaren, frågetyperna, inlärningen, svarsvyn, resultatet och repetitionen. Med BK_SHOTS=<mapp> sparas skärmbilder.
let chromium;try{({chromium}=await import('playwright'));}catch{({chromium}=createRequire('/')('playwright'));}
const url=process.env.BK_URL||'http://127.0.0.1:8765/',shots=process.env.BK_SHOTS;
const browser=await chromium.launch({headless:true,args:['--no-sandbox']}),errors=[];
try{
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:shots?2:1,isMobile:true,hasTouch:true});
 page.on('pageerror',e=>errors.push(e.message));
 if(shots&&process.env.BK_DARK)await page.addInitScript(()=>localStorage.setItem('brottskatalog.steg1.theme','"dark"'));
 const snap=async n=>{await page.waitForTimeout(450);if(shots)await page.screenshot({path:shots+'/'+n+'.png'});};
 const fits=async m=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('.ova26-row,.ova26-opt,.ova26-start,.ova26-open,.ova30-val>button,.ova30-liten,.ova26-why')].every(r=>r.getBoundingClientRect().right<=innerWidth)),true,'ryms i bredd: '+m);
 const ready=()=>page.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});
 const O=f=>page.evaluate(f),txt=s=>page.locator(s).first().innerText();
 // Ett gammalt val och gammal övningshistorik från en tidigare version.
 await page.addInitScript(()=>{if(!localStorage.getItem('brottskatalog.ova26.stats')){localStorage.setItem('brottskatalog.ova26.sel','["stold","ran"]');localStorage.setItem('brottskatalog.ova26.stats','{"v03-mord:abc":[1,0,1,1]}');}});
 await page.goto(url+'#lagar');await ready();
 const pos=await O(()=>{const h=document.querySelector('.section-heading h2').getBoundingClientRect(),b=document.querySelector('[data-ova-open]').getBoundingClientRect();return Math.abs((h.top+h.bottom)/2-(b.top+b.bottom)/2)<12&&b.left>h.right;});
 assert.ok(pos,'knappen på samma rad som Viktigast, till höger');await snap('1-lagar');
 // ---------- Startvyn ----------
 await page.locator('[data-ova-open]').click();await page.waitForSelector('.ova30-val');
 assert.deepEqual(await page.locator('.ova30-val b').allInnerTexts(),['Lär dig och öva','Repetera på brotten','Öva tvångsmedel']);await fits('start');await snap('2-start');
 // ---------- Väljaren: inget är valt ----------
 await page.locator('[data-ova-nytt]').click();await page.waitForSelector('.ova26-tree');
 assert.equal(await txt('.ova26-len span'),'Inget valt','inget brott är ifyllt, inte heller ett sparat val');
 assert.equal(await page.locator('.ova26-check.on,.ova26-check.part').count(),0);assert.equal(await page.locator('.ova26-start').isDisabled(),true);
 const N=await O(()=>Object.keys(window.BK_OVNING_DATA26.sets).length);
 await page.locator('[data-ova-alla="1"]').click();assert.equal(await txt('.ova26-len span'),N+' brott valda');
 await page.locator('[data-ova-alla="0"]').click();assert.equal(await txt('.ova26-len span'),'Inget valt');
 await page.locator('[data-ova-toggle]').first().click();await page.locator('.ova26-row.sub').nth(5).locator('.ova26-check').click();
 assert.equal(await txt('.ova26-len span'),'14 brott valda');
 await page.locator('.ova26-row.sub').nth(5).locator('[data-ova-toggle]').click();await fits('väljaren');await snap('3-valj');
 await page.locator('.ova26-row.leaf .ova26-check').first().click();
 assert.equal(await page.locator('.ova26-row.sub').nth(5).locator('.ova26-check').getAttribute('aria-checked'),'mixed');
 await page.locator('.ova26-leaves [data-ova-set][data-on="0"]').click();
 for(const i of [0,1,2,3])await page.locator('.ova26-row.leaf .ova26-check').nth(i).click();
 assert.equal(await txt('.ova26-len span'),'4 brott valda');
 // ---------- Frågetyper ----------
 await page.locator('.ova26-start').click();await page.waitForSelector('[data-ova-typ]');
 assert.equal(await page.locator('.ova26-check[data-ova-typ].on').count(),7,'alla frågetyper är valda från början');await fits('typer');await snap('4-typer');
 await page.locator('[data-ova-typalla="0"]').click();assert.equal(await page.locator('[data-ova-start]').isDisabled(),true,'ingen typ vald: start är avstängd');
 await page.locator('.ova26-check[data-ova-typ="straff"]').click();assert.match(await txt('.ova26-len span'),/^\d+ frågor$/);
 await page.locator('.ova26-check[data-ova-lara="0"]').click();await page.locator('[data-ova-start]').click();await page.waitForSelector('.ova26-opt');
 assert.ok(await O(()=>window.BK_OVNING26.state.qs.length>=4&&window.BK_OVNING26.state.qs.every(x=>x.q.t==='straff')),'bara straffskalefrågor');
 await page.locator('.ova26-top [data-ova-go]').click();await page.waitForSelector('.ova30-val');
 // ---------- Inlärning: fyra steg per brott, frågor efter tre brott ----------
 await page.locator('[data-ova-nytt]').click();assert.equal(await txt('.ova26-len span'),'Inget valt');
 await page.locator('[data-ova-toggle]').first().click();await page.locator('.ova26-row.sub').nth(5).locator('[data-ova-toggle]').click();
 for(const i of [0,1,2,3])await page.locator('.ova26-row.leaf .ova26-check').nth(i).click();
 await page.locator('.ova26-start').click();await page.locator('[data-ova-typalla="1"]').click();await page.locator('.ova26-check[data-ova-lara="1"]').click();await page.locator('[data-ova-size="kort"]').click();
 await page.locator('[data-ova-start]').click();await page.waitForSelector('.ova30-steg');
 const ids=await O(()=>JSON.parse(localStorage.getItem('brottskatalog.ova26.lar')).ids);assert.equal(ids.length,4);
 for(let b=0;b<3;b++){for(let s=0;s<4;s++){
   assert.match(await txt('.ova30-steg'),new RegExp('Steg '+(s+1)+' av 4'));await fits('inlärning '+s);if(b===0)await snap('5-lar-'+(s+1));
   if(b===1&&s===2){await page.reload();await ready();await page.waitForSelector('.ova30-steg');assert.match(await txt('.ova30-steg'),/Steg 3 av 4/,'inlärningen fortsätter där den avbröts');}
   await page.locator('[data-ova-lar-nasta]').click();}}
 await page.waitForSelector('.ova26-opt');
 assert.ok(await page.evaluate(l=>window.BK_OVNING26.state.qs.every(x=>l.includes(x.q.for||x.q.crime)),ids.slice(0,3)),'frågorna gäller de tre brotten som just lästes');
 // ---------- Svarsvyn ----------
 const tap=async right=>{const x=await O(()=>{const s=window.BK_OVNING26.state,q=s.qs[s.i];return {m:!!q.q.m,ok:q.opts.map(a=>a.ok)};});
  if(x.m){const want=right?x.ok:x.ok.map((v,i)=>i===x.ok.indexOf(false));for(let i=0;i<want.length;i++)if(want[i])await page.locator('.ova26-opt').nth(i).click();await page.locator('[data-ova-submit]').click();}
  else await page.locator('.ova26-opt').nth(x.ok.indexOf(right)).click();
  await page.waitForSelector('.ova26-fb');await page.waitForTimeout(350);
  // Förklaringen ligger inne i alternativets ruta, och Rätt eller Fel syns ovanför Nästa utan att man rullar.
  const v=await O(()=>{const o=[...document.querySelectorAll('.ova26-opt')],f=document.querySelector('.ova26-fb').getBoundingClientRect(),n=document.querySelector('[data-ova-next]').getBoundingClientRect();
   return {loose:[...document.querySelectorAll('.ova26-why')].filter(w=>!w.closest('.ova26-opt')).length,why:o.map(x=>!!x.querySelector('.ova26-why')),in:o.every(x=>{const r=x.getBoundingClientRect();return [...x.querySelectorAll('span')].every(s=>{const q=s.getBoundingClientRect();return q.bottom<=r.bottom+.5&&q.right<=r.right+.5;});}),seen:f.top>0&&f.bottom<=n.top+1&&n.bottom<=innerHeight};});
  assert.ok(!v.loose&&v.in&&v.seen,'svarsvyn: '+JSON.stringify(v));assert.equal(v.why.filter(Boolean).length,x.m?x.ok.length:right?1:2);await fits('svar');
  return x.m;};
 const n=await O(()=>window.BK_OVNING26.state.qs.length);
 await tap(true);assert.equal(await txt('.ova26-fb h3'),'Rätt');assert.match(await txt('.ova26-src'),/Källa: /);await snap('6-ratt');
 await page.locator('.ova26-opt').first().click({force:true});assert.equal(await O(()=>window.BK_OVNING26.state.right),1,'ett andra tryck räknas inte');
 await page.locator('[data-ova-next]').click();const multi=await tap(false);assert.equal(await txt('.ova26-fb h3'),'Fel');
 if(!multi){await page.locator('[data-ova-allwhy]').click();assert.equal(await page.locator('.ova26-opt .ova26-why').count(),4);}
 await page.locator('[data-ova-flag]').click();assert.equal(await txt('[data-ova-flag]'),'Flaggad');await snap('7-fel');
 assert.equal(await O(()=>window.BK_OVNING26.state.qs.length),n+1,'frågan som blev fel har lagts sist');
 for(let i=2;i<n;i++){await page.locator('[data-ova-next]').click();await tap(true);}
 await page.locator('[data-ova-next]').click();assert.match(await txt('.ova26-card .kicker'),/^IGEN/i);await tap(true);
 await page.locator('[data-ova-next]').click();await page.waitForSelector('.ova26-score');assert.equal(await txt('.ova26-score strong'),(n-1)+' av '+n);
 assert.match(await txt('.ova30-not'),/3 brott ligger nu i repetitionen/);await fits('resultat');await snap('8-resultat');
 // Fortsätt med det fjärde brottet, och hoppa över det med ”Jag kan redan”.
 await page.locator('.ova26-bar [data-ova-lar-fort]').click();await page.waitForSelector('.ova30-steg');assert.equal(await txt('.ova26-top span'),'4/4');
 await page.locator('[data-ova-lar-kan]').click();await page.waitForSelector('.ova26-opt');
 assert.ok(await page.evaluate(id=>window.BK_OVNING26.state.qs.every(x=>(x.q.for||x.q.crime)===id),ids[3]));
 await page.locator('.ova26-top [data-ova-go]').click();await page.waitForSelector('.ova30-val');assert.equal(await page.locator('[data-ova-lar-fort]').count(),1,'ett avbrutet brott kan fortsättas');
 // ---------- Flervalsfrågan ----------
 await page.evaluate(()=>{const O=window.BK_OVNING26;O.start([O.questionsFor('grov-skadegorelse').find(q=>q.m)]);});await page.waitForSelector('.ova26-opt.multi');
 assert.equal(await page.locator('[data-ova-submit]').isDisabled(),true);await tap(false);assert.match(await txt('.ova26-fb'),/Du hittade 0 av \d som stämmer, och 1 som inte stämmer/);
 assert.ok((await txt('.ova26-opts')).includes('Du missade den här.'));await snap('9-flerval-fel');
 await page.locator('[data-ova-next]').click();await tap(true);await page.locator('[data-ova-next]').click();await page.waitForSelector('.ova26-score');
 // ---------- Repetitionen ----------
 await page.goto(url+'#ova/rep');await ready();await page.waitForSelector('.ova30-not');
 assert.match(await txt('main'),/Inget att repetera nu/);assert.match(await txt('main'),/Du har övat på 1 brott tidigare/);await snap('10-repetera');
 await page.locator('[data-ova-rep-gamla]').click();assert.ok(await O(()=>window.BK_OVNING26.rep.has('v03-mord')));assert.match(await txt('main'),/1 brott att repetera nu/,'ett tillagt brott kan repeteras direkt');
 await page.locator('[data-ova-go="#ova/lista"]').click();await page.waitForSelector('#ova30-sok');
 const before=await page.locator('[data-ova-rep-ta]').count();await page.locator('[data-ova-rep-ta]').first().click();assert.equal(await page.locator('[data-ova-rep-ta]').count(),before-1);
 await page.locator('#ova30-sok').fill('förtal');await page.waitForSelector('[data-ova-rep-add]');await fits('lista');await snap('11-lista');
 await page.locator('[data-ova-rep-add]').first().click();assert.equal(await page.locator('[data-ova-rep-ta]').count(),before);
 await page.goto(url+'#ova/rep');await ready();await page.locator('[data-ova-rep-start]').click();await page.waitForSelector('.ova26-opt');
 for(;;){await tap(true);await page.locator('[data-ova-next]').click();if(await page.locator('.ova26-score').count())break;}
 await page.locator('[data-ova-go="#ova/rep"]').click();await page.waitForSelector('.ova30-not');assert.match(await txt('main'),/Inget att repetera nu/);
 // Knappen på brottskortet.
 await page.goto(url+'#brott/stold');await ready();const has=await O(()=>window.BK_OVNING26.rep.has('stold'));await page.locator('[data-ova-kort]').click();assert.equal(await O(()=>window.BK_OVNING26.rep.has('stold')),!has);
 // Laddas sidan om mitt i ett pass kommer man till startvyn, inte till en tom sida.
 await page.goto(url+'#ova/pass');await ready();await page.waitForSelector('.ova30-val');assert.match(await txt('.ova26-flags b'),/1 flaggad/);
 await page.locator('[data-ova-go="#ova/tvang"]').click();await page.locator('[data-ova-size="normal"]').click();await page.locator('[data-ova-tvang]').click();await page.waitForSelector('.ova26-opt');assert.equal(await O(()=>window.BK_OVNING26.state.qs.length),20);await tap(false);
 assert.deepEqual(errors,[]);
 console.log('PASS v26 UI (3.1)');
}finally{await browser.close();}
