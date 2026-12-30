import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
// 2.6: Lär dig brotten. Frågornas form, facit mot brottskorten och urvalet till ett pass.
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),sw=fs.readFileSync(path.join(root,'service-worker.js'),'utf8');
for(const f of ['./ovning-data-26.js','./ovning-26.js'])assert.ok(html.includes('src="'+f+'"')&&sw.includes('"'+f+'"'),f+' laddas och finns offline');
assert.ok(html.includes("window.BK_RELEASE = '2.6'"));
let chromium;try{({chromium}=await import('playwright'));}catch{({chromium}=createRequire('/')('playwright'));}
const b=await chromium.launch({args:['--no-sandbox']}),p=await b.newPage(),errors=[];
p.on('pageerror',e=>errors.push(e.message));
await p.goto(pathToFileURL(path.join(root,'index.html')).href);await p.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});
const r=await p.evaluate(()=>{
 const O=window.BK_OVNING26,D=window.BK_OVNING_DATA26,by=Object.fromEntries(window.BK_APP17.crimes.map(c=>[c.id,c])),bad=[],seen=new Set();
 let hand=0,auto=0;
 for(const id of Object.keys(D.sets)){
  if(!by[id]||by[id].stageType){bad.push(id+': finns inte som brottskort');continue;}
  const qs=O.questionsFor(id);
  for(const q of qs){
   q.auto?auto++:hand++;
   const where=id+' / '+q.q.slice(0,50);
   if(seen.has(q.id))bad.push(where+': dubblett');seen.add(q.id);
   if(!O.KIND[q.t])bad.push(where+': okänd typ');
   if(![1,2,3].includes(q.n))bad.push(where+': nivå');
   if(!q.s)bad.push(where+': källa saknas');
   if(q.a.length!==4)bad.push(where+': ska ha fyra svarsalternativ');
   const labels=q.a.map(a=>a[0][0]==='@'?(by[a[0].slice(1)]||{}).title:a[0]);
   if(labels.some(x=>!x))bad.push(where+': okänt brotts-id i svarsalternativ');
   if(new Set(labels).size!==labels.length)bad.push(where+': två likadana svarsalternativ');
   if(q.a.some(a=>!a[1]||a[1].length<15||!/[.!?]$/.test(a[1])))bad.push(where+': förklaring saknas eller är ofullständig');
   if(/—/.test(JSON.stringify(q)))bad.push(where+': tankstreck');
   if(q.auto===1&&q.a[0][0]!==by[id].penalty)bad.push(where+': facit är inte kortets straffskala');
   if(q.auto===2&&q.a.slice(1).some(a=>by[a[0].slice(1)].penalty===by[id].penalty))bad.push(where+': felaktigt alternativ har samma straffskala');
  }
  if(!D.skipAuto.includes(id)&&qs.filter(q=>q.auto).length!==2)bad.push(id+': straffskalefrågor saknas');
 }
 const ids=Object.keys(D.sets),pass=O.buildSession(ids,20,{}),all=O.buildSession(ids,0,{});
 const one=O.buildSession(['stold'],10,{}),tree=O.tree();
 // En fråga som senast blev fel kommer först i nästa pass.
 const target=O.questionsFor('ran').at(-3),again=O.buildSession(['ran'],3,{[target.id]:[0,1,0,1]});
 return {bad,hand,auto,sets:ids.length,pass:pass.length,crimesInPass:new Set(pass.map(q=>q.crime)).size,levels:pass.map(q=>q.n),all:all.length,uniq:new Set(all.map(q=>q.id)).size,
  one:one.every(q=>q.crime==='stold')&&one.length===10,again:again.some(q=>q.id===target.id),
  tree:tree.map(t=>[t.law.k,t.crimes.length,t.chapters.map(c=>c.n+':'+c.crimes.length).join(',')]),button:O.button()};
});
await b.close();
assert.deepEqual(errors,[]);assert.deepEqual(r.bad,[],r.bad.join('\n'));
assert.equal(r.sets,16);assert.ok(r.hand>=100,'minst 100 handskrivna frågor');assert.equal(r.auto,28);
assert.equal(r.pass,20);assert.equal(r.crimesInPass,16,'ett pass över allt tar frågor från alla brott');
assert.deepEqual(r.levels,[...r.levels].sort(),'lättast först');
assert.equal(r.all,r.hand+r.auto);assert.equal(r.uniq,r.all);assert.ok(r.one);assert.ok(r.again,'missad fråga kommer tillbaka');
assert.deepEqual(r.tree,[['BrB',14,'8:14'],['KnivL',2,'']]);
assert.ok(r.button.includes('Lär dig brotten'));
console.log('PASS v26: '+r.hand+' handskrivna och '+r.auto+' skapade frågor för '+r.sets+' brott');
