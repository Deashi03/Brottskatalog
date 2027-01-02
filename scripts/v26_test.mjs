import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
// 2.6–2.7: Lär dig brotten. Frågornas form, facit mot brottskorten och urvalet till ett pass.
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),sw=fs.readFileSync(path.join(root,'service-worker.js'),'utf8');
for(const f of ['./ovning-data-26.js','./ovning-data-30.js',...fs.readdirSync(root).filter(f=>/^ovning-data-32-.*\.js$/.test(f)).map(f=>'./'+f),'./fsrs-30.js','./ovning-26.js'])assert.ok(html.includes('src="'+f+'"')&&sw.includes('"'+f+'"'),f+' laddas och finns offline');
assert.ok(html.includes("window.BK_RELEASE = '3.2'"));
let chromium;try{({chromium}=await import('playwright'));}catch{({chromium}=createRequire('/')('playwright'));}
const b=await chromium.launch({args:['--no-sandbox']}),p=await b.newPage(),errors=[];
p.on('pageerror',e=>errors.push(e.message));
await p.goto(pathToFileURL(path.join(root,'index.html')).href);await p.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});
const r=await p.evaluate(()=>{
 const O=window.BK_OVNING26,D=window.BK_OVNING_DATA26,by=Object.fromEntries(window.BK_APP17.crimes.map(c=>[c.id,c])),bad=[],seen=new Set();
 // Brotten som fick frågor i 3.2. Många av de lagrummen har bara två eller tre led att fråga om.
 const ny=new Set(window.BK_OVNING32_IDS||[]);
 let hand=0,auto=0,tv=0,kq=0;
 for(const id of Object.keys(D.sets)){
  if(!by[id]||by[id].stageType){bad.push(id+': finns inte som brottskort');continue;}
  const qs=O.questionsFor(id);
  for(const q of qs){
   const where=id+' / '+q.q.slice(0,50);
   if(q.auto==='at'||q.auto==='ha')kq++;else q.t==='tvang'?tv++:q.auto?auto++:hand++;
   if(q.t==='tvang'&&q.auto)bad.push(where+': tvångsmedelsfrågor skapas inte längre ur straffskalan');
   if(seen.has(q.id))bad.push(where+': dubblett');seen.add(q.id);
   if(!O.KIND[q.t])bad.push(where+': okänd typ');
   if(![1,2,3].includes(q.n))bad.push(where+': nivå');
   if(!q.s)bad.push(where+': källa saknas');
   if(q.m){const ok=q.a.filter(a=>a[2]).length;if(q.a.length<(ny.has(id)?4:6)||q.a.length>8||ok<2||q.a.length-ok<2||q.a.some(a=>a.length!==3))bad.push(where+': en flervalsfråga ska ha sex till åtta alternativ (fyra till åtta i specialstraffrätten från 3.2, där lagrummen ofta har få led), minst två rätta och minst två felaktiga');}
   else if(q.a.length!==4)bad.push(where+': ska ha fyra svarsalternativ');
   const labels=q.a.map(a=>a[0][0]==='@'?(by[a[0].slice(1)]||{}).title:a[0]);
   if(labels.some(x=>!x))bad.push(where+': okänt brotts-id i svarsalternativ');
   if(new Set(labels).size!==labels.length)bad.push(where+': två likadana svarsalternativ');
   if(q.a.some(a=>!a[1]||a[1].length<15||!/[.!?]$/.test(a[1])))bad.push(where+': förklaring saknas eller är ofullständig');
   if(/—/.test(JSON.stringify(q)))bad.push(where+': tankstreck');
   if(q.auto===1&&q.a[0][0]!==by[id].penalty)bad.push(where+': facit är inte kortets straffskala');
   if(q.auto===2&&q.a.slice(1).some(a=>by[a[0].slice(1)].penalty===by[id].penalty))bad.push(where+': felaktigt alternativ har samma straffskala');
  }
  if(!D.skipAuto.includes(id)&&qs.filter(q=>q.auto===1||q.auto===2).length!==2)bad.push(id+': straffskalefrågor saknas');
 }
 const ids=Object.keys(D.sets),pass=O.buildSession(ids,'normal',{}),all=O.buildSession(ids,'allt',{}),kort=O.buildSession(ids,'kort',{});
 const one=O.buildSession(['stold'],'normal',{}),tree=O.tree();
 const fri=q=>q.t!=='tvang'&&q.t!=='straff'&&q.t!=='hakt'&&q.auto!=='at';
 const per=(list,want)=>{const m={};list.filter(q=>fri(q)&&!q.for).forEach(q=>{m[q.crime]=m[q.crime]||{typ:0,n:0};m[q.crime].n++;if(q.t==='typ')m[q.crime].typ++;});
  return Object.entries(m).filter(([id,x])=>{const all=O.questionsFor(id).filter(fri);return x.typ<Math.min(2,all.filter(q=>q.t==='typ').length)||x.n>want+6||x.n<1;}).map(x=>x[0]);};
 const few=ids.filter(id=>O.questionsFor(id).filter(q=>q.t==='typ').length<6);
 const seen1=O.buildSession(['ran'],'kort',{}).filter(q=>q.t==='typ'),st={};seen1.forEach(q=>st[q.id]=[1,0,1,Date.now()]);
 const seen2=O.buildSession(['ran'],'kort',st).filter(q=>q.t==='typ');
 // En fråga som senast blev fel kommer först i nästa pass.
 const target=O.questionsFor('ran').filter(q=>q.t!=='tvang'&&!q.auto).at(-1),again=O.buildSession(['ran'],'kort',{[target.id]:[0,1,0,1]});
 const old=O.questionsFor('stold').filter(q=>q.t==='typ').at(-1),stAll={};O.questionsFor('stold').forEach(q=>stAll[q.id]=[1,0,1,Date.now()]);stAll[old.id]=[1,0,1,Date.now()-2*864e5];
 const due=O.buildSession(['stold'],'kort',stAll);
 const sk=l=>l.filter(q=>q.t==='straff').length,cap=l=>sk(l)<=Math.floor(l.length/20);
 return {capOk:cap(pass)&&cap(kort)&&cap(one)&&cap(O.buildSession(ids,'allt',{}))&&cap(O.buildSession(['stold','ran','misshandel','bedrageri'],'normal',{})),skPass:sk(pass),skAll:sk(all),skTot:ids.reduce((n,id)=>n+sk(O.questionsFor(id)),0),bad,hand,auto,tv,kortN:kq,tvPass:pass.filter(q=>q.t==='tvang').length,tvKort:kort.filter(q=>q.t==='tvang').length,wrongNormal:per(pass,5),wrongKort:per(kort,3),few,rotates:seen2.every(q=>!seen1.some(x=>x.id===q.id)),due:due.some(q=>q.id===old.id),sets:ids.length,pass:pass.length,crimesInPass:new Set(pass.filter(q=>!q.for).map(q=>q.crime)).size,levels:pass.map(q=>q.n),all:all.length,uniq:new Set(all.map(q=>q.id)).size,
  one:one.every(q=>(q.for||q.crime)==='stold')&&one.filter(q=>q.t!=='tvang').length>=5&&one.filter(q=>q.t!=='tvang').length<=7&&one.filter(q=>q.t==='tvang').length<=1,again:again.some(q=>q.id===target.id),
  tree:tree.map(t=>[t.law.k,t.crimes.length,t.chapters.map(c=>c.n+':'+c.crimes.length).join(',')]),button:O.button()};
});
await b.close();
assert.deepEqual(errors,[]);assert.deepEqual(r.bad,[],r.bad.join('\n'));
const N=r.sets;assert.ok(N>=175,'antal brott: '+N);assert.ok(r.hand>=100,'minst 100 handskrivna frågor');assert.ok(r.auto>=292&&r.auto<=2*N,'skapade straffskalefrågor: '+r.auto);
assert.ok(r.pass>650&&r.pass<=Math.round(N*6),'pass: '+r.pass);assert.equal(r.crimesInPass,N,'ett pass över allt tar frågor från alla brott');
assert.ok(r.capOk,'högst en straffskalefråga per tjugo frågor');assert.deepEqual(r.wrongNormal,[],'två typexempel och fem frågor per brott');assert.deepEqual(r.wrongKort,[],'två typexempel och tre frågor per brott');
assert.ok(r.rotates,'nästa pass tar typexempel som inte har setts');assert.ok(r.due,'en fråga som är dags att repetera kommer före de som nyss gick bra');
assert.ok(r.tvPass<=Math.round(N/4)&&r.tvKort===0,'få tvångsmedelsfrågor i ett pass: '+r.tvPass);
// 3.1: passet blandas, men de lättare frågorna kommer fortfarande i stort sett först.
{const m=a=>a.reduce((x,y)=>x+y,0)/a.length,h=r.levels.length>>1;assert.ok(m(r.levels.slice(0,h))<m(r.levels.slice(h)),'lättare frågor i första halvan');}
assert.ok(r.all-r.skAll>=r.hand+r.auto+r.tv-r.skTot,'allt: alla frågor utom de bortvalda om straffskalan och åtal');assert.equal(r.uniq,r.all);assert.ok(r.one);assert.ok(r.again,'missad fråga kommer tillbaka');
assert.equal(r.tree[0][0],'BrB');assert.equal(r.tree[0][1],N-r.tree.slice(1).reduce((n,x)=>n+x[1],0));assert.ok(r.tree[0][2].startsWith('3:14,4:44,5:3,6:28,7:6,8:14,9:22,10:17'),r.tree[0][2]);assert.deepEqual(r.tree.find(x=>x[0]==='KnivL'),['KnivL',2,'']);console.log('Lagar: '+r.tree.map(x=>x[0]+' '+x[1]).join(', '));
assert.ok(r.button.includes('Lär dig brotten'));
if(r.few.length)console.log('Obs: '+r.few.length+' brott har färre än sex typexempel: '+r.few.join(', '));
console.log('PASS v26: '+r.hand+' handskrivna, '+r.auto+' skapade om straffskalan och '+r.tv+' polissituationer om tvångsmedel för '+r.sets+' brott');
