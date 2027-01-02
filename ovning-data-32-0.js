/* Övningsfrågor för resten av specialstraffrätten (3.2). Frågorna skrivs som text i ovning-data-32-*.js och blir samma frågeobjekt som i ovning-data-26.js och ovning-data-30.js.
   Formatet, en rad i taget:
   # skattebrottslagen            lagens namn i källan. Koderna nedanför gäller till nästa #-rad.
   ## larmlagen                 ny lag i källan, men koderna ovanför gäller fortfarande
   ~sk v09-skattebrott|När …      koden sk står för brottet; texten förklarar varför det inte stämmer när det är ett felaktigt alternativ.
   ~x -|Text|När …                ett felaktigt alternativ som inte är ett brottskort
   AB (två versaler)            vanliga brott ur listan GEMENSAMMA nedan
   = sk|2 §                       nu kommer frågorna för brottet sk, med källan ”skattebrottslagen 2 §”
   ! text                         varför ”Inget brott” (koden n) inte stämmer för brottet
   1 situation|varför|abc|källa   typexempel på nivå 1 med tre felaktiga alternativ; källan skrivs bara när den är en annan än lagrummet
   i1 situation|varför|varför brottet inte stämmer|bc|källa   situation där rätt svar är ”Inget brott”; brottet självt är alltid ett av de felaktiga alternativen
   ? 2 fråga|+rätt|-fel // varför    rekvisitfråga. Flera rätta svar ger en flervalsfråga, ett rätt svar en fråga med fyra alternativ. */
