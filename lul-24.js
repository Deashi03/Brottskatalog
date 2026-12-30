/* Brottskatalog 2.4 – ung misstänkt: exakt besked för läget, ordnat efter arbetsmoment.
 *
 * Verktyget frågar tills det vet vilket läge du står i och visar sedan bara det som gäller där.
 * Två regler gäller för frågorna och kontrolleras i scripts/v24_test.mjs:
 *  1. Ett tryck per fråga: ja och nej eller högst fyra svarsknappar. Inga textfält.
 *  2. Ingen onödig fråga: en fråga ställs bara om svaret kan ändra resultatet.
 * Regel 2 följer av hur motorn är byggd: facts() frågar efter ett svar först när det behövs,
 * och build() läser bara det facts() har tagit fram.
 *
 * FU-ledning och åklagarkontakt räknas ut av BK_FU18 (fu-ledning-18.js), med de svar verktyget redan har.
 * Reglerna där skrivs inte en gång till här.
 *
 * Källor (kontrollerade 2026-12-21):
 *  - Lagen (1964:167) med särskilda bestämmelser om unga lagöverträdare, lydelse t.o.m. SFS 2026:1662
 *  - Brottsbalken 1 kap. 6 § (SFS 2026:1528), rättegångsbalken 23 kap. 7–9 a §§, förundersökningskungörelsen (1947:948)
 *  - Åklagarmyndighetens föreskrifter ÅFS 2005:9, konsoliderad, senast ändrad ÅFS 2019:2 (1 §: gäller även utredningar enligt 31 § LuL, utom 7 § 5)
 *  - Riksåklagarens riktlinjer RåR 2006:3, konsoliderad version, senast ändrad 2026-09-10
 *  - Åklagarmyndighetens rättsliga vägledning RäV 2022:19 (uppdaterad september 2026) och RäV 2026:8
 *  - Riksåklagarens rättsliga ställningstagande RåRS 2026:1
 * Riktlinjerna riktar sig till åklagare. De återges här i den del de styr polisens arbete.
 */
