import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
// 2.6: Lär dig brotten i iPhone-bredd: knappen, väljaren, ett pass och resultatet. Med BK_SHOTS=<mapp> sparas skärmbilder.
let chromium;try{({chromium}=await import('playwright'));}catch{({chromium}=createRequire('/')('playwright'));}
const url=process.env.BK_URL||'http://127.0.0.1:8765/',shots=process.env.BK_SHOTS;
const browser=await chromium.launch({headless:true,args:['--no-sandbox']}),errors=[];
try{
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:shots?2:1,isMobile:true,hasTouch:true});
 page.on('pageerror',e=>errors.push(e.message));
 if(shots&&process.env.BK_DARK)await page.addInitScript(()=>localStorage.setItem('brottskatalog.steg1.theme','"dark"'));
 const snap=async n=>{await page.waitForTimeout(450);if(shots)await page.screenshot({path:shots+'/'+n+'.png'});};
 const fits=async m=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('.ova26-row,.ova26-opt,.ova26-start,.ova26-open')].every(r=>r.getBoundingClientRect().right<=innerWidth)),true,'ryms i bredd: '+m);
 await page.goto(url+'#lagar');await page.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});
 // Knappen sitter till höger om rubriken Viktigast.
 const pos=await page.evaluate(()=>{const h=document.querySelector('.section-heading h2').getBoundingClientRect(),b=document.querySelector('[data-ova-open]').getBoundingClientRect();return {same:Math.abs((h.top+h.bottom)/2-(b.top+b.bottom)/2)<12,right:b.left>h.right,h:b.height};});
 assert.ok(pos.same&&pos.right,'knappen på samma rad som Viktigast, till höger');
 await fits('lagar');await snap('1-lagar');
 await page.locator('[data-ova-open]').click();await page.waitForSelector('.ova26-tree');
 assert.equal(await page.locator('.lag25-title').innerText(),'Lär dig brotten');
 assert.equal(await page.locator('.ova26-law').count(),2);
 assert.equal(await page.locator('.ova26-bar .ova26-start').isDisabled(),true,'inget valt: start är avstängd');
 // Hela lagen med ett tryck.
 await page.locator('.ova26-law').nth(1).locator('.ova26-check').first().click();
 assert.match(await page.locator('.ova26-len span').innerText(),/^2 brott · \d+ frågor$/);
 // Öppna brottsbalken, välj hela 8 kap. (fjärde kapitlet i listan, efter 3, 4 och 6 kap.), öppna kapitlet och ta bort ett brott.
 await page.locator('[data-ova-toggle]').first().click();
 await page.locator('.ova26-row.sub').nth(3).locator('.ova26-check').click();
 assert.match(await page.locator('.ova26-len span').innerText(),/^16 brott/);
 await page.locator('.ova26-row.sub').nth(3).locator('[data-ova-toggle]').click();
 assert.equal(await page.locator('.ova26-row.leaf').count(),14);
 await fits('väljaren');await snap('2-valj');
 await page.locator('.ova26-row.leaf .ova26-check').first().click();
 assert.match(await page.locator('.ova26-len span').innerText(),/^15 brott/);
 assert.equal(await page.locator('.ova26-row.sub').nth(3).locator('.ova26-check').getAttribute('aria-checked'),'mixed');
 await page.locator('.ova26-row.leaf .ova26-check').first().click();
 // 2.7: Avmarkera alla i det öppnade kapitlet, välj två brott och markera sedan alla igen.
 await page.locator('.ova26-leaves [data-ova-set][data-on="0"]').click();
 assert.match(await page.locator('.ova26-len span').innerText(),/^2 brott/,'bara knivlagen är kvar');
 await page.locator('.ova26-row.leaf .ova26-check').nth(1).click();await page.locator('.ova26-row.leaf .ova26-check').nth(4).click();
 assert.match(await page.locator('.ova26-len span').innerText(),/^4 brott/);
 await page.locator('.ova26-leaves [data-ova-set][data-on="1"]').click();
 assert.match(await page.locator('.ova26-len span').innerText(),/^16 brott/);
 await page.locator('.ova26-law').nth(1).locator('.ova26-check').first().click();
 await page.locator('.ova26-leaves [data-ova-set][data-on="0"]').click();
 await page.locator('.ova26-row.leaf .ova26-check').nth(0).click();await page.locator('.ova26-row.leaf .ova26-check').nth(1).click();
 await page.locator('[data-ova-size="normal"]').click();
 assert.equal(await page.locator('.ova26-len span').innerText(),'2 brott · 12 frågor');
 // 2.7: Läs in dig visar de valda korten före övningen.
 await page.locator('.ova26-bar .ova26-start').click();await page.waitForSelector('.ova26-read');
 assert.equal(await page.locator('.lag25-title').innerText(),'Läs in dig');
 assert.equal(await page.locator('.ova26-read').count(),2);
 assert.ok((await page.locator('.ova26-read').first().innerText()).includes('LAGTEXT'));
 await fits('läs in dig');await snap('2b-las-in-dig');
 await page.locator('[data-ova-start]').click();await page.waitForSelector('.ova26-opt');
 // 2.7: minst två typexempel per brott, och raden högst upp ligger utanför den rullande ytan.
 const plan=await page.evaluate(()=>{const S=window.BK_OVNING26.state,by={};S.qs.forEach(x=>{const k=x.q.crime;by[k]=by[k]||{typ:0,tvang:0,n:0};by[k].n++;if(x.q.t==='typ')by[k].typ++;if(x.q.t==='tvang')by[k].tvang++;});
  const top=document.querySelector('.ova26-top');return {by:Object.values(by),outside:top.parentElement.id==='app'&&!top.closest('main'),emoji:/\p{Extended_Pictographic}/u.test(top.textContent),svg:!!top.querySelector('[data-ova-sound] svg')};});
 assert.equal(plan.by.length,2);assert.ok(plan.by.every(x=>x.typ>=2&&x.tvang>=1&&x.n===6),'två typexempel och en tvångsmedelsfråga per brott: '+JSON.stringify(plan.by));
 assert.ok(plan.outside&&!plan.emoji&&plan.svg,'fast överkant med ritad ikon');
 assert.equal(await page.locator('.ova26-opt').count(),4);await fits('fråga');await snap('3-fraga');
 // Svara rätt på första, fel på andra, sedan rätt på resten.
 const tap=async right=>{const i=await page.evaluate(r=>{const x=window.BK_OVNING26.state,o=x.qs[x.i].opts;return o.findIndex(a=>a.ok===r);},right);await page.locator('.ova26-opt').nth(i).click();await page.waitForSelector('.ova26-fb');};
 await tap(true);assert.equal(await page.locator('.ova26-fb h3').innerText(),'Rätt');
 assert.ok((await page.locator('.ova26-fb small').innerText()).startsWith('Källa: '));
 await fits('rätt');await snap('4-ratt');
 await page.locator('.ova26-opt').first().click({force:true});assert.equal(await page.evaluate(()=>window.BK_OVNING26.state.right),1,'ett andra tryck räknas inte');
 await page.locator('[data-ova-next]').click();
 await tap(false);assert.equal(await page.locator('.ova26-fb h3').innerText(),'Fel');
 assert.match(await page.locator('.ova26-fb').innerText(),/Rätt svar: /);
 await page.locator('[data-ova-allwhy]').click();assert.equal(await page.locator('.ova26-why').count(),2,'förklaring till de två övriga alternativen');
 await page.locator('[data-ova-flag]').click();assert.equal(await page.locator('[data-ova-flag]').innerText(),'Flaggad');
 await fits('fel');await snap('5-fel');
 for(let i=2;i<12;i++){await page.locator('[data-ova-next]').click();await tap(true);}
 await page.locator('[data-ova-next]').click();await page.waitForSelector('.ova26-score');
 assert.equal(await page.locator('.ova26-score strong').innerText(),'11 av 12');
 assert.equal(await page.locator('.ova26-missed > div').count(),1);await fits('resultat');await snap('6-resultat');
 await page.locator('[data-ova-retry]').click();await page.waitForSelector('.ova26-opt');
 assert.equal(await page.evaluate(()=>window.BK_OVNING26.state.qs.length),1);
 await page.locator('[data-ova-go="#ova"]').first().click();await page.waitForSelector('.ova26-tree');
 assert.equal(await page.locator('.ova26-flags b').innerText(),'1 flaggad fråga');
 assert.match(await page.locator('.ova26-len span').innerText(),/^2 brott/,'valet finns kvar');
 // Laddas sidan om mitt i ett pass kommer man till väljaren, inte till en tom sida.
 await page.goto(url+'#ova/pass');await page.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});await page.waitForSelector('.ova26-tree');
 await page.locator('[data-ova-go="#lagar"]').click();await page.waitForSelector('.lag25-row');
 assert.deepEqual(errors,[]);
 console.log('PASS v26 UI');
}finally{await browser.close();}
