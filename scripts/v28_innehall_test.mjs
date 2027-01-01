import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {fileURLToPath} from 'node:url';
// 2.8: innehållsregler för Lär dig brotten. Typexemplen ska beskriva handlingar, vara märkta med källa och bygga på lästa avgöranden.
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const w={},ctx=vm.createContext({window:w});for(const f of ['typexempel-19.js','ovning-data-26.js','ovning-data-30.js',...fs.readdirSync(root).filter(f=>/^ovning-data-32.*\.js$/.test(f)).sort()])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const D=w.BK_OVNING_DATA26,bad=[];
const blad=fs.readdirSync(path.join(root,'kallor/blad')).filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync(path.join(root,'kallor/blad',f),'utf8')));
const last=new Set(),known=new Set();
const key=s=>s.replace(/\s+/g,' ').replace(/^NJA (\d{4}) s\. (\d+)$/,'nja/$1s$2').replace(/^RH (\d{4}):(\d+)$/,'rh/$1:$2');
for(const b of blad)for(const[k,v]of Object.entries(b.fall)){known.add(k);if(v.status==='last')last.add(k);}
// Brottsnamn och deras verbformer får inte stå i ett typexempels frågetext.
const NAMN=/(?<![a-zåäö])(våldtäkt\w*|våldta\w*|ofreda\w*|förtal\w*|förolämp\w*|kopple\w*|ocker\w*|människorov\w*|kidnapp\w*|förfölj\w*|fridskränk\w*|hemfridsbrott\w*|svindleri\w*|stöld\w*|stjäl\w*|stal|stulit|stulen|stulna|snatt\w*|rån|rånet|råna\w*|rånar\w*|bankrån\w*|gaturån\w*|inbrott\w*|tillgrep\w*|tillgrip\w*|tillgrepp\w*|egenmäkt\w*|självtäkt\w*|energiavled\w*|misshand\w*|hot|hotet|hota\w*|utpress\w*|bedrägeri\w*|bedra\w*|häleri\w*|olaga|intrång\w*|skadegör\w*|knivbrott\w*|förskingr\w*|mord\w*|mörda\w*|dråp\w*|barnadråp\w*|vålla\w*|arbetsmiljöbrott\w*|framkalla\w*)(?![a-zåäö])/i;
const CASE=/(NJA \d{4} s\. \d+|RH \d{4}:\d+)/g;
// Nya avgöranden som ännu saknar NJA-nummer anges med målnummer och ska finnas i ett källblad som hd/<målnummer>/<datum>.
const MAL=/mål (B ?\d+-\d+)/;
let typ=0,cited=new Set();const n30=[],saknar=[],lika=[];
const STOPP=new Set('vilket brott utgångspunkten honom henne hans hennes eller efter under med som till från utan person personen'.split(' '));
const ord=s=>new Set(s.toLowerCase().replace(/[^a-zåäö ]/g,' ').split(/\s+/).filter(x=>x.length>3&&!STOPP.has(x)));
for(const[id,qs]of Object.entries(D.sets)){
 const t=qs.filter(q=>q.t==='typ');typ+=t.length;
 // 3.0: 3–10 typexempel där brottet självt är rätt svar, minst två rekvisitfrågor och inga exempel som är samma som brottskortets.
 const egna=t.filter(q=>q.a[0][0]==='@'+id).length,rekv=qs.filter(q=>q.t==='rekv').length;// Situationer där rätt svar är ”Inget brott” är också typexempel och räknas i snittet.
 const inget=qs.filter(q=>q.t==='grans'&&/^Inget brott/.test(q.a[0][0])&&q.q.length>60).length;n30.push([id,egna+inget,rekv]);
 if(egna<3||egna+inget>10)saknar.push(id+': '+egna+' + '+inget+' typexempel (ska vara 3–10)');
 if(rekv<2)saknar.push(id+': '+rekv+' rekvisitfrågor (ska vara minst 2)');
 for(const q of t){const B=ord(q.q);for(const k of (w.BK_TYPEX19[id]||[])){const A=ord(k[1]),g=[...A].filter(x=>B.has(x)).length/Math.min(A.size,B.size);if(g>=.6)lika.push(id+': '+q.q.slice(0,70)+' ~ '+k[1].slice(0,70));}}
 for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){const A=ord(t[i].q),B=ord(t[j].q),g=[...A].filter(x=>B.has(x)).length/Math.min(A.size,B.size);if(g>=.75)lika.push(id+': två nästan likadana typexempel: '+t[i].q.slice(0,60)+' / '+t[j].q.slice(0,60));}
 for(const q of qs){
  const where=id+' / '+q.q.slice(0,60);
  for(const m of JSON.stringify(q).matchAll(CASE)){const k=key(m[1]);cited.add(k);
   if(!known.has(k))bad.push(where+': '+m[1]+' finns inte i något källblad');
   else if(!last.has(k))bad.push(where+': '+m[1]+' är inte läst i sin helhet enligt källbladet');}
  {const mm=JSON.stringify(q).match(MAL);if(mm){const pre='hd/'+mm[1].replace(/\s/g,'')+'/';if(![...last].some(k=>k.startsWith(pre)))bad.push(where+': mål '+mm[1]+' är inte antecknat som läst i något källblad');else cited.add(pre);}}
  if(q.t!=='typ'){if(q.k)bad.push(where+': k hör bara till typexempel');continue;}
  if(!['p','f','e'].includes(q.k))bad.push(where+': typexemplet saknar källmärkning (k)');
  if(q.k==='p'&&!CASE.test(q.s)&&!MAL.test(q.s))bad.push(where+': märkt praxis men källan anger inget avgörande');CASE.lastIndex=0;
  if(q.k==='f'&&!/prop\. \d{4}\/\d{2,4}:\d+/i.test(q.s))bad.push(where+': märkt förarbeten men källan anger ingen proposition');
  if(q.k==='e'&&!/BrB \d+:\d+|[Kk]nivlagen \d|\d+ (?:[a-z] )?§/.test(q.s))bad.push(where+': eget exempel ska ange lagrummet det följer av');
  const m=q.q.replace(/”[^”]*”/g,'').match(NAMN);// citat ur målet (t.ex. ett sökord) räknas inte
  if(m)bad.push(where+': brottsnamn eller verbform i frågetexten: '+m[0]);
 }
}
const snitt=n30.reduce((n,x)=>n+x[1],0)/n30.length;
if(process.argv.includes('--lage')){// läget under arbetet: node scripts/v28_innehall_test.mjs --lage [regex]
 const re=new RegExp(process.argv[process.argv.indexOf('--lage')+1]||'.');console.log([...D.fel30,...bad,...saknar,...lika].filter(x=>re.test(x)).join('\n')+'\nfel '+bad.length+', saknar '+saknar.length+', lika '+lika.length+', snitt '+snitt.toFixed(2)+', typexempel '+typ);process.exit(0);}
bad.push(...D.fel30,...saknar,...lika);if(snitt<5.5||snitt>6.5)bad.push('snittet är '+snitt.toFixed(2)+' typexempel per brott (ska vara 5,5–6,5)');
assert.deepEqual(bad,[],'\n'+bad.join('\n'));
const kap8=blad.find(b=>/8 kap/.test(JSON.stringify(b.lag||b.kapitel||'')))||blad[0];
console.log('PASS v28 innehåll: '+typ+' typexempel märkta med källa, inga brottsnamn i frågetexterna, '+cited.size+' åberopade avgöranden lästa enligt källbladen');
