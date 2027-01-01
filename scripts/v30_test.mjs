import assert from 'node:assert/strict';
import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';import {createRequire} from 'node:module';
// 3.0: inlärningen visar exakt samma innehåll som brottskortet, frågetyperna styr urvalet, fällor finns i passen och repetitionen klarar långa uppehåll.
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
let chromium;try{({chromium}=await import('playwright'));}catch{({chromium}=createRequire('/')('playwright'));}
const b=await chromium.launch({args:['--no-sandbox']}),p=await b.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto(pathToFileURL(path.join(root,'index.html')).href);await p.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});
// 1. Varje brott: texten i de fyra stegen jämförs med det öppnade brottskortet och dess rutor för åtal och häktning.
const same=await p.evaluate(async()=>{
 const O=window.BK_OVNING26,by=Object.fromEntries(window.BK_APP17.crimes.map(c=>[c.id,c])),bad=[],norm=s=>s.replace(/rq\d+/g,'rq').replace(/ open(="")?/g,'').replace(/ tabindex="-1"/g,''),box=document.createElement('div');
 const part=(root,sel)=>{const e=root.querySelector(sel);return e?norm(e.outerHTML):'saknas';};
 const wait=()=>new Promise(r=>setTimeout(r,0));let n=0;
 for(const id of Object.keys(window.BK_OVNING_DATA26.sets)){
  location.hash='#brott/'+id;for(let i=0;i<50&&document.querySelector('[data-action="favorite"]')?.dataset.id!==id;i++)await wait();
  const app=document.getElementById('app'),steg=[0,1,2,3].map(i=>{const d=box.cloneNode();d.innerHTML=O.stegHtml(by[id],i);return d;});
  const pairs=[[steg[0],'.detail-title'],[steg[0],'.detail-ref'],[steg[0],'.penalty-panel'],[steg[1],'#sec-lag'],[steg[2],'#sec-rekvisit'],[steg[3],'.status-block']];
  for(const[d,s]of pairs){const a=part(d,s),c=part(app,s);if(a==='saknas'||a!==c)bad.push(id+': '+s);}
  const bodies=[...steg[3].querySelectorAll('.sheet-copy')].map(x=>norm(x.innerHTML));
  ['prosecution','custody'].forEach((a,i)=>{const t=app.querySelector('[data-action="'+a+'"]');t.click();const s=document.querySelector('.sheet .sheet-copy');if(!s||norm(s.innerHTML)!==bodies[i])bad.push(id+': '+a);document.querySelector('[data-action="close-sheet"]')?.click();});
  n++;
 }
 location.hash='#ova';return {bad,n};
});
assert.deepEqual(same.bad,[],'inlärningen skiljer sig från brottskortet:\n'+same.bad.join('\n'));
// 2. Urvalet.
const r=await p.evaluate(()=>{
 const O=window.BK_OVNING26,ids=Object.keys(window.BK_OVNING_DATA26.sets),out={bad:[]},now=Date.now();let s=1;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const typ=Object.fromEntries(O.TYPER.map(t=>[t[0],t[3]]));
 for(const[t,kinds]of Object.entries(typ))for(const m of ['kort','normal','allt']){const l=O.buildSession(ids,m,{},rnd,now,[t]);if(!l.length||l.some(q=>!kinds.includes(q.t)))out.bad.push('bara '+t+' ('+m+'): '+l.length);if(new Set(l.map(q=>q.id)).size!==l.length)out.bad.push('dubblett '+t);}
 // Fällor: minst ett annat brott och minst ett inget brott i varje pass med minst tio frågor.
 const grund=['stold','misshandel','ran','skadegorelse','ofredande','bedrageri','hemfridsbrott','v03-olaga-tvang'].filter(id=>window.BK_OVNING_DATA26.sets[id]);out.trap=[];
 for(let i=0;i<200;i++){const k=2+i%3,from=i%grund.length,sel=[...grund,...grund].slice(from,from+k),l=O.buildSession(sel,'normal',{},rnd,now);if(l.length<10)continue;const annat=l.filter(q=>q.for||O.facit(q)==='annat').length,inget=l.filter(q=>O.facit(q)==='inget').length;out.trap.push([annat,inget]);if(!annat||!inget)out.bad.push(sel.join('+')+': '+l.length+' frågor, annat '+annat+', inget '+inget);if(l.length>k*5+7)out.bad.push('för långt pass: '+l.length);}
 // 3. Repetitionen.
 localStorage.removeItem('brottskatalog.ova26.rep');const R=O.rep,D=864e5,t0=new Date('2027-01-04T12:00:00').getTime(),all=()=>JSON.parse(localStorage.getItem('brottskatalog.ova26.rep'));
 R.finish({stold:{ok:3,n:3},ran:{ok:1,n:3},misshandel:{ok:2,n:3}},t0);const d=id=>(all()[id].c.due-t0)/D;
 out.first=[d('stold'),d('misshandel'),d('ran')];if(!(d('stold')>d('misshandel')&&d('misshandel')>=d('ran')&&d('ran')>=.9))out.bad.push('första intervallen: '+out.first);
 // Fyra månaders uppehåll: allt väntar, men passet tar högst tio brott och ett rätt svar ger ett längre intervall än förut.
 R.add(ids.slice(0,40),t0);const late=t0+120*D;if(R.due(late).length!==R.active().length)out.bad.push('allt ska vara dags efter ett långt uppehåll');
 const q=O.buildRep(R.due(late),{},rnd,late);if(q.length>20||new Set(q.map(x=>x.for)).size!==10)out.bad.push('repetitionspasset: '+q.length);if(q.some(x=>!x.for))out.bad.push('fråga utan brott');
 R.rate('stold','Good',late);const iv=(all().stold.c.due-late)/D;if(iv<30)out.bad.push('sen repetition med rätt svar ska ge ett långt intervall: '+iv);
 R.rate('ran','Good',late);R.rate('ran','Again',late+40*D);const back=(all().ran.c.due-late-40*D)/D;if(back>15)out.bad.push('fel svar ska ge ett kort intervall: '+back);out.iv=[iv,back];
 // Borttagna brott kommer inte tillbaka av sig själva, och behåller schemat när de läggs till igen.
 const due=all().stold.c.due;R.remove(['stold']);if(R.has('stold')||R.due(late+4000*D).includes('stold'))out.bad.push('borttaget brott är kvar');R.finish({stold:{ok:1,n:1}},late);if(R.has('stold'))out.bad.push('borttaget brott kom tillbaka');R.add(['stold'],late);if(!R.has('stold')||all().stold.c.due!==due)out.bad.push('schemat försvann');
 // Den färdighet som blev fel senast kommer först.
 const have=new Set(['rekv','straff','atal']);R.mark('misshandel',{t:'rekv'},true,t0+1);R.mark('misshandel',{t:'straff'},false,t0+2);R.mark('misshandel',{t:'atal'},true,t0+3);if(R.skill('misshandel',have)!=='straff')out.bad.push('missad färdighet först');R.mark('misshandel',{t:'straff'},true,t0+4);if(R.skill('misshandel',have)!=='rekv')out.bad.push('äldsta färdigheten: '+R.skill('misshandel',have));
 out.atal=ids.filter(id=>!O.questionsFor(id).some(q=>q.auto==='at'));return out;
});
await b.close();
assert.deepEqual(errors,[]);assert.deepEqual(r.bad,[],r.bad.join('\n'));assert.deepEqual(r.atal,[],'brott utan åtalsfråga');
console.log('PASS v30: inlärningen är identisk med brottskortet för '+same.n+' brott; intervall i dagar efter första passet '+r.first.map(x=>x.toFixed(0)).join('/')+', efter fyra månader '+r.iv.map(x=>x.toFixed(0)).join('/')+'; fällor prövade i '+r.trap.length+' pass');
