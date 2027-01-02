// Blind granskning av frågorna i Lär dig brotten med en oberoende granskare (en annan AI-modell).
//   node scripts/granskning.mjs --skapa <namn> <utmapp> [lagtextfil] [brottsfilter] [tidigare-facit.json,…]   skriver <namn>-fragor.md (till granskaren) och <namn>-facit.json (stannar här)
//   node scripts/granskning.mjs --lagvis <namn> <utmapp> <tidigare app-mapp> [frågor per del]   en fil ordnad lag för lag med lagtexten från korten, bara frågor som är nya eller ändrade jämfört med den tidigare versionen
//   node scripts/granskning.mjs --ratta <svar.json> <facit.json>   jämför granskarens svarsfil med facit
// Med ett tidigare facit tas bara frågor med som är nya eller ändrade (frågetext eller svarsalternativ) sedan den granskningen.
// Frågor om rekvisit, straff och liknande har brottets namn i fältet ”brott”, eftersom appen visar det ovanför frågan.
// Flervalsfrågor (m:1) har upp till åtta alternativ, och facit är alla rätta bokstäver i ordning, till exempel ”ACD”.
// Granskaren får frågorna utan facit, förklaringar och källor, i blandad ordning och med blandade alternativ.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';import {createRequire} from 'node:module';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),[mode,a1,a2,a3,a4,a5]=process.argv.slice(2);
// lagtextfil = ett eller flera filnamn i kallor/granskning, åtskilda med komma (förval 8 kap. och knivlagen).
// brottsfilter = reguljärt uttryck mot ”<lag>:<kapitel> <brotts-id>”, till exempel ^BrB:(3|12|17)\s för tre kapitel. Frågorna i Öva tvångsmedel heter ”RB:23-28 _tvang”.
const rnd=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const shuffle=(xs,r)=>{const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
if(mode==='--lagvis'){
 let chromium;try{({chromium}=await import('playwright'));}catch{({chromium}=createRequire('/')('playwright'));}
 const b=await chromium.launch({args:['--no-sandbox']});
 const las=async dir=>{const p=await b.newPage();await p.goto(pathToFileURL(path.join(path.resolve(dir),'index.html')).href);await p.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});
  const r=await p.evaluate(()=>{const by=Object.fromEntries(window.BK_APP17.crimes.map(c=>[c.id,c])),D=window.BK_OVNING_DATA26.sets,sek=[];
   const brott=c=>({id:c.id,title:c.title,ref:c.shortRef,law:String(c.law||'').trim(),penalty:c.penalty,qs:D[c.id].map(q=>({t:q.t,k:q.k||'',m:q.m?1:0,q:q.q,s:q.s||'',a:q.a.map(x=>[x[0][0]==='@'?by[x[0].slice(1)].title:x[0],x[1],q.m?x[2]:0])}))});
   for(const t of window.BK_OVNING26.tree()){if(t.chapters.length)for(const ch of t.chapters)sek.push({namn:t.law.title+', '+ch.n+' kap. '+ch.head,brott:ch.crimes.map(brott)});else sek.push({namn:t.law.title+(t.law.sfs?' ('+t.law.sfs+')':''),brott:t.crimes.map(brott)});}
   return {sek,alla:window.BK_APP17.crimes.map(c=>({title:c.title,ref:c.shortRef,law:String(c.law||'').trim(),penalty:c.penalty}))};});
  await p.close();return r;};
 const ny=await las(root),sig=q=>q.q+'|'+q.a.map(x=>x[0]).sort().join('|'),gamla=new Set((await las(a3)).sek.flatMap(s=>s.brott.flatMap(c=>c.qs.map(q=>c.id+'|'+sig(q)))));await b.close();
 const r=rnd(20270102),L='ABCDEFGHIJ',facit=[],del=[];let n=0;
 const lagtext=cs=>{const m=new Map();for(const c of cs){const k=c.law.replace(/\s+/g,' ');if(!m.has(k))m.set(k,{t:c.law,h:[]});m.get(k).h.push(c.title+(c.ref?' ('+c.ref+')':'')+(c.penalty?', straffskala på kortet: '+c.penalty:''));}
  return [...m.values()].map(({t,h})=>h.map(x=>'**'+x+'**').join('\n')+'\n'+t.replace(/\n{2,}/g,'\n')).join('\n\n');};
 for(const s of ny.sek){const qs=s.brott.flatMap(c=>c.qs.filter(q=>!gamla.has(c.id+'|'+sig(q))).map(q=>({...q,crime:c.id,brott:q.t==='typ'||q.t==='grans'?'':c.title})));if(!qs.length)continue;
  const ids=[],namnda=new Set(),rader=shuffle(qs,r).map(q=>{const id='F'+String(++n).padStart(4,'0');ids.push(id);const opts=shuffle(q.a.map((x,k)=>({text:x[0],ok:q.m?!!x[2]:k===0,why:x[1]})),r);if(!q.brott)opts.forEach(o=>namnda.add(o.text));
   facit.push({id,crime:q.crime,t:q.t,k:q.k,q:q.q,s:q.s,m:q.m,ratt:opts.map((o,k)=>o.ok?L[k]:'').join(''),alternativ:Object.fromEntries(opts.map((o,k)=>[L[k],o.text])),forklaring:Object.fromEntries(opts.map((o,k)=>[L[k],o.why]))});
   return id+(q.brott?' [Brott: '+q.brott+']':'')+(q.m?' [FLERA RÄTT]':'')+' '+q.q+'\n'+opts.map((o,k)=>L[k]+') '+o.text).join('\n');});
  const egna=s.brott.filter(c=>qs.some(q=>q.crime===c.id||q.a.some(a=>a[0]===c.title)));
  del.push({namn:s.namn,ids,namnda,egna:egna.map(c=>c.title),text:'### Lagtext\n\n'+lagtext(egna)+'\n\n### Frågor\n\n'+rader.join('\n\n')});}
 // Med ett tal efter den tidigare app-mappen delas filen i delar på ungefär så många frågor. Ett avsnitt delas aldrig, och numreringen löper genom alla delar.
 const mall=fs.readFileSync(path.join(root,'kallor/granskning/instruktion-lagvis.md'),'utf8'),tak=Number(a4)||Infinity,delar=[[]];
 for(const d of del){const nu=delar.at(-1),sum=nu.reduce((x,y)=>x+y.ids.length,0);if(nu.length&&sum+d.ids.length/2>tak)delar.push([d]);else nu.push(d);}
 fs.mkdirSync(a2,{recursive:true});
 delar.forEach((D,i)=>{const namn=delar.length>1?a1+'-del-'+String(i+1).padStart(2,'0'):a1,ids=D.flatMap(d=>d.ids),egna=new Set(D.flatMap(d=>d.egna)),ovrigt=ny.alla.filter(c=>D.some(d=>d.namnda.has(c.title))&&!egna.has(c.title));
  const inneh=D.map((d,k)=>'## '+(k+1)+'. '+d.namn+'\n\n'+d.text).join('\n\n')+(ovrigt.length?'\n\n## Övrig lagtext\n\nBrott som förekommer som svarsalternativ men saknar eget avsnitt i filen.\n\n'+lagtext(ovrigt):'')+'\n';
  const ut=mall.replaceAll('{{NAMN}}',namn).replaceAll('{{ANTAL}}',String(ids.length)).replaceAll('{{AVSNITT}}',String(D.length)).replaceAll('{{FORSTA}}',ids[0]).replaceAll('{{SISTA}}',ids.at(-1)).replace('{{INNEHALL}}',()=>inneh);
  fs.writeFileSync(path.join(a2,namn+'-fragor.md'),ut);console.log(namn+': '+ids.length+' frågor ('+ids[0]+'–'+ids.at(-1)+') i '+D.length+' avsnitt, '+Math.round(ut.length/1024)+' kB, '+ovrigt.length+' brott i Övrig lagtext');});
 fs.writeFileSync(path.join(a2,a1+'-facit.json'),JSON.stringify({namn:a1,skapad:new Date().toISOString().slice(0,10),facit},null,1));
 console.log('Totalt '+n+' frågor i '+del.length+' avsnitt');
}else if(mode==='--skapa'){
 let chromium;try{({chromium}=await import('playwright'));}catch{({chromium}=createRequire('/')('playwright'));}
 const b=await chromium.launch({args:['--no-sandbox']}),p=await b.newPage();
 await p.goto(pathToFileURL(path.join(root,'index.html')).href);await p.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});
 const qs=await p.evaluate(()=>{const by=Object.fromEntries(window.BK_APP17.crimes.map(c=>[c.id,c])),out=[],kap={};
  for(const t of window.BK_OVNING26.tree()){for(const c of t.crimes)kap[c.id]=t.law.k;for(const ch of t.chapters)for(const c of ch.crimes)kap[c.id]=t.law.k+':'+ch.n;}
  for(const[id,list]of Object.entries(window.BK_OVNING_DATA26.sets))for(const q of list)out.push({crime:id,kap:kap[id]||'',t:q.t,k:q.k||'',m:q.m?1:0,brott:q.t==='typ'||q.t==='grans'?'':by[id]?.title||'',q:q.q,s:q.s,a:q.a.map(x=>[x[0][0]==='@'?by[x[0].slice(1)].title:x[0],x[1],q.m?x[2]:0])});
  for(const q of window.BK_OVNING_DATA26.tvang||[])out.push({crime:'_tvang',kap:'RB:23-28',t:'tvang',k:q.k||'',q:q.q,s:q.s,a:q.a});
  return out;});
 const titlar=new Set(await p.evaluate(()=>window.BK_APP17.crimes.map(c=>c.title)));
 await b.close();
 if(a4){const re=new RegExp(a4);for(let i=qs.length-1;i>=0;i--)if(!re.test(qs[i].kap+' '+qs[i].crime))qs.splice(i,1);}
 const sig=(q,alts)=>q+'|'+alts.slice().sort().join('|');
 if(a5){const old=new Set(a5.split(',').flatMap(f=>JSON.parse(fs.readFileSync(f.trim(),'utf8')).facit).map(f=>sig(f.q,Object.values(f.alternativ))));for(let i=qs.length-1;i>=0;i--)if(old.has(sig(qs[i].q,qs[i].a.map(x=>x[0]))))qs.splice(i,1);}
 const r=rnd(20261231),order=shuffle(qs,r),L='ABCDEFGH',facit=[],fragor=[];
 order.forEach((q,i)=>{const id='F'+String(i+1).padStart(3,'0'),opts=shuffle(q.a.map((x,k)=>({text:x[0],ok:q.m?!!x[2]:k===0,why:x[1]})),r);
  fragor.push({id,...(q.m?{flerval:true}:{}),...(q.brott?{brott:q.brott}:{}),fraga:q.q,alternativ:Object.fromEntries(opts.map((o,k)=>[L[k],o.text]))});
  facit.push({id,crime:q.crime,t:q.t,k:q.k,q:q.q,s:q.s,m:q.m,ratt:opts.map((o,k)=>o.ok?L[k]:'').join(''),alternativ:Object.fromEntries(opts.map((o,k)=>[L[k],o.text])),forklaring:Object.fromEntries(opts.map((o,k)=>[L[k],o.why]))});});
 // Del 2: för varje brott de situationsfrågor där brottet finns bland alternativen. Det avslöjar inte vad som är rätt.
 const grupper={};fragor.forEach((f,i)=>{const t=facit[i].t;if(t!=='typ'&&t!=='grans')return;for(const x of Object.values(f.alternativ))if(titlar.has(x))(grupper[x]??=[]).push(f.id);});
 const del2=Object.entries(grupper).filter(([,v])=>v.length>2).sort(([a],[b])=>a.localeCompare(b,'sv')).map(([k,v])=>k+': '+v.join(' ')).join('\n');
 const lag=(a3||'lagtext-brb8-knivlagen.txt').split(',').map(f=>fs.readFileSync(path.join(root,'kallor/granskning',f.trim()),'utf8').trim()).join('\n\n');
 const mall=fs.readFileSync(path.join(root,'kallor/granskning/instruktion.md'),'utf8');
 const md=mall.replaceAll('{{NAMN}}',a1).replaceAll('{{ANTAL}}',String(fragor.length)).replace('{{GRUPPER}}',()=>del2).replace('{{LAGTEXT}}',()=>lag).replace('{{FRAGOR}}',()=>'[\n'+fragor.map(f=>JSON.stringify(f)).join(',\n')+'\n]');
 fs.mkdirSync(a2,{recursive:true});fs.writeFileSync(path.join(a2,a1+'-fragor.md'),md);fs.writeFileSync(path.join(a2,a1+'-facit.json'),JSON.stringify({namn:a1,skapad:new Date().toISOString().slice(0,10),facit},null,1));
 console.log('Skrev '+fragor.length+' frågor: '+path.join(a2,a1+'-fragor.md')+' ('+Math.round(md.length/1024)+' kB)');
}else if(mode==='--ratta'){
 const raw=fs.readFileSync(a1,'utf8'),m=raw.match(/\{[\s\S]*\}/);if(!m)throw new Error('Hittar ingen JSON i svarsfilen');
 const svar=JSON.parse(m[0]);
 // Det kompakta formatet från --lagvis: svar är ett objekt och anmärkningarna ligger för sig.
 if(svar.svar&&!Array.isArray(svar.svar)){const an={};for(const x of svar.anmarkningar||[])(an[x.id]??=[]).push(x);
  svar.svar=Object.entries(svar.svar).map(([id,s])=>{const l=an[id]||[],har=t=>l.some(x=>x.typ===t);return {id,svar:s,sakerhet:har('osaker')?1:3,flera_forsvarbara:l.flatMap(x=>String(x.andra_svar||'').split('').filter(Boolean)),otydlig:l.some(x=>x.typ!=='grazon'),gra_zon:har('grazon'),kommentar:l.map(x=>x.typ+': '+x.kommentar+(x.forslag?' Förslag: '+x.forslag:'')).join(' / ')};});}
 const F=JSON.parse(fs.readFileSync(a2,'utf8')).facit,by=Object.fromEntries((svar.svar||[]).map(s=>[s.id,s]));
 const saknas=F.filter(f=>!by[f.id]).map(f=>f.id),okanda=(svar.svar||[]).filter(s=>!F.some(f=>f.id===s.id)).map(s=>s.id);
 const fel=[],flaggor=[];let ratt=0;
 for(const f of F){const s=by[f.id];if(!s)continue;const v=(Array.isArray(s.svar)?s.svar.join(''):String(s.svar||'')).toUpperCase().replace(/[^A-H]/g,'').split('').sort().join(''),txt=x=>x.split('').map(c=>c+': '+(f.alternativ[c]||'?')).join(' | ')||'(inget giltigt svar)';
  if(v===f.ratt)ratt++;else fel.push({id:f.id,crime:f.crime,t:f.t,k:f.k,fraga:f.q,facit:txt(f.ratt),granskaren:txt(v),sakerhet:s.sakerhet,kanner_till:s.kanner_till_avgorandet,kommentar:s.kommentar||'',kalla:f.s});
  if(v===f.ratt&&((s.flera_forsvarbara||[]).length||s.otydlig||s.gra_zon||s.skenrekvisit))flaggor.push({id:f.id,crime:f.crime,fraga:f.q,facit:txt(f.ratt),flera_forsvarbara:s.flera_forsvarbara||[],otydlig:!!s.otydlig,gra_zon:!!s.gra_zon,skenrekvisit:s.skenrekvisit||'',kommentar:s.kommentar||''});}
 console.log(JSON.stringify({fragor:F.length,besvarade:F.length-saknas.length,samma_som_facit:ratt,avviker:fel.length,flaggade_trots_ratt:flaggor.length,saknas,okanda,allmant:svar.allmant||''},null,1));
 console.log('\n=== AVVIKELSER ===\n'+JSON.stringify(fel,null,1)+'\n\n=== FLAGGADE ===\n'+JSON.stringify(flaggor,null,1)+'\n\n=== MÖNSTER (skenrekvisit) ===\n'+JSON.stringify(svar.monster||[],null,1));
}else{console.error('Använd --skapa, --lagvis eller --ratta');process.exit(2);}