(()=>{
'use strict';
/* Brott som ofta är felaktiga alternativ. Koderna (två versaler) gäller i alla filer. */
const GEMENSAMMA=Object.fromEntries(`
BE bedrageri|Brottet kräver att någon luras att göra eller låta bli något som ger vinning och ekonomisk skada.
UR v03-urkundsforfalskning|Brottet kräver att någon gör en falsk urkund eller ändrar en äkta. En äkta handling med felaktigt innehåll räcker inte.
FU v03-brukande-av-falsk-urkund|Brottet kräver att någon använder en urkund som är förfalskad.
OF v03-osann-forsakran|Brottet kräver att den osanna uppgiften lämnas på heder och samvete eller under en liknande försäkran.
OI v03-osant-intygande|Brottet gäller den som i ett intyg eller en annan urkund lämnar osann uppgift om annat än egna angelägenheter.
MB v06-missbruk-av-urkund|Brottet gäller den som använder någon annans äkta handling som om den gällde för hen själv.
ME v03-mened|Brottet kräver att någon ljuger under ed.
BF v05-falsk-beskyllning|Brottet kräver att någon osant beskyller en annan för brott hos en myndighet.
TF v03-tjanstefel|Brottet kan bara begås vid myndighetsutövning.
BT v03-brott-mot-tystnadsplikt|Brottet kräver att någon röjer eller utnyttjar en uppgift som hen ska hemlighålla.
DI v03-dataintrang|Brottet kräver att någon olovligen skaffar sig tillgång till, ändrar eller blockerar uppgifter i ett datasystem.
OA v03-olovlig-avlyssning|Brottet kräver att någon olovligen avlyssnar eller spelar in tal med tekniskt hjälpmedel.
PO v03-brytande-av-post-eller-telehemlighet|Brottet gäller den som olovligen tar del av meddelanden under befordran.
KF v03-krankande-fotografering|Brottet kräver att någon fotograferas i hemlighet inomhus i till exempel en bostad, ett omklädningsrum eller en toalett.
VD v03-vallande-till-annans-dod|Brottet kräver att någon dör på grund av oaktsamheten.
VK v03-vallande-till-kroppsskada-eller-sjukdom|Brottet kräver att någon får en kroppsskada eller sjukdom som inte är ringa på grund av oaktsamheten.
FF v03-framkallande-av-fara-for-annan|Brottet kräver grov oaktsamhet som utsätter någon för livsfara eller fara för svår kroppsskada eller allvarlig sjukdom.
AF v03-allmanfarlig-odelaggelse|Brottet kräver att någon orsakar en explosion, översvämning, ett sammanstörtande eller liknande med fara för andra.
AV v04-allmanfarlig-vardsloshet|Brottet kräver att någon av oaktsamhet orsakar till exempel brand, smitta eller en annan allmän fara.
MO v03-mordbrand|Brottet kräver att någon anlägger en brand som innebär fara för liv, hälsa eller omfattande förstörelse.
SA v03-sabotage|Brottet kräver att någon allvarligt stör eller hindrar viktiga samhällsfunktioner genom till exempel skadegörelse.
GI v05-spridande-av-gift-eller-smitta|Brottet kräver att någon skapar allmän fara för människors liv eller hälsa genom gift, smitta eller liknande.
FO v05-forgoring|Brottet gäller den som skapar allmän fara för djur eller växter genom gift, smitta eller liknande.
MI misshandel|Brottet kräver att någon tillfogar en annan person kroppsskada, sjukdom eller smärta.
OH v03-olaga-hot|Brottet kräver ett hot som kan ge den hotade allvarlig rädsla.
OT v03-olaga-tvang|Brottet kräver att någon tvingas genom våld eller hot om brottslig gärning.
OB v15-cover-overtradelse-av-myndighets-bud|Brottet gäller den som bryter mot en åtgärd som en myndighet har gjort, till exempel rubbar utmätt eller förseglad egendom.
OO v03-ohorsamhet-mot-ordningsmakten|Brottet gäller den som inte lyder en order till en folksamling som stör den allmänna ordningen.
VM valdsamt-motstand|Brottet kräver att någon gör fysiskt motstånd mot en tjänsteman.
HT vald-hot-tjansteman|Brottet kräver våld eller hot om våld mot en tjänsteman.
HF v15-cover-hindrande-av-forrattning|Brottet gäller den som utan våld eller hot hindrar en beslutad förrättning.
FS v03-foregivande-av-allman-stallning|Brottet gäller den som utger sig för att utöva myndighet eller ha en viss offentlig tjänst.
SK v03-sjalvtakt|Brottet gäller den som olovligen tar sig rätt på egen hand.
SG skadegorelse|Brottet kräver att någon förstör eller skadar någon annans egendom.
ST stold|Brottet kräver att någon olovligen tar något som tillhör en annan för att behålla det.
EF v03-egenmaktigt-forfarande|Brottet kräver att någon olovligen tar, använder eller rubbar besittningen till något.
OL v03-olovligt-forfogande|Brottet gäller den som förfogar över egendom som hen har men som någon annan äger eller har säkerhet i.
HA v03-haleri|Brottet kräver att någon tar befattning med egendom som kommer från ett brott.
UT v03-utpressning|Brottet kräver att någon tvingas genom olaga tvång till något som ger vinning och skada.
OK v03-ocker|Brottet kräver att någon utnyttjar en annans trångmål, oförstånd eller beroende för att få en förmån i klart missförhållande till motprestationen.
TH v03-troloshet-mot-huvudman|Brottet kräver att någon missbrukar en förtroendeställning och därigenom skadar sin huvudman.
MU v03-tagande-av-muta|Brottet kräver att någon tar emot, godtar ett löfte om eller begär en otillbörlig förmån för sitt arbete.
GM v03-givande-av-muta|Brottet kräver att någon lämnar, utlovar eller erbjuder en otillbörlig förmån.
BO v03-bokforingsbrott|Brottet kräver att bokföringsskyldigheten åsidosätts så att rörelsen inte kan bedömas i huvudsak.
OG v03-oredlighet-mot-borgenarer|Brottet kräver att någon på insolvensens brant gör sig av med egendom av betydande värde.
SV v05-svindleri|Brottet kräver att någon sprider vilseledande uppgifter för att påverka priset på till exempel värdepapper.
AM v04-arbetsmiljobrott|Brottet kräver en skada eller fara som beror på att skyldigheter enligt arbetsmiljölagen har åsidosatts.
DJ v03-djurplageri|Brottet kräver att någon med uppsåt eller av grov oaktsamhet otillbörligt utsätter djur för lidande.
TV v03-tagande-av-olovlig-vag|Brottet gäller den som olovligen tar väg över tomt eller mark som kan skadas.
AK v03-averkan|Brottet gäller den som olovligen tar växande träd, gräs, sten eller liknande i skog och mark.
RA rattfylleri|Brottet kräver att föraren är påverkad eller har druckit så att gränsvärdet är passerat.
OC olovlig-korning|Brottet gäller den som kör ett körkortspliktigt fordon utan rätt att köra det.
VT traffic16-0|Brottet gäller den som i väsentlig mån brister i omsorg och varsamhet i trafiken.
SM traffic16-4|Brottet gäller den som lämnar platsen för en trafikolycka.
MT v03-obehorig-befattning-med-hemlig-uppgift|Brottet kräver att någon utan rätt tar befattning med en hemlig uppgift som rör Sveriges säkerhet.
VH v15-vardsloshet-hemlig-uppgift|Brottet gäller den som av grov oaktsamhet hanterar en hemlig uppgift som rör Sveriges säkerhet fel.
SP v03-spioneri|Brottet kräver uppsåt att gå en främmande makt till handa.
AU v20-underlatenhet-att-avsloja-brott|Brottet gäller den som inte avslöjar ett allvarligt brott som är förestående eller pågår.
FA v03-framjande-av-flykt|Brottet gäller den som hjälper en intagen eller häktad att komma loss.
SY v03-skyddande-av-brottsling|Brottet gäller den som döljer en brottsling eller undanröjer bevis.
OR v03-overgrepp-i-rattssak|Brottet kräver våld eller hot mot den som har gjort en anmälan eller vittnat.
UV v03-uppvigling|Brottet kräver att någon offentligt uppmanar till brott.
HE v03-hets-mot-folkgrupp|Brottet kräver ett spritt meddelande som hotar eller uttrycker missaktning för en folkgrupp.
FT v03-fortal|Brottet kräver att någon pekar ut en annan som brottslig eller klandervärd.
ID v03-olovlig-identitetsanvandning|Brottet kräver att någon använder en annan persons identitetsuppgifter så att hen skadas eller får olägenhet.
SB v09-skattebrott|Brottet gäller den som lämnar oriktig uppgift till en myndighet, eller inte deklarerar, så att skatt kan undandras.
SU v09-smuggling|Brottet gäller den som för in eller ut en vara utan att anmäla den till tullen eller trots ett förbud.
PT v09-penningtvattsbrott|Brottet kräver att någon döljer att pengar eller annan egendom kommer från brott.
VB vapenbrott|Brottet gäller den som har, överlåter eller lånar ut ett skjutvapen utan rätt till det.
NA narkotikabrott-innehav|Brottet kräver att någon olovligen har hand om narkotika.
MJ v19-miljobrott|Brottet gäller den som till exempel släpper ut ett ämne som kan skada människor, djur, växter eller miljön.
KN knivbrott|Brottet gäller kniv eller annat farligt föremål på allmän plats, i skola eller i ett fordon på allmän plats.`.trim().split('\n').map(r=>{const[k,w]=r.split('|'),[c,id]=k.split(' ');return [c,['@'+id,w]];}));
const D=window.BK_OVNING_DATA26,fel=D.fel30;
const fraga=q=>/\?$/.test(q)?q:q+' Vilket brott?';
// Kortens straffskala hänvisar till ett annat brott och räcker inte som facit.
D.skipAuto.push(...['osann-utsaga-infor-nordisk-domstol','ovarsam-utsaga-infor-nordisk-domstol','osann-utsaga-infor-en-internationell-domstol','ovarsam-utsaga-infor-en-internationell-domstol'].map(x=>'v15-family-'+x));
window.BK_FRAGOR32=(text,namn)=>{
 let lag='',K={},id='',s='',inget='',nr=0;
 const fail=m=>fel.push((namn||'ovning-data-32')+' rad '+nr+' ('+id+'): '+m);
 const alt=(k,why)=>{if(k==='n')return ['Inget brott',inget||'Alla rekvisit är uppfyllda.'];const x=K[k]||GEMENSAMMA[k];if(!x){fail('alternativ '+k+' saknas');return ['?','?'];}if(x[0]==='@'+id&&!why)fail('brottet är sitt eget felaktiga alternativ');return [x[0],why||x[1]];};
 const koder=(f,n)=>{const r=f.trim().split(f.includes(' ')?/\s+/:'').filter(Boolean);if(r.length!==n||new Set(r).size!==n)fail('ska ha '+n+' olika felaktiga alternativ: '+f);return r;};
 for(const rad of text.split('\n')){nr++;const l=rad.trim();if(!l)continue;
  const c=l[0],d=l.slice(1).trim().split('|').map(x=>x.trim());
  if(c==='#'){if(d[0][0]==='#')lag=d[0].slice(1).trim();else{lag=d[0];K={};}id='';continue;}
  if(c==='~'){const[k,v]=d[0].split(/\s+/);K[k]=v==='-'?[d[1],d[2]]:['@'+v,d[1]];if(!K[k][1])fail('förklaring saknas för '+k);continue;}
  if(c==='='){id=((K[d[0]]||GEMENSAMMA[d[0]])?.[0]||'').replace(/^@/,'');s=(lag+' '+(d[1]||'')).trim();inget='';if(!id)fail('okänd kod '+d[0]);else if(D.sets[id])fail('brottet har redan frågor');D.sets[id]??=[];(window.BK_OVNING32_IDS||=[]).push(id);continue;}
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
