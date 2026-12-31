import assert from 'node:assert/strict';
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';
// 2.4: Ung misstänkt – frågor med ett tryck, ingen onödig fråga, exakt besked för läget.
const root=path.resolve(import.meta.dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const html=read('index.html'),sw=read('service-worker.js');
const scripts=[...html.matchAll(/<script\s+src="([^"]+)"/g)].map(m=>m[1]);
const inline=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
assert.ok(scripts.includes('./lul-24.js')&&sw.includes('./lul-24.js'));
assert.ok(!scripts.includes('./lul-23.js')&&!sw.includes('./lul-23.js')&&!fs.existsSync(path.join(root,'lul-23.js')),'2.3-verktyget är borttaget');
assert.ok(html.includes("window.BK_RELEASE = '2.12';")&&sw.includes("'brottskatalog-v2120-20261231'"));
assert.ok(html.indexOf('id="sec-utland22"')<html.indexOf('id="sec-lul24"')&&html.indexOf('id="sec-lul24"')<html.indexOf("accordion('preskription'"),'ordning: utomlands, ung misstänkt, preskription');
assert.ok(html.includes('id="sec-fu18"'),'menyn FU-ledning och åklagarkontakt ligger kvar');
const ctx=vm.createContext({window:{},console:{log:()=>{},warn:()=>{},error:()=>{}}});
for(const i of [1,2,3])vm.runInContext(inline[i],ctx);
for(const s of scripts)vm.runInContext(read(s),ctx,{filename:s});
const W=ctx.window;
const crimes=W.BK_DATA.crimes.filter(W.BK_CATALOG_SELECTION15.included)
 .concat((W.BK_TRAFFIC16.entries||[]).filter(c=>!W.BK_DATA.crimes.some(x=>x.title.toLocaleLowerCase('sv')===c.title.toLocaleLowerCase('sv'))))
 .concat(W.BK_SPECIAL19.entries).concat(W.BK_STAGES20.entries);
const byId=Object.fromEntries(crimes.map(c=>[c.id,c]));W.BK_APP17={crimes};
const U=W.BK_LUL24,F=W.BK_FU18;
for(const [n,t] of Object.entries(U.tables))for(const id of t)assert.ok(byId[id]&&!byId[id].stageType,n+': okänt kort '+id);

// Listor från vm-kontexten jämförs som text.
const eqList=(a,b,m)=>assert.equal(a.join(' | '),b.join(' | '),m);
const opts=q=>q.options?q.options.map(o=>o[0]):[true,false];
// Det som räknas som resultat: besked, Gör nu, stopp och alla sidor. Meningen om läget upprepar bara svaren.
const sig=r=>JSON.stringify([r.regime,r.tiles,r.now,r.stop,r.topics]);
const rowsOf=r=>r.topics.flatMap(t=>t.groups.flatMap(g=>g.rows));
const text=r=>rowsOf(r).map(x=>'['+x.kind+'] '+x.title+' | '+x.text+' {'+x.src.map(s=>s.t).join(', ')+'} '+x.more.join(' ')).join('\n');
const has=(r,kind,needle)=>rowsOf(r).some(x=>x.kind===kind&&(x.title+' '+x.text+' '+x.src.map(s=>s.t).join(' ')).includes(needle));
const walk=(c,ans)=>{const a={},p=[];for(let i=0;i<40;i++){const x=U.assess(c,a);if(x.result)return {ids:p,result:x.result,ans:a};const q=x.question;p.push(q.id);assert.equal(x.step,p.length,'stegnummer');
 assert.ok(q.id in ans,'svar saknas för '+q.id+' efter '+p.join(','));a[q.id]=ans[q.id];}throw new Error('slinga');};

// ---------- Regel 1: ett tryck ----------
const seenQ=new Map();
function checkQuestion(q){
 if(seenQ.has(q.id+'|'+q.text+'|'+(q.options||[]).length+'|'+(q.items||[]).length))return;
 seenQ.set(q.id+'|'+q.text+'|'+(q.options||[]).length+'|'+(q.items||[]).length,q);
 const o=q.options||[];
 assert.ok(!q.options||(o.length>=2&&o.length<=4),'två till fyra svar: '+q.id);
 for(const x of o)assert.ok(String(x[1]).length<=58,'kort svarstext: '+x[1]);
 assert.ok(q.text.endsWith('?')&&q.text.length<=110,'frågan är en kort fråga: '+q.text);
 assert.ok(!q.hint||q.hint.length<=260,'kort stödtext: '+q.id);
 assert.ok(!q.items||q.items.length<=7,'högst sju punkter under en fråga: '+q.id);
 // Frågor som hämtas från FU-ledningsverktyget har den förklaring de har där.
 assert.ok(q.block&&(q.id.startsWith('fu_')||(q.info&&q.info.t.length&&q.info.src)),'block och förklaring: '+q.id);
}
for(const q of Object.values(U.Q))assert.ok(q.text.length<=85,'egen fråga högst 85 tecken: '+q.text);

// ---------- Regel 2: ingen onödig fråga ----------
// En fråga behövs om två av svaren ger olika resultat när resten av frågorna besvaras på samma sätt.
const policies=[(q,o)=>o[0],(q,o)=>o[o.length-1],(q,o)=>o[(q.id.length+q.text.length)%o.length],(q,o)=>o[(q.id.charCodeAt(q.id.length-1)+1)%o.length]];
function complete(c,a,pol){const b={...a};for(let i=0;i<40;i++){const x=U.assess(c,b);if(x.result)return sig(x.result);b[x.question.id]=pol(x.question,opts(x.question));}throw new Error('slinga');}
function needed(c,a,q){
 for(const pol of policies){const s=new Set(opts(q).map(o=>complete(c,{...a,[q.id]:o},pol)));if(s.size>1)return true;}
 return false;
}
let seed=20261221;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
function randomWalk(c,checkedStates){
 const a={};
 for(let i=0;i<40;i++){
  const x=U.assess(c,a);if(x.result)return {ans:a,result:x.result};
  const q=x.question;checkQuestion(q);
  const key=JSON.stringify(a)+q.id;
  if(!checkedStates.has(key)){checkedStates.add(key);assert.ok(needed(c,a,q),'onödig fråga '+q.id+' för '+c.id+' efter '+JSON.stringify(a));}
  const o=opts(q);a[q.id]=o[Math.floor(rnd()*o.length)];
 }
 throw new Error('slinga');
}
// Brott som ger samma frågor och samma regler prövas en gång. Det som skiljer brotten åt är det brottskortet avgör.
const profile=c=>{const k=U.card(c),cl=F.classify(c);return JSON.stringify([k.prison,k.over6m,k.min1,k.min4,k.noDefender,k.drugUse,k.unknown,cl?[cl.cls,cl.cond?cl.cond.q:null,!!cl.note]:null,cl?F.traits(c):null]);};
const reps=new Map();for(const c of crimes)if(U.available(c)){const p=profile(c);if(!reps.has(p))reps.set(p,c);}
assert.ok(reps.size>=20,'flera olika brottsprofiler: '+reps.size);
let walks=0,leadChecks=0;
for(const c of reps.values()){
 const states=new Set();
 for(let i=0;i<14;i++){
  const w=randomWalk(c,states);walks++;
  const r=w.result,f=r.facts,a=w.ans;
  // Ingen saknad fråga: svar som aldrig efterfrågades kan inte ändra resultatet.
  const extra={...a,age:a.age,after:'after' in a?a.after:true,reported:'reported' in a?a.reported:true,decision:'decision' in a?a.decision:'anhallen',socReq:'socReq' in a?a.socReq:'ja',ground:'ground' in a?a.ground:'medg',
   akHas:'akHas' in a?a.akHas:true,guardianWhy:'guardianWhy' in a?a.guardianWhy:'basta',soc:'soc' in a?a.soc:false,wantDef:'wantDef' in a?a.wantDef:true,defReq:'defReq' in a?a.defReq:true,defHere:'defHere' in a?a.defHere:true,
   socPresent:'socPresent' in a?a.socPresent:false,consent:'consent' in a?a.consent:false,counsel:'counsel' in a?a.counsel:true,confessed:'confessed' in a?a.confessed:true,force:'force' in a?a.force:true,forceKind:'forceKind' in a?a.forceKind:'vanliga',
   fu_narstaende:'fu_narstaende' in a?a.fu_narstaende:true,fu_tvm:'fu_tvm' in a?a.fu_tvm:true,fu_svar1:'fu_svar1' in a?a.fu_svar1:true};
  assert.equal(sig(U.assess(c,extra).result),sig(r),'ett svar som inte efterfrågades ändrade resultatet: '+c.id);
  // Samma besked som FU-ledningsverktyget för samma svar.
  if(f.lead&&!f.anhallen&&F.classify(c)){
   const fa={gripen:f.regime==='vuxen'&&f.gripenNow,misstankt:true,pol:false,polTjanst:false,ung:true,forsvarare:false,mal18:false};
   if(f.regime==='barn')fa.mal15=false;
   for(const [k,v] of Object.entries(a))if(k.startsWith('fu_')&&!k.startsWith('fu_svar'))fa[k.slice(3)]=v;
   if('fu_svar1' in a)fa.svar=a.fu_svar1||!!a.fu_svar2;
   const fr=F.assess(c,fa);assert.ok(fr.result,'FU-ledning ger resultat för '+c.id+': '+JSON.stringify(fr.question&&fr.question.id));
   assert.equal(f.lead.lead,fr.result.lead,'samma ledning som FU-ledningsverktyget: '+c.id);
   assert.equal(r.tiles[1][1],fr.result.lead==='ak'||fr.result.lead==='su'?'Åklagare':'Polisen');leadChecks++;
  }
  // Resultatet är välformat.
  assert.equal(r.tiles.length,3);assert.ok(r.topics.length>=3&&r.topics.length<=8,'tre till åtta arbetsmoment');
  assert.equal(new Set(r.topics.map(t=>t.id)).size,r.topics.length);
  for(const t of r.topics){assert.ok(t.title&&t.status&&t.groups.some(g=>g.rows.length),'arbetsmoment med innehåll: '+t.id);
   for(const g of t.groups)for(const x of g.rows){assert.ok(U.LABEL[x.kind]&&x.title.length<=62&&x.text&&x.src.length,'rad: '+x.title);
    // Inga villkor kvar som en fråga redan har avgjort.
    assert.ok(!/om (den unge|han eller hon) har erkänt|om du misstänker att|Socialnämnden har inte begärt utredning\. Tills dess/.test(x.title+' '+x.text),'villkor kvar: '+x.text);}}
  for(const n of r.now)assert.ok(r.topics.some(t=>t.id===n.topic)&&n.title,'Gör nu pekar på ett arbetsmoment');
  assert.ok(r.now.length<=7,'Gör nu är kort');
  if(f.age==='u12'||f.age==='12')assert.ok(!/\bgrip|\bgrep/i.test(JSON.stringify([r.topics,r.now,r.stop])),'gripande nämns inte under 14 år: '+c.id+' '+((JSON.stringify([r.topics,r.now,r.stop]).match(/.{80}\bgr[ie]p.{60}/i)||[''])[0]));
 }
}
assert.ok(walks>=280&&leadChecks>=100,'tillräckligt många vägar prövade: '+walks+', '+leadChecks);
assert.ok(seenQ.size>=24,'frågekatalogen är prövad: '+seenQ.size);

// Uttömmande för två brott: varje fråga på varje väg behövs. En fråga behövs om grenarna under den inte ger samma mängd resultat.
function exhaust(c){
 let leaves=0,maxq=0;const ids=new Set();
 (function rec(a,d){
  const x=U.assess(c,a);if(x.result){leaves++;maxq=Math.max(maxq,d);return new Set([sig(x.result)]);}
  const q=x.question;ids.add(q.id);
  const subs=opts(q).map(o=>rec({...a,[q.id]:o},d+1));
  const keys=subs.map(s=>[...s].sort().join('\u0001'));
  assert.ok(new Set(keys).size>1,'onödig fråga '+q.id+' för '+c.id+' efter '+JSON.stringify(a));
  const all=new Set();for(const s of subs)for(const v of s)all.add(v);return all;
 })({},0);
 return {leaves,maxq,ids};
}
const eRan=exhaust(byId.ran),eGrovt=exhaust(byId['grovt-ran']);
assert.ok(eRan.leaves>1000&&eRan.maxq<=16&&eGrovt.ids.has('after')&&!eRan.ids.has('after'),'rån: '+eRan.leaves+' lägen, högst '+eRan.maxq+' frågor');
assert.ok(![...eRan.ids].some(i=>i.startsWith('fu_')),'rån: åklagaren leder redan, inga ledningsfrågor');

// ---------- Frågornas ordning och vad som hoppas över ----------
const Y={reported:true,decision:'inget',guardian:true,soc:true,worry:false,interview:'nu',defReq:true,defHere:true,socPresent:true,confessed:false,akHas:true};
assert.equal(walk(byId.ran,{age:'15',place:'gripen',...Y}).ids.join(),'age,place,reported,decision,guardian,soc,worry,interview,defReq,defHere,socPresent,confessed');
assert.equal(walk(byId.ran,{age:'15',place:'gripen',...Y,reported:false}).ids.join(),'age,place,reported,guardian,soc,worry,interview,defReq,defHere,socPresent,confessed','inte anmält: ingen fråga om beslut');
assert.equal(walk(byId.ran,{age:'15',place:'fri',...Y,interview:'inget',defReq:false}).ids.join(),'age,place,akHas,guardian,soc,worry,interview,defReq,confessed','på fri fot: åklagaren har ärendet?');
assert.equal(walk(byId.stold,{age:'15',place:'gripen',...Y,decision:'anhallen'}).ids.join(),'age,place,reported,decision,guardian,soc,worry,interview,defReq,defHere,socPresent,confessed','anhållen: inga ledningsfrågor');
const C={placeYoung:false,socReq:'ja',ground:'nej',guardian:false,guardianWhy:'nej',soc:false,worry:false,interview:'inget',counsel:false,force:false,consent:true,socPresent:true,akHas:false};
const fuNo=new Proxy(C,{get:(t,k)=>k in t?t[k]:String(k).startsWith('fu_')?false:undefined,has:(t,k)=>k in t||String(k).startsWith('fu_')});
assert.equal(walk(byId['v03-mord'],{...C,age:'14',after:true,place:'fri',...Y,interview:'inget',defReq:true}).ids.join(),'age,after,place,akHas,guardian,soc,worry,interview,defReq,confessed');
eqList(walk(byId['v03-mord'],{...C,age:'u12'}).ids,['age','placeYoung','akHas','guardian','guardianWhy','soc','worry','interview','counsel','force'],'allvarligt brott: ingen fråga om socialnämndens begäran');
let w=walk(byId.stold,Object.assign(Object.create(fuNo),{age:'12',socReq:'nej',ground:'nej'}));
assert.ok(w.ids.join().startsWith('age,placeYoung,socReq,ground,guardian')&&!w.ids.some(i=>i.startsWith('fu_'))&&!w.ids.includes('counsel'),'ingen utredning: inga frågor om ledning eller biträde: '+w.ids);
w=walk(byId.stold,Object.assign(Object.create(fuNo),{age:'12',socReq:'ja'}));
assert.ok(!w.ids.includes('ground')&&w.ids.some(i=>i.startsWith('fu_'))&&!w.ids.includes('fu_mal15')&&w.ids.includes('counsel'),'utredning på begäran: ledningsfrågor men inte målsägande under 15 år: '+w.ids);
w=walk(byId.stold,Object.assign(Object.create(fuNo),{age:'14',place:'fri',socReq:'ja'}));
assert.ok(!w.ids.includes('after'),'14 år och stöld: datumet spelar ingen roll');
for(const age of ['u12','12']){const q=U.assess(byId.stold,{age}).question;assert.equal(q.id,'placeYoung');assert.ok(!/grip/i.test(q.text+q.hint));}
assert.ok(U.assess(byId.stold,{age:'14'}).question.options.some(o=>o[0]==='gripen'));
// Brott där försvarare normalt inte behövs: frågan om önskemål ställs bara när den unge inte är frihetsberövad.
assert.ok(walk(byId['ringa-stold'],Object.assign(Object.create(fuNo),{age:'15',place:'fri',...Y,wantDef:false})).ids.includes('wantDef'));
assert.ok(!walk(byId['ringa-stold'],Object.assign(Object.create(fuNo),{age:'15',place:'gripen',...Y})).ids.includes('wantDef'));
// Tvångsmedel mot barn: bara de som är tillåtna för brottet går att välja.
const fk=id=>{const a={age:'12',placeYoung:false,socReq:'ja',guardian:true,soc:true,worry:false,interview:'inget',counsel:false,force:true,akHas:true};for(let i=0;i<30;i++){const x=U.assess(byId[id],a);assert.ok(x.question,'frågan om tvångsmedel nås');if(x.question.id==='forceKind')return x.question.options.map(o=>o[0]).join();a[x.question.id]=x.question.id in a?a[x.question.id]:false;}};
assert.equal(fk('stold'),'vanliga,sarskilda');assert.equal(fk('ran'),'vanliga,sarskilda,besiktning');assert.equal(fk('grovt-ran'),'vanliga,sarskilda,besiktning,dna');assert.equal(fk('ringa-narkotikabrott-bruk'),'vanliga,sarskilda,drog');

// ---------- Vilket regelverk som gäller ----------
const reg=(id,a)=>walk(byId[id],Object.assign(Object.create(fuNo),Y,a)).result;
assert.equal(reg('stold',{age:'15',place:'fri'}).regime,'vuxen');
assert.equal(reg('stold',{age:'14',place:'fri'}).regime,'barn','14 år och stöld: inte straffmyndig');
assert.equal(reg('v03-mord',{age:'14',after:true,place:'fri'}).regime,'vuxen','14 år, mord efter 2026-09-10');
assert.equal(reg('v03-mord',{age:'14',after:false,place:'fri'}).regime,'barn','brott före 2026-09-10');
assert.equal(reg('v03-mord',{age:'12'}).regime,'barn');
const fm=crimes.find(c=>c.stageParentId==='v03-mord'&&c.stageType==='forsok');
assert.equal(U.assess(fm,{age:'14'}).question.id,'after','försök till mord omfattas (BrB 1:6 andra stycket 2)');
assert.ok(U.card(byId['grovt-ran']).min4&&!U.card(byId.ran).min4&&U.card(byId.ran).min1&&!U.card(byId.stold).min1);

// ---------- 16 år, gripen för rån ----------
let r=reg('ran',{age:'15',place:'gripen',reported:false,guardian:false,guardianWhy:'nej',soc:false,defReq:false,socPresent:true,confessed:true,worry:true});
eqList(r.now.map(n=>n.title),['Anmäl gripandet till åklagaren','Underrätta vårdnadshavaren','Underrätta socialnämnden','Anmäl behovet av offentlig försvarare','Håll bara ett delgivningsförhör','Gör en orosanmälan'],'Gör nu i rätt ordning');
assert.ok(r.stop.some(s=>s.includes('Inga frågor i sak'))&&r.stop.some(s=>s.includes('arrest')));
eqList(r.tiles.map(t=>t[1]),['Förunder\u00adsökning','Åklagare','Anmäl gripandet']);
for(const [k,n] of [['ska','LuL 5 §'],['ska','LuL 6 §'],['ska','LuL 7 §'],['ska','LuL 24 §'],['ska','LuL 11 §'],['tid','LuL 4 §'],['inte','LuL 6 a §'],['far','LuL 14 §'],['tid','LuL 23 §'],['far','LuL 13 §'],['far','Medlingslagen'],['inte','frågor i sak'],['ska','Anmäl gripandet'],['ska','SoL 19 kap. 1 §']])
 assert.ok(has(r,k,n),'16 år gripen: '+k+' '+n);
assert.ok(text(r).includes('frihetsberövandet och skälen'));
// Det som är gjort försvinner från Gör nu och visas som klart.
r=reg('ran',{age:'15',place:'gripen',reported:true,decision:'inget',guardian:true,soc:true,defReq:true,defHere:true,socPresent:true,confessed:false,worry:false});
assert.equal(r.now.length,0,'inget återstår: '+JSON.stringify(r.now));
assert.ok(!r.stop.some(s=>s.includes('frågor i sak'))&&has(r,'klar','Vårdnadshavaren är underrättad')&&has(r,'klar','Socialnämnden är underrättad')&&has(r,'klar','Gripandet är anmält'));
assert.ok(!has(r,'far','LuL 13 §')&&!has(r,'far','Medlingslagen'),'inte erkänt: varken gottgörelse eller medling');
// Åklagarens beslut styr sidan om gripandet.
r=reg('ran',{age:'15',place:'gripen',decision:'ejanhallen'});
assert.ok(r.topics.find(t=>t.id==='gripandet').clock.big==='6 timmar'&&r.now.some(n=>n.title==='Lämna över den unge till en vuxen')&&!has(r,'tid','LuL 23 §'));
r=reg('stold',{age:'15',place:'gripen',decision:'anhallen'});
assert.ok(r.tiles[1][1]==='Åklagare'&&has(r,'tid','LuL 23 §')&&has(r,'ska','FUK 12 a §')&&!has(r,'far','LuL 14 §'),'anhållen: åklagaren leder');
// Vårdnadshavaren underrättas inte: en annan vuxen ska ändå få veta om frihetsberövandet.
r=reg('ran',{age:'15',place:'gripen',guardian:false,guardianWhy:'basta'});
assert.ok(has(r,'inte','Underrätta inte vårdnadshavaren')&&has(r,'ska','annan vuxen')&&!has(r,'ska','Kalla vårdnadshavaren'));
// Hos polisen för förhör och på fri fot.
r=reg('stold',{age:'15',place:'forhor',interview:'hallits'});
assert.ok(r.topics.some(t=>t.id==='kvarhallandet')&&!r.topics.some(t=>t.id==='gripandet'||t.id==='forhoret')&&r.now.some(n=>n.title==='Lämna över den unge till en vuxen'));
r=walk(byId['ringa-stold'],Object.assign(Object.create(fuNo),Y,{age:'15',place:'fri',wantDef:false})).result;
assert.ok(has(r,'far','Förhör får hållas utan försvarare')&&!has(r,'ska','LuL 24 §'),'ringa stöld på fri fot: ingen försvarare');
// 14 år och straffmyndig.
r=reg('v03-mord',{age:'14',after:true,place:'gripen'});
assert.ok(has(r,'ska','BrB 1:6 andra stycket')&&has(r,'inte',W.BK_LUL24?'RäV 2026:8 3.2.1':'')&&text(r).includes('två och en halv månads')&&!has(r,'far','LuL 13 §'));

// ---------- Under 15 år ----------
const child=(id,a)=>walk(byId[id],Object.assign(Object.create(fuNo),C,a)).result;
r=child('stold',{age:'12',socReq:'nej',ground:'nej',interview:'nu',consent:false,socPresent:false,force:true,forceKind:'vanliga'});
eqList(r.tiles.map(t=>t[1]),['Ingen utredning nu','Ingen ännu','Ingen kontakt nu']);
assert.ok(has(r,'inte','Ingen utredning inleds nu')&&has(r,'inte','FUK 15 §')&&has(r,'tid','särskilda skäl')&&!r.topics.some(t=>t.id==='aklagaren'||t.id==='bitrade'));
assert.ok(r.stop.some(s=>s.includes('Bara förhör'))&&r.stop.some(s=>s.includes('medgivande')));
r=child('stold',{age:'12',socReq:'ja',interview:'nu',consent:true,socPresent:true,counsel:true,placeYoung:true});
for(const [k,n] of [['far','Socialnämnden har begärt'],['tid','tre månader'],['ska','LuL 33 §'],['ska','LuL 34 §'],['ska','FUK 16 §'],['ska','rätten att inte yttra sig'],['ska','tingsrätten'],['tid','högst tre timmar'],['inte','arrest'],['inte','LuL 35 a §'],['far','sex timmar'],['ska','LuL 37 §'],['inte','utrett att barnet'],['far','LuL 38 a §']])
 assert.ok(has(r,k,n),'12 år, utredning på begäran: '+k+' '+n);
assert.ok(r.stop.some(s=>s.includes('Aldrig arrest'))&&r.topics.find(t=>t.id==='kvarhallandet').clock.big==='3 timmar');
r=child('stold',{age:'u12',socReq:'otillfragad',ground:'intresse'});
assert.ok(has(r,'tid','synnerliga skäl')&&has(r,'far','allmänna eller enskilda intressen')&&has(r,'tid','Socialnämnden kan begära utredning'));
r=child('stold',{age:'12',socReq:'nej',ground:'medg'});
assert.ok(has(r,'far','fyllt 15 år')&&has(r,'ska','samma person'));
r=child('grovt-ran',{age:'12',force:true,forceKind:'dna',interview:'nu'});
assert.ok(has(r,'ska','ska inledas')&&has(r,'ska','LuL 38 §')&&has(r,'far','LuL 36 k §')&&has(r,'ska','LuL 36 d §')&&has(r,'far','Spela in')&&r.tiles[1][1]==='Åklagare','grovt rån, 12 år: åklagaren leder och bevistalan är huvudregeln');
r=child('ringa-narkotikabrott-bruk',{age:'12',socReq:'ja',force:true,forceKind:'drog'});
assert.ok(has(r,'far','LuL 36 b §')&&text(r).includes('underrätta socialnämnden och vårdnadshavaren om resultatet'));
r=child('stold',{age:'14',place:'gripen',socReq:'ja'});
assert.ok(has(r,'ska','friges')&&r.intro.includes('En 14-åring kan bara dömas'));

// ---------- Knapparna: bakåt, ändra ett svar, börja om ----------
let st={ans:{},view:null};
for(const [a,v] of [['pick','15'],['pick','gripen'],['yes'],['pick','inget'],['yes'],['yes'],['no'],['pick','inget'],['yes'],['no']])st=U.act(byId.ran,st,a,v);
assert.ok(U.assess(byId.ran,st.ans).result,'tio tryck ger ett resultat för rån');
assert.ok(U.render(byId.ran,st.ans,null).includes('lul24-over')&&U.render(byId.ran,st.ans,'gripandet').includes('data-lul24-topic="gripandet"')&&U.render(byId.ran,st.ans,'answers').includes('lul24-alist'));
st=U.act(byId.ran,st,'topic','gripandet');assert.equal(st.view,'gripandet');
st=U.act(byId.ran,st,'back');assert.equal(U.assess(byId.ran,st.ans).question.id,'confessed','bakåt öppnar den senaste frågan');
st=U.act(byId.ran,st,'yes');st=U.act(byId.ran,st,'edit','decision');assert.equal(U.assess(byId.ran,st.ans).question.id,'decision','ändra öppnar just den frågan');
st=U.act(byId.ran,st,'pick','anhallen');assert.ok(U.assess(byId.ran,st.ans).result,'övriga svar finns kvar');
assert.equal(JSON.stringify(U.act(byId.ran,st,'restart').ans),'{}');
// Ett svar som inte passar frågan räknas som obesvarat (till exempel Gripen för ett barn under 14 år).
assert.equal(U.assess(byId.stold,{age:'12',place:'gripen'}).question.id,'placeYoung');
// Vägen in från FU-ledning: knappen finns när den gripne är under 18 år.
assert.ok(F.render(byId['ringa-stold'],{gripen:true,pol:false,narstaende:false,psyk:false,tvm:false,svar:false,ung:true}).includes('data-fu18="lul24"')||F.render(byId.snatteri||byId['ringa-stold'],{gripen:true,pol:false,psyk:false,tvm:false,svar:false,ung:true}).includes('data-fu18="lul24"'),'knappen Öppna Ung misstänkt');
assert.ok(!F.render(byId.ran,{gripen:true,pol:false}).includes('data-fu18="lul24"'));
console.log('2.4 ung misstänkt: '+reps.size+' brottsprofiler, '+walks+' slumpade vägar, '+seenQ.size+' frågor prövade; rån uttömmande: '+eRan.leaves+' lägen, högst '+eRan.maxq+' frågor.');
