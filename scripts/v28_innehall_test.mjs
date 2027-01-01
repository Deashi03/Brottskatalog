import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {fileURLToPath} from 'node:url';
// 2.8: innehållsregler för Lär dig brotten. Typexemplen ska beskriva handlingar, vara märkta med källa och bygga på lästa avgöranden.
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const w={};vm.runInNewContext(fs.readFileSync(path.join(root,'ovning-data-26.js'),'utf8'),{window:w});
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
let typ=0,cited=new Set();
for(const[id,qs]of Object.entries(D.sets)){
 const t=qs.filter(q=>q.t==='typ');typ+=t.length;
 if(t.length<6&&!(D.farre&&D.farre[id]&&D.farre[id].length>40))bad.push(id+': '+t.length+' typexempel, och inget skäl angivet i farre');
 if(t.length>=6&&D.farre&&D.farre[id])bad.push(id+': står i farre men har sex typexempel');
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
assert.deepEqual(bad,[],'\n'+bad.join('\n'));
const kap8=blad.find(b=>/8 kap/.test(JSON.stringify(b.lag||b.kapitel||'')))||blad[0];
console.log('PASS v28 innehåll: '+typ+' typexempel märkta med källa, inga brottsnamn i frågetexterna, '+cited.size+' åberopade avgöranden lästa enligt källbladen');
