import assert from 'node:assert/strict';
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';
// 2.3: checklista för unga misstänkta (LuL).
const root=path.resolve(import.meta.dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const html=read('index.html'),sw=read('service-worker.js');
const scripts=[...html.matchAll(/<script\s+src="([^"]+)"/g)].map(m=>m[1]);
const inline=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
assert.ok(scripts.includes('./lul-23.js')&&sw.includes('./lul-23.js'));
assert.ok(html.includes("window.BK_RELEASE = '2.3.1';")&&sw.includes("'brottskatalog-v231-20261216'"));
assert.ok(html.indexOf('id="sec-utland22"')<html.indexOf('id="sec-lul23"')&&html.indexOf('id="sec-lul23"')<html.indexOf("accordion('preskription'"),'ordning: utomlands, ung misstänkt, preskription');
const ctx=vm.createContext({window:{},console:{log:()=>{},warn:()=>{},error:()=>{}}});
for(const i of [1,2,3])vm.runInContext(inline[i],ctx);
for(const s of scripts)vm.runInContext(read(s),ctx,{filename:s});
const W=ctx.window;
const crimes=W.BK_DATA.crimes.filter(W.BK_CATALOG_SELECTION15.included)
 .concat((W.BK_TRAFFIC16.entries||[]).filter(c=>!W.BK_DATA.crimes.some(x=>x.title.toLocaleLowerCase('sv')===c.title.toLocaleLowerCase('sv'))))
 .concat(W.BK_SPECIAL19.entries).concat(W.BK_STAGES20.entries);
const byId=Object.fromEntries(crimes.map(c=>[c.id,c]));W.BK_APP17={crimes};
const U=W.BK_LUL23;
for(const [n,t] of Object.entries(U.tables))for(const id of t)assert.ok(byId[id]&&!byId[id].stageType,n+': okänt kort '+id);
const res=(id,a)=>{const x=U.assess(byId[id],a);assert.ok(x.result,'resultat för '+id+' '+JSON.stringify(a));return x.result;};
const text=r=>r.sections.map(s=>s.h+'\n'+s.items.map(i=>'['+i[0]+'] '+i[1]+' {'+i[2].map(x=>x.t).join(', ')+'} '+(i[3]||[]).join(' ')).join('\n')).join('\n');
const has=(r,kind,needle)=>r.sections.some(s=>s.items.some(i=>i[0]===kind&&(i[1]+' '+i[2].map(x=>x.t).join(' ')).includes(needle)));

// Frågorna: ålder, för 14-åringar med tillräckligt allvarligt brott även datum, läget just nu, förhör och sedan det som beror på regelverket.
const walk=(id,ans)=>{const a={},p=[];for(let i=0;i<12;i++){const x=U.assess(typeof id==='string'?byId[id]:id,a);if(x.result)return p;p.push(x.question.id);assert.equal(x.step,p.length,'stegnummer');a[x.question.id]=ans[x.question.id];}throw new Error('slinga');};
assert.equal(walk('stold',{age:'15',status:'gripen',interview:true,confessed:true}).join(),'age,status,interview,confessed');
assert.equal(walk('stold',{age:'14',status:'fri',interview:false,socReq:false,force:false}).join(),'age,status,interview,socReq,force','14 år och stöld: datumet spelar ingen roll');
assert.equal(walk('v03-mord',{age:'14',after:true,status:'gripen',interview:true,confessed:false}).join(),'age,after,status,interview,confessed');
assert.equal(walk('v03-mord',{age:'14',after:false,status:'gripen',interview:true,force:false}).join(),'age,after,status,interview,force');
assert.equal(walk('stold',{age:'12',taken:true,interview:true,socReq:true,force:true}).join(),'age,taken,interview,socReq,force');
assert.equal(walk('v03-mord',{age:'u12',taken:false,interview:false,force:false}).join(),'age,taken,interview,force','allvarligt brott: ingen fråga om socialnämndens begäran');
// Under 14 år tas gripande inte upp, varken i frågan eller i checklistan.
for(const age of ['u12','12']){
 const q=U.assess(byId.stold,{age}).question;assert.equal(q.id,'taken');assert.ok(!/grip/i.test(q.text+q.hint));
 for(const id of ['stold','v03-mord'])for(const taken of [true,false]){const t=JSON.stringify(U.assess(byId[id],{age,taken,interview:true,socReq:false,force:true}).result.sections);assert.ok(!/\bgrip|\bgrep/i.test(t),'gripande nämns inte under 14 år: '+id);}
}
assert.ok(U.assess(byId.stold,{age:'14'}).question.options.some(o=>o[0]==='gripen'));
for(const q of Object.values(U.Q))assert.ok(q.text.endsWith('?')&&q.text.length<=85&&q.info.t.length&&q.info.src,q.text);

// Vilket regelverk som gäller.
const Y={status:'fri',interview:false,confessed:false},C={taken:false,status:'fri',interview:false,socReq:false,force:false};
assert.equal(res('stold',{age:'15',...Y}).regime,'vuxen');
assert.equal(res('stold',{age:'14',...C}).regime,'barn','14 år och stöld: inte straffmyndig');
assert.equal(res('v03-mord',{age:'14',after:true,...Y}).regime,'vuxen','14 år, mord efter 2026-09-10');
assert.equal(res('v03-mord',{age:'14',after:false,...C}).regime,'barn','brott före 2026-09-10');
assert.equal(res('v03-mord',{age:'12',...C}).regime,'barn');
const fm=crimes.find(c=>c.stageParentId==='v03-mord'&&c.stageType==='forsok');
assert.equal(U.assess(fm,{age:'14'}).question.id,'after','försök till mord omfattas (BrB 1:6 andra stycket 2)');
assert.ok(U.card(byId['grovt-ran']).min4&&!U.card(byId.ran).min4&&U.card(byId.ran).min1&&!U.card(byId.stold).min1);

// 15–17 år, gripen för stöld, förhör nu, har erkänt.
let r=res('stold',{age:'15',status:'gripen',interview:true,confessed:true});
for(const [k,n] of [['ska','LuL 5 §'],['ska','LuL 6 §'],['ska','LuL 7 §'],['ska','LuL 24 §'],['ska','LuL 11 §'],['tid','LuL 4 §'],['inte','LuL 6 a §'],['far','LuL 14 §'],['tid','LuL 23 §'],['far','LuL 13 §'],['far','medling'],['inte','delgivningsförhör'],['ska','Anmäl gripandet']])
 assert.ok(has(r,k,n),'15–17 gripen: '+k+' '+n);
assert.ok(text(r).includes('frihetsberövandet och skälen'));
// Svaren gör checklistan snävare.
r=res('stold',{age:'15',status:'fri',interview:false,confessed:false});
assert.ok(!r.sections.some(s=>/Gripen|Medtagen/.test(s.h))&&!has(r,'ska','LuL 7 §')&&!has(r,'far','LuL 13 §')&&!has(r,'far','medling')&&has(r,'ska','LuL 24 §')&&has(r,'ska','LuL 5 §'),'på fri fot, inget förhör, inte erkänt');
r=res('stold',{age:'15',status:'forhor',interview:true,confessed:false});
assert.ok(has(r,'tid','RB 23:9')&&has(r,'far','LuL 14 §')&&!has(r,'ska','Anmäl gripandet')&&!has(r,'tid','LuL 23 §')&&!has(r,'inte','delgivningsförhör'),'medtagen: tidsgräns och överlämnande, inte anhållande');
// Ringa stöld: försvarare behövs normalt inte, men alltid för den som är gripen.
r=res('ringa-stold',{age:'15',status:'fri',interview:true,confessed:false});assert.ok(has(r,'far','utan försvarare'));
r=res('ringa-stold',{age:'15',status:'gripen',interview:true,confessed:false});assert.ok(!has(r,'far','utan försvarare')&&text(r).includes('behöver alltid försvarare'));
// Bötesbrott: reglerna som kräver att fängelse kan följa tas inte med.
const fine=crimes.find(c=>!c.stageType&&c.penaltyRange&&Number(c.penaltyRange.max)===0&&!c.penaltyRange.life);
r=U.assess(fine,{age:'15',status:'fri',interview:true,confessed:false}).result;
assert.ok(!has(r,'ska','LuL 6 §')&&!has(r,'ska','LuL 7 §')&&!has(r,'tid','LuL 4 §')&&has(r,'ska','LuL 5 §'),'bötesbrott: '+fine.id);
// 14 år som kan dömas: särskilt avsnitt, och uppmaningen i 13 § gäller bara den som fyllt 15.
r=res('v03-mord',{age:'14',after:true,status:'gripen',interview:true,confessed:true});
assert.ok(r.sections[0].h.startsWith('14 år')&&!has(r,'far','LuL 13 §')&&text(r).includes('absoluta undantagsfall')&&text(r).includes('två och en halv månad'));

// Under 15 år.
r=res('v03-mord',{age:'12',taken:true,interview:true,force:true});
for(const [k,n] of [['ska','En utredning ska inledas'],['ska','LuL 33 §'],['ska','LuL 34 §'],['ska','FUK 15 §'],['ska','LuL 32 a §'],['tid','RB 23:9'],['far','LuL 14 §'],['inte','arrest'],['inte','Anhållande'],['far','LuL 36 §'],['tid','LuL 36 a §'],['far','LuL 36 k §'],['ska','LuL 36 d §'],['ska','LuL 37 §'],['ska','LuL 38 §'],['tid','tre månader']])
 assert.ok(has(r,k,n),'under 15, mord: '+k+' '+n);
assert.ok(!has(r,'far','LuL 13 §')&&!has(r,'ska','LuL 24 §')&&!has(r,'tid','LuL 4 §'),'reglerna för 15–17 år gäller inte barn under 15');
r=res('v03-mord',{age:'12',taken:false,interview:false,force:false});
assert.ok(!r.sections.some(s=>s.h==='Tvångsmedel'||s.h==='Förhör')&&has(r,'ska','LuL 32 a §')&&!has(r,'far','LuL 14 §')&&has(r,'inte','arrest'),'inget förhör, inga tvångsmedel: avsnitten utgår men biträdet står kvar');
r=res('stold',{age:'12',taken:false,interview:false,socReq:true,force:false});
assert.ok(has(r,'far','Socialnämnden har begärt')&&!has(r,'inte','inte begärt')&&!has(r,'ska','En utredning ska inledas'));
r=res('stold',{age:'12',taken:false,interview:false,socReq:false,force:true});
assert.ok(has(r,'inte','inte begärt')&&has(r,'far','ändå inledas')&&!has(r,'tid','LuL 36 a §')&&!has(r,'far','LuL 36 k §'));
r=res('stold',{age:'u12',taken:false,interview:false,socReq:true,force:false});assert.ok(has(r,'inte','under 12 år'));
r=res('v03-mord',{age:'u12',taken:false,interview:false,force:false});assert.ok(!has(r,'inte','under 12 år')&&has(r,'ska','En utredning ska inledas'),'presumtionsregeln gäller även under 12 år');
r=res('ringa-narkotikabrott-bruk',{age:'12',taken:false,interview:false,socReq:false,force:true});assert.ok(has(r,'far','LuL 36 b §'));
assert.ok(!has(res('stold',{age:'12',taken:false,interview:false,socReq:false,force:true}),'far','LuL 36 b §'));
// En 14-åring som inte kan dömas kan vara gripen: då tas beslutet om frigivning upp.
r=res('stold',{age:'14',status:'gripen',interview:false,socReq:false,force:false});assert.ok(has(r,'ska','gripna barnet')&&has(r,'tid','RB 23:9'));

// Varje rad har typ, text som är en mening, och minst en källa. Lagrum i LuL, RB och FUK går att öppna.
let rows=0;
for(const id of ['stold','ringa-stold','v03-mord','ran','ringa-narkotikabrott-bruk',fine.id,'v15-cover-upplopp'])
 for(const age of ['u12','12','14','15'])for(const status of ['gripen','forhor','fri'])for(const yes of [true,false]){
  const x=U.assess(byId[id],{age,after:yes,status,taken:status!=='fri',interview:yes,confessed:yes,socReq:!yes,force:yes}).result;assert.ok(x&&x.sections.length>=3&&x.intro,id+' '+age);
  for(const s of x.sections)for(const [k,t,src,more] of s.items){rows++;
   assert.ok(U.LABEL[k],'typ');assert.ok(/[.!]$/.test(t)&&t.length<=330,'rad: '+t);assert.ok(src.length,'källa saknas: '+t);
   for(const q of src){assert.ok(q.t);if(q.sfs)assert.ok(/^\d{4}-\d+$/.test(q.sfs)&&q.para);}
   for(const m of more||[])assert.ok(/[.!]$/.test(m),'mer: '+m);
   assert.ok(!/brott som anges i lagtexten|enligt lagtexten/i.test(t));
  }
  const h=U.render(byId[id],{age,after:yes,status,taken:status!=='fri',interview:yes,confessed:yes,socReq:!yes,force:yes});assert.ok(h.includes('data-online22="1964-167|')&&h.includes('lul23-tag'));
 }
assert.ok(res('v15-cover-upplopp',{age:'15',...Y}).unknown,'villkorad straffskala märks ut');
assert.ok(U.render(byId.stold,{}).includes('data-value="14"')&&U.render(byId.stold,{age:'15'}).includes('data-value="gripen"')&&U.render(byId.stold,{age:'12'}).includes('data-lul23="yes"'));
const fs1=crimes.find(c=>c.stageParentId==='ringa-stold'&&c.stageType==='forsok');
assert.ok(!U.available(fs1)&&U.available(byId.stold));
console.log('v23_test OK',rows,'rader kontrollerade');
