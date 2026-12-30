import assert from 'node:assert/strict';
import { chromium } from 'playwright';
// 2.5: fliken Lagar i iPhone-bredd. Med BK_SHOTS=<mapp> sparas skärmbilder.
const url=process.env.BK_URL||'http://127.0.0.1:8765/',shots=process.env.BK_SHOTS;
const browser=await chromium.launch({headless:true,args:['--no-sandbox']}),errors=[];
try{
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:shots?2:1,isMobile:true,hasTouch:true});
 page.on('pageerror',e=>errors.push(e.message));
 if(shots)await page.addInitScript(()=>localStorage.setItem('brottskatalog.steg1.theme','"dark"'));
 const snap=async n=>{await page.waitForTimeout(400);if(shots)await page.screenshot({path:shots+'/'+n+'.png'});};
 const fits=async m=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('.lag25-row,.crime-card')].every(r=>r.getBoundingClientRect().right<=innerWidth)),true,'ryms i bredd: '+m);
 const title=async()=>{await page.waitForTimeout(120);return page.locator('.lag25-title').innerText();}; // hashchange kommer efter trycket
 // Tryck på fliken innan modulerna är klara ska också fungera.
 await page.goto(url);await page.locator('[data-tab="lagar"]').click();
 await page.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});
 await page.waitForSelector('.lag25-row');
 assert.equal(await page.locator('.bottom-nav .nav-item').count(),4);
 assert.equal((await page.locator('.bottom-nav .active').innerText()).trim(),'Lagar');
 assert.equal(await page.locator('.section-heading h2').first().innerText(),'Viktigast');
 await fits('laglistan');await snap('lagar');
 assert.equal(await page.locator('.lag25-rail').isVisible(),false,'registret visas först i den långa listan');
 // Lag → kapitel → brott → tillbaka hela vägen
 await page.locator('[data-lag="1962-700"]').first().click();
 assert.equal(await title(),'Brottsbalken');assert.equal(await page.locator('.lag25-row').count(),21);await fits('kapitel');await snap('kapitel');
 await page.locator('[data-lag="1962-700/8"]').click();
 assert.match(await title(),/^8 kap\. Stöld, rån/);assert.equal(await page.locator('.crime-card').count(),14);await fits('brott');await snap('brott');
 await page.locator('.crime-card').nth(1).click();await page.waitForSelector('.detail-body');
 await page.locator('[data-action="back"]').click();assert.match(await title(),/^8 kap/);
 await page.locator('[data-lag-back]').click();assert.equal(await title(),'Brottsbalken');
 // Sök i lagen
 await page.locator('#lag25-search').fill('rån');await page.waitForTimeout(100);
 assert.ok(await page.locator('.crime-card').count()>0);assert.ok((await page.locator('.crime-ref').allInnerTexts()).every(t=>t.startsWith('BrB')));
 await page.locator('[data-lag-clear]').click();assert.equal(await page.locator('.lag25-row').count(),21);
 await page.locator('[data-lag-back]').click();
 // En lag med alla brott i ett kapitel går direkt till rubriceringarna
 await page.locator('[data-lag="2026-408"]').first().click();
 assert.equal(await title(),'Vapenlagen');assert.equal(await page.locator('.crime-card').count(),14);await snap('vapenlagen');
 await page.locator('[data-lag-back]').click();
 // Sök i alla lagar
 await page.locator('#lag25-search').fill('stöld');await page.waitForTimeout(100);
 assert.equal(await page.locator('.filter-strip').isVisible(),false);await fits('sökträffar');await snap('sok');
 await page.locator('.crime-card').first().click();await page.waitForSelector('.detail-body');await page.locator('[data-action="back"]').click();
 assert.equal(await page.locator('#lag25-search').inputValue(),'stöld','sökningen finns kvar efter ett öppnat brott');
 await page.locator('#lag25-search').fill('xyzq');await page.waitForTimeout(100);assert.equal(await page.locator('.empty h3').innerText(),'Inga träffar');
 await page.locator('[data-lag-clear]').click();
 // Filter
 await page.locator('[data-lag-category="Trafik"]').click();
 assert.equal(await page.locator('.section-heading h2').first().innerText(),'Trafik');assert.ok(await page.locator('.lag25-row').count()<100);await snap('trafik');
 await page.locator('[data-lag-category="Alla"]').click();
 // Bokstavsregister och bevarad plats i listan
 const main=page.locator('main.page');
 await main.evaluate(m=>m.scrollTop=2000);await page.waitForTimeout(150);
 await page.locator('[data-rail="S"]').click();await page.waitForTimeout(150);
 const at=await main.evaluate(m=>m.querySelector('[data-letter="S"]').getBoundingClientRect().top-m.getBoundingClientRect().top);
 assert.ok(at>=0&&at<40,'S ligger överst: '+at);await snap('register');
 const y=await main.evaluate(m=>m.scrollTop);
 const row=page.locator('.lag25-row').filter({hasText:'Sjölagen'}).last();
 await row.scrollIntoViewIfNeeded();const y2=await main.evaluate(m=>m.scrollTop);await row.click();assert.equal(await title(),'Sjölagen');
 await page.locator('[data-lag-back]').click();await page.waitForSelector('#lag25-all');
 const y3=await main.evaluate(m=>m.scrollTop);assert.ok(y>0&&Math.abs(y3-y2)<3,'samma plats i listan efter Tillbaka: '+y2+' och '+y3);
 // En författning med ett brott öppnar kortet direkt
 await page.locator('.lag25-row[data-open]').first().click();await page.waitForSelector('.detail-body');
 await page.locator('[data-action="back"]').click();await page.waitForSelector('#lag25-results');
 // Okänd adress ger laglistan, och fliken nollställer
 await page.goto(url+'#lag/finns-inte');await page.waitForSelector('.lag25-row');
 for(const w of [320,375]){await page.setViewportSize({width:w,height:667});await fits(w+' punkter');}
 assert.deepEqual(errors,[],'inga sidfel');
 console.log('PASS 2.5 Lagar i iPhone-bredd: flik, kapitel, sök, filter, register och tillbaka');
}finally{await browser.close();}