(()=>{'use strict';
const CHECKED='2026-12-21';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const byId=id=>(window.BK_APP17&&window.BK_APP17.crimes||[]).find(x=>x.id===id)||null;

/* RåR 2006:3 avsnitt 4.5: brott där offentlig försvarare normalt inte behövs (om den unge inte är frihetsberövad). */
const NO_DEFENDER=new Set(['ringa-stold','olovlig-korning','grov-olovlig-korning','ringa-narkotikabrott-bruk','ringa-narkotikabrott-innehav','v09-ringa-narkotikasmuggling','v06-missbruk-av-urkund']);
/* RåR 2006:3 avsnitt 4.5.3 – förbehåll för när försvarare normalt inte behövs. Visas under frågan om försvarare. */
const TRIM='Gäller inte om fordonet är trimmat så att en annan behörighet krävs. Svara då ja.';
const DRUG60='Gäller bara eget bruk eller innehav för eget bruk där straffvärdet inte väntas överstiga 60 dagsböter. Svara annars ja.';
const DEF_CAVEAT={'olovlig-korning':TRIM,'grov-olovlig-korning':TRIM,'ringa-narkotikabrott-bruk':DRUG60,'ringa-narkotikabrott-innehav':DRUG60,'v09-ringa-narkotikasmuggling':DRUG60,
 'v06-missbruk-av-urkund':'Gäller bara lånad legitimation för att komma in på en nöjeslokal med åldersgräns. Svara annars ja.'};
/* LuL 36 b §: provtagning vid misstanke om eget bruk av narkotika. */
const DRUG_USE=new Set(['ringa-narkotikabrott-bruk']);

/* card(c) → det brottet självt avgör. Trösklarna för försök, förberedelse och stämpling följer det fullbordade brottet. */
function card(c){
 const b=c&&c.stageParentId?(byId(c.stageParentId)||c):c;
 const r=c.penaltyRange||{},br=b.penaltyRange||{};
 const max=Number(r.max)||0,life=!!r.life,bmin=Number(br.min)||0;
 const unknown=!c.penaltyRange||!Number.isFinite(Number(r.max));
 return {id:b.id,stage:c.stageType||null,unknown,
  prison:unknown||life||max>0,            // fängelse kan följa
  over6m:unknown||life||max>0.5,          // mer än sex månader i straffskalan
  min1:bmin>=1,                           // LuL 31 § första stycket och 36 a §
  min4:bmin>=4,                           // BrB 1:6 andra stycket, LuL 36 k och 38 §§
  noDefender:NO_DEFENDER.has(b.id)&&!c.stageType,
  drugUse:DRUG_USE.has(b.id)};
}

/* Källhänvisningar. LuL, RB och FUK går att öppna; riktlinjer visas som text. */
const L=p=>({t:'LuL '+p+' §',sfs:'1964-167',chap:'',para:String(p).replace(/\s/g,'')});
const RB=(k,p)=>({t:'RB '+k+':'+p,sfs:'1942-740',chap:String(k),para:String(p).replace(/\s/g,'')});
const FUK=p=>({t:'FUK '+p+' §',sfs:'1947-948',chap:'',para:String(p).replace(/\s/g,'')});
const T=t=>({t});
const RAR='RåR 2006:3',RAV='RäV 2022:19',RAV14='RäV 2026:8',AFS='ÅFS 2005:9';

/* ---------- Frågorna ----------
 * block = rubriken över frågan. options saknas = ja eller nej. Högst fyra svar. */
const YN=[[true,'Ja'],[false,'Nej']];
const Q={
 age:{block:'Grund',text:'Hur gammal var den unge när brottet begicks?',hint:'Åldern vid brottet avgör, inte åldern i dag.',
  options:[['15','15, 16 eller 17 år'],['14','14 år'],['12','12 eller 13 år'],['u12','Under 12 år']],
  info:{t:['Den som har fyllt 15 år kan dömas för brott och utreds i en förundersökning. Den som är yngre kan inte dömas, men brottet kan utredas enligt 31 § LuL.',
    'En 14-åring kan dömas för de allra allvarligaste brotten. Det gäller brott som begås från den 10 september 2026 och där minimistraffet är fängelse i fyra år eller mer.',
    'LuL:s särskilda regler för handläggningen gäller så länge den unge inte har fyllt 18 år.'],src:'BrB 1:6, LuL 1 och 1 a §§'}},
 after:{block:'Grund',text:'Begicks brottet den 10 september 2026 eller senare?',hint:'Då kan en 14-åring dömas för det här brottet.',
  info:{t:['Svaret avgör om brottet utreds i en förundersökning eller i en utredning enligt 31 § LuL.',
    'Straffbarhet från 14 år gäller bara brott som har begåtts från den 10 september 2026. Äldre brott följer reglerna för barn under 15 år.',
    'Regeln är tidsbegränsad och gäller till den 10 september 2031.'],src:'BrB 1:6 andra stycket, LuL 38 e §, '+RAV14+' kap. 7'}},
 place:{block:'Grund',text:'Var är den unge just nu?',hint:'Välj det som gäller i den här stunden.',
  options:[['gripen','Gripen'],['forhor','Hos polisen för förhör'],['fri','Inte hos polisen']],
  info:{t:['Gripen: anmälan till åklagare, arrest och anhållande tas med.','Hos polisen för förhör: den unge är medtagen, hämtad eller kallad och inte fri att gå. Då tas tidsgränserna för förhör och överlämnandet till en vuxen med.','Inte hos polisen: den unge är på fri fot.'],src:'LuL 6 a, 14 och 35 §§, RB 23:9'}},
 placeYoung:{block:'Grund',text:'Är barnet hos polisen för förhör?',hint:'Svara ja om barnet är medtaget eller hämtat och inte fritt att gå.',
  info:{t:['Svaret avgör om tidsgränsen för förhör och överlämnandet till en vuxen tas med.','Ett barn under 15 år får aldrig sättas i arrest.'],src:'RB 23:9, LuL 14 och 35 §§'}},
 reported:{block:'Gripandet',text:'Är gripandet anmält till åklagaren?',hint:'Svara ja om åklagaren har fått besked, även om inget beslut har kommit.',
  info:{t:['Gripandet av en ung person ska anmälas till åklagaren så snart som möjligt, och innan förhöret hålls.','Åklagaren häver gripandet direkt om fortsatt frihetsberövande är uteslutet.'],src:RAR+' avsnitt 3.4, RB 24:8'}},
 decision:{block:'Gripandet',text:'Vad har åklagaren beslutat?',
  options:[['inget','Inget beslut än'],['anhallen','Den unge är anhållen'],['ejanhallen','Inte anhållen, gripandet är hävt']],
  info:{t:['Anhållen: åklagaren leder förundersökningen, och reglerna för den som är anhållen tas med.','Inte anhållen: du får hålla kvar den unge i högst sex timmar för att lämna över honom eller henne till en vuxen.'],src:'RB 24:8, LuL 14 och 23 §§'}},
 akHas:{block:'Ledning',text:'Har åklagaren fått ärendet?',hint:'Åklagaren ska leda utredningen om det här brottet.',
  info:{t:['Svaret avgör om överlämnandet till åklagaren står under Gör nu.','När åklagaren leder ska åklagaren som huvudregel kontaktas innan förhör med den misstänkte hålls.'],src:'RB 23:3, RåR 2017:3'}},
 socReq:{block:'Utredning',text:'Har socialnämnden begärt att brottet ska utredas?',hint:'Brottet är inte så allvarligt att en utredning ska inledas ändå.',
  options:[['ja','Ja'],['nej','Nej'],['otillfragad','Socialnämnden vet inte om brottet än']],
  info:{t:['För lindrigare brott inleds en utredning mot ett barn under 15 år i första hand när socialnämnden begär det, för att nämnden ska kunna bedöma barnets behov av insatser.','Innan socialnämnden har begärt utredning får du normalt bara hålla förhör med barnet.'],src:'LuL 31 § andra stycket och 34 § tredje stycket'}},
 ground:{block:'Utredning',text:'Finns det något annat skäl att utreda brottet?',hint:'Utan ett sådant skäl inleds ingen utredning nu.',
  options:[['medg','Någon som har fyllt 15 år kan ha deltagit'],['gods','Stöldgods eller annat gods ska eftersökas'],['intresse','Ett allmänt eller enskilt intresse kräver det'],['nej','Nej']],
  info:{t:['En utredning får inledas utan socialnämndens begäran i tre fall: för att klarlägga om någon som kan dömas har deltagit, för att efterforska gods, eller om det annars är påkallat av allmänna eller enskilda intressen.',
    'Exempel på allmänna eller enskilda intressen: angrepp på polis eller räddningstjänst, bombhot mot en skola, seriebrott, omfattande stölder eller skadegörelse i ett område, sexualbrott och grovt olaga hot.','Brott som bara kan ge böter faller i princip utanför.'],src:'LuL 31 § tredje stycket, '+RAV+' 3.6'}},
 guardian:{block:'Underrättelser',text:'Är vårdnadshavaren underrättad om misstanken?',hint:'Gäller också en fosterförälder eller annan som har en fostrande roll.',
  info:{t:['Vårdnadshavaren ska underrättas omedelbart när den unge är skäligen misstänkt, och kallas till förhöret.','Är den unge frihetsberövad ska underrättelsen också gälla frihetsberövandet och skälen för det.'],src:'LuL 5 och 33 §§'}},
 guardianWhy:{block:'Underrättelser',text:'Finns det skäl att vänta med eller avstå från underrättelsen?',
  options:[['nej','Nej'],['utredning','Ja, utredningen skulle skadas'],['basta','Ja, det vore emot den unges bästa']],
  info:{t:['Undersökningsledaren får skjuta upp underrättelsen om det är nödvändigt för utredningen.','Underrättelsen ska inte lämnas om det strider mot den unges bästa, till exempel om det finns risk för att barnet bestraffas hemma eller om vårdnadshavaren själv är inblandad.'],src:'LuL 5 § andra stycket och 33 §, '+RAV+' 7'}},
 soc:{block:'Underrättelser',text:'Är socialnämnden underrättad om misstanken?',
  info:{t:['Socialnämnden ska underrättas genast när en ung person är skäligen misstänkt för ett brott som kan ge fängelse.','Mot ett barn under 15 år ska nämnden också underrättas när en utredning har inletts.'],src:'LuL 6 och 34 §§'}},
 worry:{block:'Underrättelser',text:'Finns det oro för att den unge far illa?',hint:'Till exempel i hemmet eller i miljön där den unge påträffades.',
  info:{t:['Den som i sitt arbete misstänker att ett barn far illa ska genast anmäla det till socialnämnden. Det gäller också utanför en brottsutredning.'],src:'SoL 19 kap. 1 §'}},
 interview:{block:'Förhör',text:'Var står du med förhöret med den unge?',
  options:[['nu','Förhör ska hållas nu'],['hallits','Förhör har hållits'],['inget','Inget förhör just nu']],
  info:{t:['Förhör ska hållas nu: reglerna för själva förhöret tas med.','Förhör har hållits: det som ska göras efter förhöret tas med.'],src:'LuL 5, 7, 24, 32 och 34 §§, FUK 12 och 15–18 §§'}},
 wantDef:{block:'Förhör',text:'Vill den unge eller vårdnadshavaren ha en försvarare?',hint:'För det här brottet behövs normalt ingen offentlig försvarare.',
  info:{t:['Det räcker att den unge eller vårdnadshavaren begär försvarare. Fråga vårdnadshavaren först om önskemål, sedan den unge.','Försvarare ska också begäras om utredningen är ovanligt komplicerad, om skadeståndet väntas överstiga ett halvt prisbasbelopp eller om den unge har psykisk ohälsa eller en funktionsnedsättning. Svara ja i de fallen.'],src:RAR+' avsnitt 4.4 och 4.5'}},
 defReq:{block:'Förhör',text:'Är behovet av offentlig försvarare anmält?',hint:'Svara ja också om en försvarare redan är förordnad.',
  info:{t:['För en misstänkt under 18 år ska en offentlig försvarare förordnas, om det inte är uppenbart att den unge saknar behov av det. Undersökningsledaren anmäler behovet hos rätten.'],src:'LuL 24 §, '+RAR+' avsnitt 4.4'}},
 defHere:{block:'Förhör',text:'Är försvararen med vid förhöret?',hint:'På plats, per telefon eller på video.',
  info:{t:['Det första förhöret, och alla förhör i sak, hålls med försvararen närvarande.','Försvararen får delta per telefon eller video om den unge och försvararen tycker att det är lämpligt.'],src:'LuL 24 §, '+RAR+' avsnitt 4.6'}},
 socPresent:{block:'Förhör',text:'Kan socialtjänsten vara med vid förhöret?',
  info:{t:['En företrädare för socialtjänsten ska vara med vid förhöret. Svaret avgör vad som gäller om det inte går.'],src:'LuL 7 och 34 §§'}},
 consent:{block:'Förhör',text:'Har undersökningsledaren medgett förhöret?',
  info:{t:['Förhör med ett barn under 15 år får hållas bara efter medgivande av undersökningsledaren.','Utan medgivande får du bara ställa de frågor som är oundgängliga för att klarlägga om barnet har begått brottet.'],src:'FUK 15 §'}},
 counsel:{block:'Förhör',text:'Har någon begärt juridiskt biträde för barnet?',hint:'Till exempel barnet eller vårdnadshavaren.',
  info:{t:['Polisen kan inte själv ansöka om juridiskt biträde. Åklagaren eller vårdnadshavaren ansöker hos tingsrätten. Under jourtid görs ansökan hos beredskapsdomstolen.'],src:'LuL 32 a §, '+RAV+' 6'}},
 confessed:{block:'Förhör',text:'Har den unge erkänt brottet?',hint:'Svara ja också om det är uppenbart att den unge har begått brottet.',
  info:{t:['Svaret avgör om du får uppmana den unge att rätta till skadan och om medling kan bli aktuell. Båda förutsätter ett erkännande.'],src:'LuL 13 §, medlingslagen 5 §'}},
 force:{block:'Tvångsmedel',text:'Behöver du använda tvångsmedel mot barnet?',hint:'Till exempel beslag, husrannsakan, kroppsvisitation eller provtagning.',
  info:{t:['Mot ett barn under 15 år får bara de tvångsmedel användas som räknas upp i LuL och i 23 kap. 7–9 a §§ rättegångsbalken.'],src:'LuL 35 a–36 m §§'}},
 forceKind:{block:'Tvångsmedel',text:'Vilket tvångsmedel gäller det?',
  info:{t:['Bara de tvångsmedel som är tillåtna för det här brottet visas.'],src:'LuL 36–36 m §§'}}
};
const FORCE_OPTS={vanliga:'Beslag, husrannsakan eller kroppsvisitation',sarskilda:'Mobiltelefon inför förhör, kvarstad eller penningbeslag',besiktning:'Kroppsbesiktning',drog:'Drogtest',dna:'Dna-prov, fingeravtryck eller fotografi'};

/* regime(age, after, k) → 'vuxen' (reglerna för den som fyllt 15 år) eller 'barn' (utredning enligt 31 § LuL). */
function regime(age,after,k){
 if(age==='15')return 'vuxen';
 if(age==='14'&&k.min4&&after===true)return 'vuxen';
 return 'barn';
}

/* ---------- FU-ledning och åklagarkontakt: hämtas från BK_FU18 ---------- */
function fuLead(c,f,ask){
 const F=window.BK_FU18;
 if(!F||!F.classify||!F.classify(c))return null;
 // Det verktyget redan vet: den unge är den misstänkte, är under 18 år och är inte polisanställd. Försvararfrågan avgörs av LuL.
 const a={gripen:f.regime==='vuxen'&&f.gripenNow,misstankt:true,pol:false,polTjanst:false,ung:true,forsvarare:false,mal18:false};
 // ÅFS 2005:9 1 §: 7 § 5 (målsägande under 15 år) gäller inte utredningar enligt 31 § LuL.
 if(f.regime==='barn')a.mal15=false;
 for(let i=0;i<24;i++){
  const r=F.assess(c,a);
  if(r.unsupported)return null;
  if(r.result)return r.result;
  const q=r.question,spec={block:'Ledning',text:q.text,hint:q.hint||'',info:q.info||null};
  if(q.id==='svar'&&q.items&&q.items.length>4){
   const one=ask('fu_svar1',{...spec,items:q.items.slice(0,4)});
   a.svar=one||ask('fu_svar2',{...spec,text:'Gäller något av det här?',items:q.items.slice(4)});
  }else a[q.id]=ask('fu_'+q.id,{...spec,items:q.items||null});
 }
 return null;
}

/* ---------- facts(): tar fram läget. Frågar bara efter det som behövs, i blockordning. ---------- */
function facts(c,k,ask){
 const f={k};
 f.age=ask('age',Q.age);
 f.is14=f.age==='14';f.u12=f.age==='u12';
 f.after=f.is14&&k.min4?ask('after',Q.after):null;
 f.regime=regime(f.age,f.after,k);
 const vux=f.regime==='vuxen';
 // Under 14 år tas gripande inte upp.
 f.place=(f.age==='15'||f.is14)?ask('place',Q.place):(ask('placeYoung',Q.placeYoung)?'forhor':'fri');
 f.gripen=f.place==='gripen';f.taken=f.place==='forhor';
 if(vux&&f.gripen){
  f.reported=ask('reported',Q.reported);
  f.decision=f.reported?ask('decision',Q.decision):null;
 }
 f.anhallen=f.decision==='anhallen';f.released=f.decision==='ejanhallen';
 f.gripenNow=f.gripen&&!f.released;
 // Frihetsberövad i den mening som avgör försvararfrågan (RåR 2006:3 avsnitt 4.4).
 f.held=vux&&f.gripenNow;
 if(!vux){
  if(k.min1)f.utr='ska';
  else{
   f.socReq=ask('socReq',Q.socReq);
   if(f.socReq==='ja')f.utr='far';
   else{f.ground=ask('ground',Q.ground);f.utr=f.ground==='nej'?'ej':'far';}
  }
 }
 // Ledning. Anhåller åklagaren tar åklagaren över, och inga fler frågor om ledningen behövs.
 if(f.anhallen)f.lead={lead:'ak',leadText:'Åklagarledd',reasons:['Åklagaren har anhållit den unge. Då leder åklagaren förundersökningen ('+AFS+' 8 § 4).'],later:[],notes:[],sources:[]};
 else if(vux||f.utr!=='ej')f.lead=fuLead(c,f,ask);
 else f.lead=null;
 f.ak=!!f.lead&&(f.lead.lead==='ak'||f.lead.lead==='su');
 // Har åklagaren ärendet? Frågas inte när gripandet redan avgör det.
 if(f.ak&&!(vux&&f.gripen))f.akHas=ask('akHas',Q.akHas);
 f.guardian=ask('guardian',Q.guardian);
 f.guardianWhy=f.guardian?null:ask('guardianWhy',Q.guardianWhy);
 f.socDue=vux?k.prison:(k.prison||f.utr!=='ej');
 f.soc=f.socDue?ask('soc',Q.soc):null;
 f.worry=ask('worry',Q.worry);
 f.interview=ask('interview',Q.interview);
 f.talk=f.interview==='nu';
 if(vux){
  f.needDef=!(k.noDefender&&!f.held)||ask('wantDef',DEF_CAVEAT[k.id]?{...Q.wantDef,hint:Q.wantDef.hint+' '+DEF_CAVEAT[k.id]}:Q.wantDef);
  if(f.needDef){
   f.defReq=ask('defReq',Q.defReq);
   f.defHere=f.talk&&f.defReq?ask('defHere',Q.defHere):false;
  }
  if(f.talk&&k.prison)f.socPresent=ask('socPresent',Q.socPresent);
  f.confessed=ask('confessed',Q.confessed);
 }else{
  if(f.talk){f.consent=ask('consent',Q.consent);f.socPresent=ask('socPresent',Q.socPresent);}
  if(f.utr!=='ej')f.counsel=ask('counsel',Q.counsel);
  f.force=ask('force',Q.force);
  if(f.force){
   const o=['vanliga','sarskilda'];
   if(k.min1)o.push('besiktning');
   if(k.drugUse)o.push('drog');
   if(k.min4)o.push('dna');
   f.forceKind=ask('forceKind',{...Q.forceKind,options:o.map(x=>[x,FORCE_OPTS[x]])});
  }
 }
 return f;
}

/* ---------- build(): resultatet för läget ----------
 * Rad: R(typ, rubrik, text, källor, mer, tillägg). typ = ska | far | inte | tid | klar.
 * now = plats under Gör nu (lägst först). stop = visas i stopprutan. */
const R=(kind,title,text,src,more,x)=>({kind,title,text,src:src||[],more:more||[],...(x||{})});
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);

function leadRows(f,vux){
 const ld=f.lead,word=vux?'förundersökningen':'utredningen',rows=[];
 const fix=s=>vux?s:s.replace(/Förundersökningen/g,'Utredningen').replace(/förundersökningen/g,'utredningen').replace(/förundersökning/g,'utredning');
 if(!ld){
  rows.push(R('ska',cap(word)+' leds av åklagare eller förordnad polis',cap(word)+' leds av åklagare eller av en polisanställd som myndigheten har förordnat'+(vux?' för ungdomsärenden.':'. Polisen leder de flesta utredningar om enklare brott.'),[L(vux?2:32)],
   ['För det här brottet kan verktyget inte avgöra vem som leder. Kontrollera mot bilagan till '+AFS+'.']));
  return rows;
 }
 rows.push(R('ska',f.ak?'Åklagaren leder '+word:(ld.lead==='polis-tills'?'Polisen leder '+word+' tills vidare':'Polisen leder '+word),fix(ld.reasons.join(' ')),[T(AFS),RB(23,3)],(ld.notes||[]).map(fix)));
 rows.push(R('ska','Ledaren ska vara förordnad för ärenden om unga',cap(word)+' leds av åklagare eller av en polisanställd som myndigheten har förordnat'+(vux?' för ungdomsärenden.':'.'),[L(vux?2:32)],
  ['Har den unge utretts tidigare ska om möjligt samma åklagare och samma poliser anlitas.']));
 return rows;
}

function buildYouth(c,f){
 const k=f.k,is14=f.is14,held=f.held,talk=f.talk,topics=[];
 const waitDef=talk&&f.needDef&&!f.defHere;
 /* Åklagaren */
 const ak=[...leadRows(f,true)];
 let akTile,akStatus;
 if(f.gripen){
  if(!f.reported){ak.push(R('ska','Anmäl gripandet till åklagaren','Anmäl gripandet till åklagaren så snart som möjligt, och innan förhöret hålls.',[T(RAR+' 3.4'),RB(24,8)],
    ['Åklagaren häver gripandet direkt om fortsatt frihetsberövande är uteslutet, till exempel vid en enstaka butiksstöld när den unge är identifierad.'],{now:10}));akTile='Anmäl gripandet';akStatus='Gripandet är inte anmält';}
  else if(f.decision==='inget'){ak.push(R('klar','Gripandet är anmält','Åklagaren beslutar om den unge ska anhållas. Anhålls den unge inte ska åklagaren omedelbart häva gripandet.',[RB(24,8)]));akTile='Väntar på beslut';akStatus='Anmält, inget beslut än';}
  else if(f.anhallen){akTile='Har anhållit';akStatus='Den unge är anhållen';}
  else{ak.push(R('klar','Åklagaren har hävt gripandet','Åklagaren har beslutat att inte anhålla den unge.',[RB(24,8)]));akTile='Har hävt gripandet';akStatus='Inte anhållen';}
 }else if(f.ak){
  if(f.akHas){ak.push(R('klar','Åklagaren har ärendet','Kontakta åklagaren innan förhör hålls med den unge.',[T('RåR 2017:3')]));akTile='Har ärendet';akStatus='Åklagaren har ärendet';}
  else{ak.push(R('ska','Lämna över ärendet till åklagaren','Överlämna till åklagaren snarast och alltid före förhör med den unge.',[T(AFS),T('RåR 2017:3')],[],{now:12}));akTile='Lämna över snarast';akStatus='Ska lämnas över';}
 }else{
  ak.push(R('ska','Håll åklagaren underrättad','Åklagaren ska hållas underrättad om förundersökningens gång, om det inte är obehövligt.',[FUK(2)]));
  akTile='Håll underrättad';akStatus='Polisen leder';
 }
 if(is14)ak.push(R('ska','Kontrollera rubriceringen','Kontrollera rubriceringen. Bara brott med minimistraff på fängelse i fyra år eller mer omfattas, och försök, förberedelse och stämpling till sådana brott.',[T('BrB 1:6 andra stycket'),T(RAV14+' 3.1.1')],
  ['Sänks rubriceringen under gränsen läggs förundersökningen ned, och en utredning enligt 31 § LuL får inledas i stället.','Andra brott i samma händelse, till exempel grovt olaga hot, utreds enligt 31 § LuL vid sidan av förundersökningen.']));
 topics.push({id:'aklagaren',title:'Åklagaren',status:akStatus,groups:[{h:'Ledning och kontakt',rows:ak}],list:f.lead&&f.lead.later&&f.lead.later.length?{h:'Åklagaren tar över ledningen om',items:f.lead.later}:null,sources:f.lead?f.lead.sources:null});

 /* Underrättelser */
 const un=[],frih=f.gripenNow?' Underrätta också om frihetsberövandet och skälen för det.':'';
 if(f.guardian)un.push(R('klar','Vårdnadshavaren är underrättad','Vårdnadshavaren ska underrättas omedelbart om misstanken.'+(f.gripenNow?' Underrättelsen ska också gälla frihetsberövandet och skälen för det.':''),[L(5)]));
 else if(f.guardianWhy==='nej')un.push(R('ska','Underrätta vårdnadshavaren','Underrätta vårdnadshavaren omedelbart om misstanken.'+frih,[L(5)],
  ['Gäller också annan som svarar för den unges vård och fostran eller har en fostrande roll, till exempel en fosterförälder.'],{now:20}));
 else{
  un.push(f.guardianWhy==='utredning'
   ?R('far','Underrättelsen får skjutas upp','Undersökningsledaren får skjuta upp underrättelsen till vårdnadshavaren om det är nödvändigt för utredningen.',[L(5)],['Underrättelsen ska lämnas så snart skälen har fallit bort.'])
   :R('inte','Underrätta inte vårdnadshavaren','Underrättelsen ska inte lämnas om det strider mot den unges bästa.',[L(5)],['Det kan gälla om det finns risk för att den unge bestraffas hemma eller om vårdnadshavaren själv är inblandad.']));
  if(f.gripenNow)un.push(R('ska','Underrätta en annan vuxen om frihetsberövandet','Någon vuxen ska alltid underrättas om ett frihetsberövande. Kan vårdnadshavaren inte underrättas ska en annan lämplig vuxen underrättas.',[L(5)],[],{now:20}));
 }
 if(f.soc===true)un.push(R('klar','Socialnämnden är underrättad','Socialnämnden ska underrättas genast om misstanken.'+(f.gripenNow?' Underrättelsen ska också gälla frihetsberövandet och skälen för det.':''),[L(6)]));
 else if(f.soc===false)un.push(R('ska','Underrätta socialnämnden','Underrätta socialnämnden genast om misstanken.'+frih,[L(6)],
  [f.confessed?'Ange om den unge har tillfrågats om medling och vad han eller hon svarade.':'Av underrättelsen ska framgå om den unge har tillfrågats om medling.'],{now:30}));
 if(f.interview!=='inget')un.push(R('ska','Anteckna vilka som har underrättats','Anteckna i protokollet vilka som har underrättats och kallats.',[FUK('21 b')]));
 if(f.worry){
  un.push(R('ska','Gör en orosanmälan','Gör genast en orosanmälan till socialnämnden.',[T('SoL 19 kap. 1 §')],[],{now:80}));
  un.push(R('far','Ta hand om den unge vid allvarlig risk','Anträffas den unge i en miljö som innebär överhängande och allvarlig risk för hälsa eller utveckling får du ta hand om honom eller henne och lämna över till föräldrar eller socialnämnden.',[T('Polislagen 12 §')]));
 }
 const left=un.filter(r=>r.now).length,done=un.filter(r=>r.kind==='klar').length;
 topics.push({id:'underrattelser',title:'Underrättelser',status:left+' kvar, '+done+(done===1?' klar':' klara'),groups:[{h:'Underrättelser',rows:un}]});

 /* Försvarare */
 const fv=[];
 if(!f.needDef)fv.push(R('far','Förhör får hållas utan försvarare','För det här brottet behövs normalt ingen offentlig försvarare, och varken den unge eller vårdnadshavaren har begärt det.',[T(RAR+' 4.5')],
  ['Försvarare ska ändå begäras om utredningen är ovanligt komplicerad, om skadeståndet väntas överstiga ett halvt prisbasbelopp eller om den unge har psykisk ohälsa eller en funktionsnedsättning.','Att den unge avstår från försvarare ska dokumenteras i utredningen.']));
 else{
  const why=held?' En frihetsberövad ung person behöver alltid försvarare.':k.noDefender?' Den unge eller vårdnadshavaren vill ha försvarare. Då ska en försvarare begäras.':k.over6m?' Brottet har mer än sex månaders fängelse i straffskalan. Då behövs alltid försvarare.':'';
  fv.push(f.defReq?R('klar','Behovet av försvarare är anmält','För en misstänkt under 18 år ska en offentlig försvarare förordnas.'+why,[L(24),T(RAR+' 4.4')])
   :R('ska','Anmäl behovet av offentlig försvarare','Anmäl behovet av offentlig försvarare.'+why,[L(24),T(RAR+' 4.4')],['Det räcker att den unge eller vårdnadshavaren begär försvarare. Fråga vårdnadshavaren först om önskemål, sedan den unge.'],{now:40}));
  fv.push(R('ska','Alla förhör i sak hålls med försvarare','Håll det första förhöret, och alla förhör i sak, med försvararen närvarande.',[L(24),T(RAR+' 4.6')],
   ['Försvararen får delta per telefon eller video om den unge och försvararen tycker att det är lämpligt.','Uppstår behovet av försvarare under ett förhör, till exempel för att rubriceringen skärps, ska förhöret avbrytas.']));
 }
 topics.push({id:'forsvarare',title:'Försvarare',status:!f.needDef?'Behövs normalt inte':f.defHere?'Med vid förhöret':f.defReq?'Anmält':'Inte anmält',groups:[{h:'Försvarare',rows:fv}]});

 /* Förhöret */
 if(talk){
  const g=[];
  if(waitDef){
   const before=[];
   if(held){
    before.push(R('inte','Ställ inga frågor i sak','Ställ inga frågor i sak innan försvararen är med.',[T(RAR+' 4.7')],
     ['Det gäller även om den unge själv vill berätta, till exempel om ett alibi.','Berättar den unge ändå något ska det skrivas i en promemoria, inte i förhöret. Förklara varför du inte ställer fler frågor.'],{stop:'Inga frågor i sak. Försvararen är inte med. Det gäller även om den unge själv vill berätta.'}));
    before.push(R('ska','Håll bara ett delgivningsförhör','Delge misstanken med rubricering, tid och plats och anteckna inställningen.',[T(RAR+' 4.7')],[],{now:50}));
    before.push(R('far','Förhör i sak för att avvärja fara','Förhör i sak får hållas för att avvärja fara för någons liv, hälsa eller frihet.',[T(RAR+' 4.7')],['Spela då in förhöret och dokumentera skälen.']));
   }else before.push(R('ska','Vänta med förhör i sak','Håll det första förhöret, och alla förhör i sak, med försvararen närvarande. Försvararen är inte med än.',[L(24),T(RAR+' 4.6')],
    ['Saknas försvarare där det krävs ska förhöret göras om.'],{now:50,stop:'Inget förhör i sak än. Försvararen är inte med.'}));
   g.push({h:'Nu, innan försvararen är med',rows:before});
  }
  const at=[];
  if(f.needDef&&f.defHere)at.push(R('ska','Håll förhöret med försvararen närvarande','Det första förhöret, och alla förhör i sak, hålls med försvararen närvarande.',[L(24),T(RAR+' 4.6')],['Uppstår behovet av en annan försvarare under förhöret, till exempel för att rubriceringen skärps, ska förhöret avbrytas.']));
  if(k.prison)at.push(f.socPresent?R('ska','Ha socialtjänsten med vid förhöret','En företrädare för socialtjänsten ska vara med vid förhöret.',[L(7)])
   :R('tid','Förhör utan socialtjänsten kräver särskilda skäl','Socialtjänsten ska vara med vid förhöret. Förhöret får hållas utan socialtjänsten bara om det finns särskilda skäl mot att den är med, eller om det annars vore till men för utredningen.',[L(7)]));
  if(f.guardian||f.guardianWhy==='nej')at.push(R('ska','Kalla vårdnadshavaren till förhöret','Vårdnadshavaren ska kallas till förhöret.',[L(5)],['En kallelse ger inte rätt att närvara vid förhöret. Det avgör undersökningsledaren.']));
  if(is14)at.push(R('inte','Vårdnadshavaren har ingen särskild rätt att närvara','Vårdnadshavarens särskilda rätt att närvara vid förhör med barn under 15 år gäller inte. Undersökningsledaren beslutar vem som får närvara.',[T(RAV14+' 3.2.1')]));
  at.push(R('ska','Informera den unge om handläggningen','Informera den unge om den fortsatta handläggningen, vilka myndigheter som deltar och rätten att få en vårdnadshavare underrättad och kallad.',[FUK(12)]));
  at.push(R('ska','Håll förhöret så att den unge inte tar skada','Planera och håll förhöret så att den unge inte tar skada. Det ska inte väcka uppseende och inte hållas fler gånger än nödvändigt.',[FUK(17),FUK(18)],['Förhöret bör hållas av någon med särskild kompetens för förhör med unga.']));
  g.push({h:waitDef?'När försvararen är med':'Vid förhöret',rows:at});
  topics.push({id:'forhoret',title:'Förhöret',status:waitDef?'Försvararen är inte med':'Kan hållas',groups:g});
 }

 /* Gripandet eller kvarhållandet */
 const arrest=R('inte','Ingen arrest om det inte är absolut nödvändigt','Sätt inte den unge i arrest om det inte är absolut nödvändigt.',[L('6 a'),T(RAR+' 3.4')],['Det är polisen som bedömer om det är absolut nödvändigt. Åklagaren ger inga anvisningar om det.'],{stop:'Ingen arrest om det inte är absolut nödvändigt.'});
 const handover=now=>R('far','Håll kvar i högst sex timmar för överlämnande','Du får hålla kvar den unge i högst sex timmar för att lämna över honom eller henne till föräldrar, socialtjänsten eller en annan lämplig vuxen.',[L(14)],
  ['Den unge ska fortfarande vara skäligen misstänkt.','Förvar under tiden är tillåtet bara om det är nödvändigt för ordning eller säkerhet.'],now?{now:60,nowTitle:'Lämna över den unge till en vuxen'}:null);
 const anh=R('tid','Anhållande kräver synnerliga skäl','Anhållande och häktning kräver synnerliga skäl.'+(is14?' En 14-åring anhålls bara i absoluta undantagsfall.':''),[L(23),T(RAR+' kap. 3')],
  ['Åklagaren anhåller inte om straffet väntas stanna vid böter. Det gäller ofta vid enstaka stöld.',
   is14?'För en 14-åring krävs att straffet efter ungdomsreduktion väntas överstiga två och en halv månads fängelse.':'Det krävs att straffet efter ungdomsreduktion väntas överstiga en månads fängelse.',
   'Vid vålds- och sexualbrott kan synnerliga skäl finnas, men normalt inte vid tillgreppsbrott.','Att frihetsberövandet väntas bli kort räknas inte som skäl.']);
 const socHelp=R('ska','Hjälp åklagaren att nå socialtjänsten','Hjälp åklagaren att kontakta socialtjänsten. Kontakterna ska dokumenteras.',[T(RAR+' 3.2')],['Kan socialtjänsten ordna betryggande övervakning ska anhållandet hävas.']);
 if(f.gripen){
  let g,status,clock=null;
  if(f.released){
   status='Gripandet är hävt';clock={big:'6 timmar',text:'att lämna över den unge till en vuxen, räknat från åklagarens beslut att inte anhålla.',src:'LuL 14 §'};
   g=[{h:'Efter åklagarens beslut',rows:[handover(true),arrest]}];
  }else if(f.anhallen){
   status='Anhållen';
   g=[{h:'Den unge är anhållen',rows:[anh,socHelp,R('ska','Informera den unge om frihetsberövandet','Informera den unge om förutsättningarna för frihetsberövandet och om kravet på synnerliga skäl.',[FUK('12 a')]),arrest]}];
  }else{
   status=f.reported?'Väntar på åklagarens beslut':'Inte anmält';
   g=[{h:f.reported?'Medan du väntar på åklagarens beslut':'Nu',rows:[arrest]},
    {h:'Om åklagaren inte anhåller',rows:[handover(false)]},
    {h:'Om åklagaren anhåller',rows:[anh,socHelp]}];
  }
  topics.push({id:'gripandet',title:'Gripandet',status,clock,groups:g});
 }else if(f.taken){
  const done=f.interview==='hallits';
  const stay=R('tid','Skyldig att stanna i högst sex timmar','Den unge är skyldig att stanna för förhör i högst sex timmar, och ytterligare sex timmar om det är av synnerlig vikt.',[RB(23,9)]);
  topics.push({id:'kvarhallandet',title:'Kvarhållandet',status:done?'Förhöret är hållet':'Hos polisen för förhör',
   clock:done?{big:'6 timmar',text:'att lämna över den unge till en vuxen, räknat från att förhöret avslutades.',src:'LuL 14 §'}:{big:'6 timmar',text:'är den unge skyldig att stanna för förhör. Ytterligare sex timmar om det är av synnerlig vikt.',src:'RB 23:9'},
   groups:done?[{h:'Efter förhöret',rows:[handover(true),arrest]}]:[{h:'Under tiden hos polisen',rows:[stay,arrest]},{h:'Efter förhöret',rows:[handover(false)]}]});
 }

 /* Avslut */
 const av=[];
 if(k.prison){
  av.push(R('tid','Beslut om åtal inom sex veckor','Delge misstanken så snart som möjligt. Beslut i åtalsfrågan ska fattas senast sex veckor efter delgivningen.',[L(4)],
   ['Fristen får överskridas bara om det är nödvändigt på grund av medling eller utredningens beskaffenhet.','Rättssäkerheten går före skyndsamheten: saknas försvarare där det krävs ska förhöret göras om.']));
  av.push(R('ska','Begär yttrande från socialnämnden','Begär yttrande från socialnämnden senast när misstanken delges.',[L(11),L(12)],['Ange inom vilken tid yttrandet ska lämnas.']));
 }
 if(f.confessed){
  if(!is14)av.push(R('far','Uppmana den unge att rätta till skadan','Du får uppmana den unge att rätta till eller begränsa skadan.',[L(13)],['Det ska vara lämpligt. Målsägandens samtycke ska inhämtas om det inte är uppenbart obehövligt.','Åklagaren väger in den unges vilja att gottgöra när frågan om straffvarning avgörs.']));
  av.push(R('far','Fråga om medling','Fråga den unge om han eller hon vill delta i medling. Svaret ska framgå av underrättelsen till socialnämnden.',[L(6),T('Medlingslagen 5 §')]));
 }
 if(av.length)topics.push({id:'avslut',title:'Avslut',status:f.confessed?'Den unge har erkänt':'Frister och yttrande',clock:k.prison?{big:'6 veckor',text:'till beslut i åtalsfrågan, räknat från delgivningen av misstanken.',src:'LuL 4 §'}:null,groups:[{h:'Inför avslutet',rows:av}]});

 const intro=is14?'14-åringen kan dömas för det här brottet. Reglerna för den som har fyllt 15 år gäller.':'Den unge kan dömas för brottet. Det utreds i en förundersökning med de särskilda reglerna i LuL.';
 return {regime:'vuxen',intro,topics,tiles:[['Utreds som','Förunder\u00adsökning',''],['Leds av',f.lead?(f.ak?'Åklagare':'Polisen'):'Åklagare eller polis',f.ak?'ak':''],['Åklagaren',akTile,'when']]};
}

function buildChild(c,f){
 const k=f.k,is14=f.is14,u12=f.u12,talk=f.talk,held=f.gripen||f.taken,on=f.utr!=='ej',topics=[];
 /* Utredningen */
 const ut=[];
 if(f.utr==='ska')ut.push(R('ska','En utredning ska inledas','En utredning ska inledas. Brottet har minimistraff på fängelse i ett år eller mer.',[L(31),T(RAV+' 3.2')],
  ['Bara särskilda skäl kan tala emot, till exempel att omständigheterna redan är klarlagda eller att barnet är mycket ungt. Ju yngre barnet är, desto större är utrymmet att avstå.']));
 else if(f.socReq==='ja')ut.push(R('far','En utredning får inledas','Socialnämnden har begärt utredning. Då får en utredning inledas.',[L(31),T(RAV+' 3.3')],['Socialnämnden ska själv ha kontaktat polisen och uttryckligen begärt utredning.']));
 else{
  ut.push(f.socReq==='nej'?R('klar','Socialnämnden har inte begärt utredning','Socialnämnden känner till brottet men har inte begärt utredning.',[L(31)])
   :R('tid','Socialnämnden kan begära utredning','Socialnämnden vet inte om brottet än. När nämnden har underrättats kan den begära att brottet utreds.',[L(31),T(RAV+' 3.3')],['Socialnämnden ska själv kontakta polisen och uttryckligen begära utredning.']));
  if(f.ground==='medg')ut.push(R('far','En utredning får inledas','En utredning får inledas för att klarlägga om någon som har fyllt 15 år har deltagit i brottet.',[L(31),T(RAV+' 3.6')]),
   R('ska','Samma person leder båda utredningarna','Finns det också en förundersökning mot någon som kan dömas ska båda utredningarna ledas av samma person.',[T(RAV+' 5.1.2')]));
  else if(f.ground==='gods')ut.push(R('far','En utredning får inledas','En utredning får inledas för att efterforska gods som har åtkommits genom brottet.',[L(31),T(RAV+' 3.6')]));
  else if(f.ground==='intresse')ut.push(R('far','En utredning får inledas','En utredning får inledas eftersom det är påkallat av allmänna eller enskilda intressen.',[L(31),T(RAV+' 3.6')],
   ['Exempel: angrepp på polis eller räddningstjänst, bombhot mot en skola, seriebrott, omfattande stölder eller skadegörelse i ett område, sexualbrott och grovt olaga hot.','Brott som bara kan ge böter faller i princip utanför.']));
  else ut.push(R('inte','Ingen utredning inleds nu','Utan socialnämndens begäran eller något annat skäl inleds ingen utredning. Du får bara hålla förhör med barnet. Andra åtgärder kräver särskilda skäl.',[L(34),T(RAV+' 3.3.3')],
   ['När socialnämnden inte går att nå, till exempel på natten, får förhör med barnet hållas ändå.'],{stop:'Bara förhör med barnet. Andra åtgärder kräver särskilda skäl.'}));
 }
 if(u12&&f.utr==='far')ut.push(R('tid','Under 12 år: synnerliga skäl krävs','Barnet är under 12 år. Då får en utredning inledas bara om det finns synnerliga skäl.',[L(31),T(RAV+' 3.7')],['Synnerliga skäl kan finnas vid omfattande upprepad brottslighet.']));
 if(on)ut.push(R('tid','Högst tre månader','Utredningen ska bedrivas med särskild skyndsamhet och får pågå i högst tre månader.',[L(32),T(RAV+' 5.3')],['Hög arbetsbelastning är inget godtagbart skäl att överskrida fristen. Väntan på forensiska analyser kan vara det.']));
 topics.push({id:'utredningen',title:'Utredningen',status:f.utr==='ska'?'Ska inledas':on?'Får inledas':'Inleds inte nu',clock:on?{big:'3 månader',text:'får utredningen pågå som längst.',src:'LuL 32 §'}:null,groups:[{h:'Ska brottet utredas?',rows:ut}]});

 /* Åklagaren */
 let akTile='Ingen kontakt nu',akStatus='Ingen utredning';
 if(on){
  const ak=[...leadRows(f,false)];
  if(f.ak){
   if(f.akHas){ak.push(R('klar','Åklagaren har ärendet','Kontakta åklagaren innan förhör hålls med barnet.',[T('RåR 2017:3')]));akTile='Har ärendet';akStatus='Åklagaren har ärendet';}
   else{ak.push(R('ska','Lämna över ärendet till åklagaren','Överlämna till åklagaren snarast och alltid före förhör med barnet.',[T(AFS),T('RåR 2017:3')],[],{now:12}));akTile='Lämna över snarast';akStatus='Ska lämnas över';}
  }else akStatus='Polisen leder';
  if(k.min4)ak.push(R('ska','Bevistalan är huvudregeln','För det här brottet ska åklagaren som huvudregel be domstolen pröva om barnet har begått brottet (bevistalan).',[L(38)],['Utredningen ska då vara lika fullständig som en förundersökning, och förhören skrivas ut i dialogform.']));
  else ak.push(R('far','Bevistalan på begäran','Begär socialnämnden eller Inspektionen för vård och omsorg bevistalan i en polisledd utredning ska ledningen lämnas över till åklagare.',[L('38 a'),T(RAV+' 14.1.1')]));
  topics.push({id:'aklagaren',title:'Åklagaren',status:akStatus,groups:[{h:'Ledning och kontakt',rows:ak}],list:f.lead&&f.lead.later&&f.lead.later.length?{h:'Åklagaren tar över ledningen om',items:f.lead.later.map(s=>s.replace(/förundersökning/g,'utredning'))}:null,
   // Källor som bara handlar om gripna visas inte för barn under 15 år.
   sources:f.lead?f.lead.sources.filter(s=>!/\bgrip/i.test(s.quote)):null});
 }

 /* Underrättelser */
 const un=[];
 if(f.guardian)un.push(R('klar','Vårdnadshavaren är underrättad','Vårdnadshavaren ska underrättas omedelbart om misstanken'+(on?' och om att en utredning har inletts.':'.'),[L(33)]));
 else if(f.guardianWhy==='nej')un.push(R('ska','Underrätta vårdnadshavaren','Underrätta vårdnadshavaren omedelbart om misstanken'+(on?' och om att en utredning har inletts.':'.'),[L(33),T(RAV+' 7')],['Gäller också fosterföräldrar och andra med en fostrande roll.'],{now:20}));
 else un.push(f.guardianWhy==='utredning'
  ?R('inte','Underrätta inte vårdnadshavaren nu','Underrättelsen ska inte lämnas om det är till men för utredningen.',[L(33),T(RAV+' 7')])
  :R('inte','Underrätta inte vårdnadshavaren','Underrättelsen ska inte lämnas om det finns särskilda skäl mot det.',[L(33),T(RAV+' 7')],['Det kan gälla om det finns risk för att barnet bestraffas hemma eller om vårdnadshavaren själv är inblandad.']));
 const socText=k.prison?'Socialnämnden ska underrättas omedelbart om misstanken'+(on?', och om att en utredning har inletts.':'.'):'Socialnämnden ska underrättas omedelbart när en utredning har inletts.';
 if(f.soc===true)un.push(R('klar','Socialnämnden är underrättad',socText,[L(34)]));
 else if(f.soc===false)un.push(R('ska','Underrätta socialnämnden',socText,[L(34)],[],{now:30}));
 if(talk)un.push(R('ska','Meddela socialnämnden tid och plats för förhöret','Underrätta socialnämnden i god tid om tid och plats för förhöret.',[FUK(16)]));
 if(f.interview!=='inget')un.push(R('ska','Anteckna vilka som har underrättats','Anteckna i protokollet vilka som har underrättats och kallats.',[FUK('21 b')]));
 if(f.worry)un.push(R('ska','Gör en orosanmälan','Gör genast en orosanmälan till socialnämnden.',[T('SoL 19 kap. 1 §')],[],{now:80}),
  R('far','Ta hand om barnet vid allvarlig risk','Anträffas barnet i en miljö som innebär överhängande och allvarlig risk för hälsa eller utveckling får du ta hand om barnet och lämna över det till föräldrar eller socialnämnden.',[T('Polislagen 12 §')]));
 const left=un.filter(r=>r.now).length,done=un.filter(r=>r.kind==='klar').length;
 topics.push({id:'underrattelser',title:'Underrättelser',status:left+' kvar, '+done+(done===1?' klar':' klara'),groups:[{h:'Underrättelser',rows:un}]});

 /* Förhöret */
 if(talk){
  const pre=[],at=[];
  if(f.consent)pre.push(R('klar','Undersökningsledaren har medgett förhöret','Förhör med ett barn under 15 år får hållas bara efter medgivande av undersökningsledaren.',[FUK(15)]));
  else{
   pre.push(R('inte','Inget förhör utan medgivande','Håll förhör bara efter medgivande av undersökningsledaren.',[FUK(15)],[],{now:45,nowTitle:'Inhämta undersökningsledarens medgivande',stop:'Inget förhör utan undersökningsledarens medgivande.'}));
   pre.push(R('far','Ställ bara oundgängliga frågor','Utan medgivande får du bara ställa de frågor som är oundgängliga för att klarlägga om barnet har begått brottet.',[FUK(15)]));
  }
  at.push(R('ska','Informera om rätten att inte yttra sig','Informera barnet om rätten att inte yttra sig och att inte medverka i utredningen av sin egen skuld. Försäkra dig om att barnet har förstått.',[L(32),T(RAV+' 5.1.6')],['Anpassa informationen efter barnets ålder och mognad.']));
  const strict=f.utr==='ska'||f.socReq==='ja';
  at.push(f.socPresent?R('ska','Ha socialtjänsten med vid förhöret','En företrädare för socialtjänsten ska vara med vid förhöret.',[L(34),T(RAV+' 8.2')])
   :R('tid','Förhör utan socialtjänsten kräver '+(strict?'synnerliga':'särskilda')+' skäl','Socialtjänsten ska vara med vid förhöret. Det krävs '+(strict?'synnerliga':'särskilda')+' skäl för att avstå.',[L(34),T(RAV+' 8.2')],['Förhöret får ändå hållas om socialtjänsten inte kan komma, men försök ska göras.']));
  if(f.guardian||f.guardianWhy==='nej')at.push(R('ska','Kalla vårdnadshavaren till förhöret','Vårdnadshavaren ska kallas till förhöret.',[L(33)],['En kallelse ger inte rätt att närvara vid förhöret. Det avgör undersökningsledaren.']));
  if(k.min1)at.push(R('far','Spela in förhöret med ljud och bild','Förhöret får spelas in med ljud och bild.',[T(RAV+' 5.1.6')],['Det bör regelmässigt övervägas vid allvarliga brott och när förhöret kan bli bevisning mot någon som kan dömas.']));
  at.push(R('ska','Håll förhöret så att barnet inte tar skada','Planera och håll förhöret så att barnet inte tar skada. Det ska inte väcka uppseende.',[FUK(17),FUK(18)],['Hämtning till förhör bör inte ske i skolan, och uniformerad personal bör undvikas.']));
  topics.push({id:'forhoret',title:'Förhöret',status:f.consent?'Medgivet':'Inget medgivande än',groups:[{h:'Före förhöret',rows:pre},{h:'Vid förhöret',rows:at}]});
 }

 /* Juridiskt biträde */
 if(on){
  const bi=[];
  if(f.counsel)bi.push(R('ska','Skicka begäran vidare till tingsrätten','Skicka vidare begäran om juridiskt biträde till tingsrätten. Polisen kan inte själv ansöka.',[L('32 a'),T(RAV+' 6')],['Åklagaren eller vårdnadshavaren ansöker. Under jourtid görs ansökan hos beredskapsdomstolen.'],{now:40}));
  bi.push(k.min1?R('ska','Biträdet ska vara med vid alla förhör i sak','För det här brottet ska barnet i praktiken alltid ha ett juridiskt biträde. Biträdet ska vara med vid alla förhör i sak.',[L('32 a'),T(RAV+' 6')],f.counsel?[]:['Åklagaren eller vårdnadshavaren ansöker hos tingsrätten. Polisen kan inte själv ansöka.'])
   :R('tid','Biträde förordnas vid särskilda skäl','Juridiskt biträde förordnas om det finns särskilda skäl, till exempel många förhör, stora skadeståndskrav, sexualbrott eller funktionsnedsättning.',[L('32 a'),T(RAV+' 6')],f.counsel?[]:['Åklagaren eller vårdnadshavaren ansöker hos tingsrätten. Polisen kan inte själv ansöka.']));
  topics.push({id:'bitrade',title:'Juridiskt biträde',status:f.counsel?'Begärt':'Inte begärt',groups:[{h:'Juridiskt biträde',rows:bi}]});
 }

 /* Frihetsberövande */
 const fr=[];
 if(is14&&f.gripen&&k.prison)fr.push(R('ska','Besluta genast om barnet ska friges','Polisen eller åklagaren ska omedelbart besluta om det gripna barnet ska friges eller hållas kvar för förhör.',[L(35),T(RAV+' 10.3')],['Beslutet att hålla kvar barnet för förhör är inte ett åklagarbeslut.'],{now:15}));
 if(held&&f.interview!=='hallits')fr.push(R('tid','Skyldigt att stanna i högst tre timmar','Barnet är skyldigt att stanna för förhör i högst tre timmar. Är det av synnerlig vikt får tiden förlängas med sex timmar om barnet kan misstänkas för brottet.',[RB(23,9)]));
 fr.push(R('inte','Aldrig arrest eller förvar','Barnet får aldrig sättas i arrest eller tas i förvar. Det gäller också den som är medtagen eller hämtad till förhör.',[L(35),T(RAV+' 5.1.6')],[],held?{stop:'Aldrig arrest eller förvar.'}:null));
 fr.push(R('inte','Inget anhållande, ingen häktning','Anhållande, häktning och reseförbud får inte användas.',[L('35 a')]));
 if(held)fr.push(R('far','Håll kvar i högst sex timmar för överlämnande','Du får hålla kvar barnet i högst sex timmar för att lämna över det till föräldrar, socialtjänsten eller en annan lämplig vuxen.',[L(35),L(14)],
  ['Tiden räknas från beslutet om frigivning eller från att förhöret avslutades. Polismyndigheten beslutar.'],f.interview==='hallits'?{now:60,nowTitle:'Lämna över barnet till en vuxen'}:null));
 topics.push({id:'kvarhallandet',title:held?'Kvarhållandet':'Frihetsberövande',status:held?(f.gripen?'Gripet':'Hos polisen för förhör'):'Inte hos polisen',
  clock:!held?null:f.interview==='hallits'?{big:'6 timmar',text:'att lämna över barnet till en vuxen, räknat från att förhöret avslutades.',src:'LuL 35 och 14 §§'}:{big:'3 timmar',text:'är barnet skyldigt att stanna för förhör. Sex timmar till om det är av synnerlig vikt.',src:'RB 23:9'},
  groups:[{h:held?'Medan barnet är hos polisen':'Det här gäller alltid',rows:fr}]});

 /* Tvångsmedel */
 if(f.force){
  const tv=[],x=f.forceKind;
  if(!on)tv.push(R('tid','Särskilda skäl krävs','Ingen utredning är inledd. Då kräver andra åtgärder än förhör med barnet särskilda skäl.',[L(34),T(RAV+' 3.3.3')]));
  if(x==='vanliga')tv.push(R('far','Beslag, husrannsakan och kroppsvisitation','Beslag, husrannsakan och kroppsvisitation får användas enligt rättegångsbalkens regler.',[L(36),T(RAV+' 10.4')],['Vid kroppsvisitation får barnet hållas kvar i högst tre timmar.','Väg in barnets ålder och mognad. Ju yngre barnet är, desto större återhållsamhet.']));
  if(x==='sarskilda')tv.push(R('tid','Särskilda skäl krävs','Det krävs särskilda skäl för att tillfälligt ta hand om barnets mobiltelefon inför förhör, och för kvarstad, penningbeslag och genomsökning på distans.',[L(36),T(RAV+' 10.6')]));
  if(x==='besiktning')tv.push(R('tid','Kroppsbesiktning kräver synnerlig vikt','Kroppsbesiktning får göras om barnet är skäligen misstänkt och det är av synnerlig vikt för utredningen. Barnet får hållas kvar i tre timmar, och ytterligare sex timmar vid synnerliga skäl.',[L('36 a'),L('36 c')],['Pröva mindre ingripande metoder först. Transporttiden räknas in.']));
  if(x==='drog')tv.push(R('far','Drogtest efter beslut av åklagare','Drogtest får tas om barnet är skäligen misstänkt för att ha brukat narkotika. Åklagaren beslutar.',[L('36 b'),T(RAV+' 10.8.2')],
   ['Prov bör i princip tas regelmässigt. Barnet får hållas kvar i tre timmar, och ytterligare tre timmar vid synnerliga skäl.','Det är polisens uppgift att omedelbart underrätta socialnämnden och vårdnadshavaren om resultatet.']));
  if(x==='dna')tv.push(R('far','Dna-prov, fingeravtryck och fotografi efter beslut av åklagare','Dna-prov, fingeravtryck och fotografi får tas för registrering om barnet är skäligen misstänkt. Åklagaren beslutar.',[L('36 k'),L('36 m')],['Barnet får hållas kvar i tre timmar, och ytterligare tre timmar vid synnerliga skäl.']));
  if(x==='besiktning'||x==='drog'||x==='dna')tv.push(R('ska','Vem som får göra en kroppsbesiktning','En kroppsbesiktning får bara göras eller bevittnas av läkare, sjuksköterska eller en person av samma kön som barnet.',[L('36 d')],['Undantag: blodprov, alkoholutandningsprov, salivprov för dna och hårprov.']));
  tv.push(R('inte','Inga andra tvångsmedel','Andra tvångsmedel än de som räknas upp i LuL och i 23 kap. 7–9 a §§ rättegångsbalken får inte användas mot barnet.',[L('35 a')]));
  topics.push({id:'tvangsmedel',title:'Tvångsmedel',status:FORCE_OPTS[x],clock:x==='besiktning'||x==='drog'||x==='dna'||x==='vanliga'?{big:'3 timmar',text:x==='vanliga'?'får barnet hållas kvar vid en kroppsvisitation.':'får barnet hållas kvar för åtgärden. Längre tid kräver synnerliga skäl.',src:x==='vanliga'?'LuL 36 §':'LuL 36 c och 36 k §§'}:null,groups:[{h:FORCE_OPTS[x],rows:tv}]});
 }

 /* Avslut */
 const av=[];
 if(f.interview==='hallits')av.push(R('ska','Skicka förhörsprotokollet till socialnämnden','Skicka protokollet över förhöret och åtgärderna till socialnämnden omgående, om misstanken kvarstår.',[L(34)],[],{now:70}));
 else if(talk)av.push(R('ska','Skicka förhörsprotokollet till socialnämnden','Skicka protokollet över förhöret och åtgärderna till socialnämnden omgående efter förhöret, om misstanken kvarstår.',[L(34)]));
 if(on){
  av.push(R('ska','Skicka utredningsprotokollet till socialnämnden','Skicka utredningsprotokollet till socialnämnden så snart som möjligt när utredningen är avslutad.',[L(37),T('RåRS 2026:1')],['Avslutas utredningen utan bevistalan ska protokollet bara innehålla det som socialnämnden behöver för att bedöma vilka insatser som kan bli aktuella.']));
  av.push(R('inte','Skriv aldrig att barnet har begått gärningen','Skriv aldrig i ett beslut att det är utrett att barnet har begått gärningen.',[T(RAV+' 13.3')]));
 }
 if(av.length)topics.push({id:'avslut',title:'Avslut',status:on?'Protokoll till socialnämnden':'Efter förhöret',groups:[{h:'När arbetet avslutas',rows:av}]});

 const intro=(is14?(k.min4?'Brottet begicks före den 10 september 2026. Då gäller reglerna för barn under 15 år. ':'En 14-åring kan bara dömas för brott med minimistraff på fängelse i fyra år eller mer. Det här brottet når inte dit. '):'')
  +'Barnet kan inte dömas för brottet. Det blir ingen förundersökning, men brottet kan utredas enligt 31 § LuL.';
 return {regime:'barn',intro,topics,tiles:[['Utreds som',on?'Utredning enligt 31 § LuL':'Ingen utredning nu',''],['Leds av',!on?'Ingen ännu':f.lead?(f.ak?'Åklagare':'Polisen'):'Åklagare eller polis',f.ak?'ak':''],['Åklagaren',akTile,'when']]};
}

/* Läget som en mening, byggd av svaren. */
function situation(f){
 const vux=f.regime==='vuxen',p=[],who=vux?'den unge':'barnet';
 const age={u12:'Under 12 år','12':'12 eller 13 år','14':'14 år','15':'15–17 år'}[f.age];
 let head=age+', '+(f.gripen?(f.released?'gripandet är hävt':f.anhallen?'anhållen':'gripen'):f.taken?'hos polisen för förhör':'inte hos polisen')+'.';
 if(f.gripen&&vux&&!f.released&&!f.anhallen)p.push(f.reported?'Gripandet är anmält, inget beslut än':'Gripandet är inte anmält');
 if(!vux)p.push(f.utr==='ska'?'Utredning ska inledas':f.utr==='far'?'Utredning får inledas':'Ingen utredning nu');
 p.push(f.guardian?'Vårdnadshavaren är underrättad':f.guardianWhy==='nej'?'Vårdnadshavaren är inte underrättad':'Vårdnadshavaren underrättas inte nu');
 if(f.soc===false)p.push('Socialnämnden är inte underrättad');
 p.push(f.interview==='nu'?'Förhör ska hållas':f.interview==='hallits'?'Förhör har hållits':'Inget förhör nu');
 if(vux&&f.needDef&&f.talk)p.push(f.defHere?'Försvararen är med':f.defReq?'Försvararen är inte med':'Försvarare är inte begärd');
 if(!vux&&f.force)p.push('Tvångsmedel behövs');
 return {head,rest:p.join('. ')+'.',who};
}

/* ---------- assess(c, ans) → {question, step, asked} eller {result, asked} ---------- */
class Need{constructor(id,q){this.id=id;this.q=q;}}
function valid(q,v){return q.options?q.options.some(o=>o[0]===v):(v===true||v===false);}
function assess(c,ans){
 const a=ans||{},k=card(c),asked=[];
 const ask=(id,q)=>{asked.push({id,q});if(!valid(q,a[id]))throw new Need(id,q);return a[id];};
 let f;
 try{f=facts(c,k,ask);}
 catch(e){if(e instanceof Need)return {question:{id:e.id,...e.q},step:asked.length,asked};throw e;}
 const r=f.regime==='vuxen'?buildYouth(c,f):buildChild(c,f);
 const now=[],stop=[];
 for(const t of r.topics)for(const g of t.groups)for(const row of g.rows){
  if(row.now)now.push({p:row.now,title:row.nowTitle||row.title,src:row.src,topic:t.id});
  if(row.stop)stop.push(row.stop);
 }
 now.sort((x,y)=>x.p-y.p);
 return {result:{...r,now,stop,situation:situation(f),unknown:k.unknown,checked:CHECKED,facts:f},asked};
}

/* Svaret på en fråga som text, för listan över svar. */
function answerLabel(q,v){
 const o=(q.options||YN).find(x=>x[0]===v);return o?o[1]:'';
}

/* ---------- Gränssnitt ---------- */
const LABEL={ska:'SKA',far:'FÅR',inte:'FÅR INTE',tid:'GRÄNS',klar:'KLAR'};
function srcHtml(s){
 return s.sfs?'<button type="button" class="ref-link ref-online22 lul24-src" data-online22="'+esc(s.sfs+'|'+s.chap+'|'+s.para)+'">'+esc(s.t)+'</button>':'<span class="lul24-src">'+esc(s.t)+'</span>';
}
function rich(lines){let h='',ul=false;for(const l of lines){if(l.startsWith('• ')){if(!ul){h+='<ul>';ul=true;}h+='<li>'+esc(l.slice(2))+'</li>';continue;}if(ul){h+='</ul>';ul=false;}h+=l.startsWith('## ')?'<p class="lul24-info-h">'+esc(l.slice(3))+'</p>':'<p>'+esc(l)+'</p>';}return h+(ul?'</ul>':'');}
function rowHtml(r){
 return '<li class="lul24-row '+r.kind+'"><details><summary><span class="lul24-tag">'+LABEL[r.kind]+'</span><span class="lul24-rt">'+esc(r.title)+'</span><span class="lul24-ch" aria-hidden="true"></span></summary><div class="lul24-rb"><p>'+esc(r.text)+'</p>'+
  r.more.map(m=>'<p class="lul24-more">'+esc(m)+'</p>').join('')+(r.src.length?'<div class="lul24-srcs">'+r.src.map(srcHtml).join('')+'</div>':'')+'</div></details></li>';
}
function renderQuestion(x){
 const q=x.question,n=x.asked.length-1;
 const info=q.info?'<details class="lul24-help"><summary><span class="lul24-i" aria-hidden="true">i</span>Förklaring</summary><div class="lul24-info">'+rich(q.info.t)+'<p class="lul24-info-src">Källa: '+esc(q.info.src)+'</p></div></details>':'';
 const items=q.items?'<ul class="lul24-items">'+q.items.map(it=>it.t?'<li><details><summary>'+esc(it.text)+'<span class="lul24-i" aria-hidden="true">i</span></summary><div class="lul24-info">'+rich(it.t)+'<p class="lul24-info-src">Källa: '+esc(it.src)+'</p></div></details></li>':'<li>'+esc(it.text)+'</li>').join('')+'</ul>':'';
 const buttons=q.options?'<div class="lul24-opts">'+q.options.map(o=>'<button type="button" class="lul24-btn" data-lul24="pick" data-value="'+esc(o[0])+'">'+esc(o[1])+'</button>').join('')+'</div>'
  :'<div class="lul24-yn"><button type="button" class="lul24-btn" data-lul24="yes">Ja</button><button type="button" class="lul24-btn" data-lul24="no">Nej</button></div>';
 return '<div class="lul24 lul24-q" data-lul24-q="'+esc(q.id)+'"><p class="lul24-step">Fråga '+x.step+' · '+esc(q.block)+'</p><p class="lul24-qt">'+esc(q.text)+'</p>'+(q.hint?'<p class="lul24-hint">'+esc(q.hint)+'</p>':'')+items+buttons+info+
  '<div class="lul24-foot">'+(n?'<button type="button" class="lul24-link" data-lul24="back">← Föregående fråga</button><button type="button" class="lul24-link" data-lul24="answers">Mina svar ('+n+')</button>':'')+'</div></div>';
}
function renderAnswers(x,ans){
 const list=x.asked.filter(a=>valid(a.q,ans[a.id]));
 return '<div class="lul24 lul24-answers"><p class="lul24-step">Mina svar</p><p class="lul24-hint">Tryck på ett svar för att ändra det.</p><ul class="lul24-alist">'+
  list.map(a=>'<li><button type="button" data-lul24="edit" data-value="'+esc(a.id)+'"><span>'+esc(a.q.text)+'</span><strong>'+esc(answerLabel(a.q,ans[a.id]))+'</strong></button></li>').join('')+
  '</ul><div class="lul24-foot"><button type="button" class="lul24-link" data-lul24="over">← Tillbaka</button><button type="button" class="lul24-link" data-lul24="restart">Börja om</button></div></div>';
}
function renderOverview(x){
 const r=x.result,s=r.situation;
 let h='<div class="lul24 lul24-over" data-lul24-regime="'+r.regime+'">'+
  '<div class="lul24-sit"><strong>'+esc(s.head)+'</strong> '+esc(s.rest)+' <button type="button" class="lul24-inline" data-lul24="answers">Ändra</button></div>'+
  '<div class="lul24-tiles">'+r.tiles.map(t=>'<div class="lul24-tile '+t[2]+'"><small>'+esc(t[0])+'</small><strong>'+esc(t[1])+'</strong></div>').join('')+'</div>';
 if(r.unknown)h+='<p class="lul24-hint">Brottet har en straffskala som beror på omständigheterna. Beskedet utgår från att fängelse kan följa. Kontrollera minimistraffet själv.</p>';
 h+='<h3>Gör nu</h3>'+(r.now.length?'<ol class="lul24-now">'+r.now.map((n,i)=>'<li><button type="button" data-lul24="topic" data-value="'+esc(n.topic)+'"><span class="lul24-num">'+(i+1)+'</span><span><strong>'+esc(n.title)+'</strong><em>'+esc(n.src.map(z=>z.t).join(', '))+'</em></span></button></li>').join('')+'</ol>'
  :'<p class="lul24-none">Inget brådskande återstår i det här läget.</p>');
 if(r.stop.length)h+='<div class="lul24-stop" role="note"><span aria-hidden="true">!</span><div>'+r.stop.map(t=>'<p>'+esc(t)+'</p>').join('')+'</div></div>';
 h+='<h3>Vad jobbar du med?</h3><div class="lul24-grid">'+r.topics.map(t=>'<button type="button" class="lul24-topic'+(t.clock?' has-clock':'')+'" data-lul24="topic" data-value="'+esc(t.id)+'"><strong>'+esc(t.title)+'</strong><span>'+esc(t.status)+'</span>'+(t.clock?'<b>'+esc(t.clock.big)+'</b>':'')+'</button>').join('')+'</div>';
 h+='<p class="lul24-srcnote">'+esc(r.intro)+' Riktlinjerna riktar sig till åklagare och återges i den del de styr polisens arbete. Kontrollerad '+esc(r.checked)+'.</p>';
 return h+'<div class="lul24-foot"><button type="button" class="lul24-link" data-lul24="back">← Föregående fråga</button><button type="button" class="lul24-link" data-lul24="restart">Börja om</button></div></div>';
}
function renderTopic(x,id){
 const r=x.result,t=r.topics.find(z=>z.id===id);if(!t)return renderOverview(x);
 let h='<div class="lul24 lul24-topicpage" data-lul24-topic="'+esc(t.id)+'"><button type="button" class="lul24-link lul24-up" data-lul24="over">‹ Översikt</button>'+
  '<div class="lul24-nav">'+r.topics.map(z=>'<button type="button" data-lul24="topic" data-value="'+esc(z.id)+'"'+(z.id===id?' class="on" aria-current="page"':'')+'>'+esc(z.title)+'</button>').join('')+'</div>'+
  '<h3 class="lul24-tt">'+esc(t.title)+'</h3><p class="lul24-hint">'+esc(r.situation.head)+' '+esc(t.status)+'.</p>';
 if(t.clock)h+='<div class="lul24-clock"><strong>'+esc(t.clock.big)+'</strong><span>'+esc(t.clock.text)+' '+esc(t.clock.src)+'</span></div>';
 for(const g of t.groups)if(g.rows.length)h+='<h4>'+esc(g.h)+'</h4><ul class="lul24-rows">'+g.rows.map(rowHtml).join('')+'</ul>';
 if(t.list)h+='<h4>'+esc(t.list.h)+'</h4><ul class="lul24-plain">'+t.list.items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>';
 if(t.sources&&t.sources.length)h+='<details class="lul24-sources"><summary>Källor</summary>'+t.sources.map(s=>'<div><strong>'+esc(s.label)+'</strong><p>'+esc(s.quote).replace(/\n/g,'</p><p>')+'</p><a class="source-link" href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">Öppna källan</a></div>').join('')+'</details>';
 return h+'</div>';
}
/* view: null (fråga eller översikt), 'answers' eller ett arbetsmoments id. */
function render(c,ans,view){
 const x=assess(c,ans);
 if(view==='answers')return renderAnswers(x,ans||{});
 if(x.question)return renderQuestion(x);
 return view?renderTopic(x,view):renderOverview(x);
}
/* act(state, handling, värde) → nytt tillstånd {ans, view}. Ren funktion. */
function act(c,state,action,value){
 const ans={...(state.ans||{})},x=assess(c,ans);
 const answered=x.asked.filter(a=>valid(a.q,ans[a.id]));
 switch(action){
  case 'yes':case 'no':case 'pick':
   if(!x.question)return state;
   ans[x.question.id]=action==='pick'?(x.question.options.find(o=>String(o[0])===String(value))||[])[0]:action==='yes';
   return {ans,view:null};
  case 'back':{const last=answered[answered.length-1];if(last)delete ans[last.id];return {ans,view:null};}
  case 'edit':delete ans[value];return {ans,view:null};
  case 'restart':return {ans:{},view:null};
  case 'answers':return {ans,view:'answers'};
  case 'topic':return {ans,view:x.result?value:null};
  default:return {ans,view:null};
 }
}
function available(c){return !!c&&(!c.stageStatus||c.stageStatus==='punishable');}
window.BK_LUL24={release:'2.4',assess,render,act,available,card,regime,facts,answerLabel,Q,LABEL,FORCE_OPTS,tables:{NO_DEFENDER,DRUG_USE},checked:CHECKED};
})();
