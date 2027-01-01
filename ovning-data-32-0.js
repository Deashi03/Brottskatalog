/* Övningsfrågor för resten av specialstraffrätten (3.2). Frågorna skrivs som text i ovning-data-32-*.js och blir samma frågeobjekt som i ovning-data-26.js och ovning-data-30.js.
   Formatet, en rad i taget:
   # skattebrottslagen            lagens namn i källan. Koderna nedanför gäller till nästa #-rad.
   ~sk v09-skattebrott|När …      koden sk står för brottet; texten förklarar varför det inte stämmer när det är ett felaktigt alternativ.
   ~x -|Text|När …                ett felaktigt alternativ som inte är ett brottskort
   = sk|2 §                       nu kommer frågorna för brottet sk, med källan ”skattebrottslagen 2 §”
   ! text                         varför ”Inget brott” (koden n) inte stämmer för brottet
   1 situation|varför|abc|källa   typexempel på nivå 1 med tre felaktiga alternativ; källan skrivs bara när den är en annan än lagrummet
   i1 situation|varför|varför brottet inte stämmer|bc|källa   situation där rätt svar är ”Inget brott”; brottet självt är alltid ett av de felaktiga alternativen
   ? 2 fråga|+rätt|-fel // varför    rekvisitfråga. Flera rätta svar ger en flervalsfråga, ett rätt svar en fråga med fyra alternativ. */
(()=>{
'use strict';
const D=window.BK_OVNING_DATA26,fel=D.fel30;
const fraga=q=>/\?$/.test(q)?q:q+' Vilket brott?';
window.BK_FRAGOR32=(text,namn)=>{
 let lag='',K={},id='',s='',inget='',nr=0;
 const fail=m=>fel.push((namn||'ovning-data-32')+' rad '+nr+' ('+id+'): '+m);
 const alt=(k,why)=>{if(k==='n')return ['Inget brott',inget||'Alla rekvisit är uppfyllda.'];const x=K[k];if(!x){fail('alternativ '+k+' saknas');return ['?','?'];}if(x[0]==='@'+id&&!why)fail('brottet är sitt eget felaktiga alternativ');return [x[0],why||x[1]];};
 const koder=(f,n)=>{const r=f.trim().split(f.includes(' ')?/\s+/:'').filter(Boolean);if(r.length!==n||new Set(r).size!==n)fail('ska ha '+n+' olika felaktiga alternativ: '+f);return r;};
 for(const rad of text.split('\n')){nr++;const l=rad.trim();if(!l)continue;
  const c=l[0],d=l.slice(1).trim().split('|').map(x=>x.trim());
  if(c==='#'){lag=d[0];K={};id='';continue;}
  if(c==='~'){const[k,v]=d[0].split(/\s+/);K[k]=v==='-'?[d[1],d[2]]:['@'+v,d[1]];if(!K[k][1])fail('förklaring saknas för '+k);continue;}
  if(c==='='){id=(K[d[0]]?.[0]||'').replace(/^@/,'');s=(lag+' '+(d[1]||'')).trim();inget='';if(!id)fail('okänd kod '+d[0]);else if(D.sets[id])fail('brottet har redan frågor');D.sets[id]??=[];continue;}
  const qs=D.sets[id];if(!qs){fail('rad utan brott');continue;}
  if(c==='!'){inget=d.join('|');continue;}
  if(c==='?'){const m=d[0].match(/^([123])\s+(.+)$/);if(!m){fail('rekvisitfråga utan nivå');continue;}
   const a=d.slice(1).map(x=>{const[t,w]=x.slice(1).split(' // ').map(y=>y.trim()),ok=x[0]==='+';if(!ok&&(x[0]!=='-'||!w))fail('svar: '+x);return [t,w||'Det följer av '+s+'.',ok?1:0];}),r=a.filter(x=>x[2]),f=a.filter(x=>!x[2]);
   if(!r.length||f.length<2||(r.length===1&&f.length<3))fail('för få svar: '+d[0]);
   qs.push(r.length>1?{t:'rekv',n:+m[1],m:1,q:m[2],a:r.concat(f),s}:{t:'rekv',n:+m[1],q:m[2],a:r.concat(f.slice(0,3)).map(x=>x.slice(0,2)),s});continue;}
  d[0]=l.split('|')[0].trim();const m=d[0].match(/^(i?)([123])\s+(.+)$/);if(!m){fail('okänd rad: '+l.slice(0,60));continue;}
  if(m[1]){const[,why,egen,f,src]=d;if(!f){fail('ofullständig i-rad');continue;}qs.push({t:'grans',n:+m[2],q:fraga(m[3]),a:[['Inget brott',why],['@'+id,egen],...koder(f,2).map(k=>alt(k))],s:src||s});}
  else{const[,why,f,src]=d;if(!f){fail('ofullständig rad');continue;}qs.push({t:'typ',k:/NJA|RH \d/.test(src||'')?'p':/prop\./.test(src||'')?'f':'e',n:+m[2],q:fraga(m[3]),a:[['@'+id,why],...koder(f,3).map(k=>alt(k))],s:src||s});}
 }
};
})();
