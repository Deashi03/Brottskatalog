/* Brottskatalog 2.3.1 – ung misstänkt: polisens skyldigheter och möjligheter enligt LuL.
 *
 * Fyra till sex frågor (ålder, läget just nu, förhör, och beroende på ålder erkännande, socialnämndens begäran och tvångsmedel) ger en checklista i avsnitt.
 * Varje rad är märkt SKA, FÅR, FÅR INTE eller TID och har lagrum. Det brottskortet avgör frågas inte:
 * om brottet kan ge fängelse och om minimistraffet är fängelse i ett eller fyra år.
 *
 * Källor (kontrollerade 2026-12-16):
 *  - Lagen (1964:167) med särskilda bestämmelser om unga lagöverträdare, lydelse t.o.m. SFS 2026:1662
 *  - Brottsbalken 1 kap. 6 § (SFS 2026:1528), rättegångsbalken 23 kap. 7–9 a §§, förundersökningskungörelsen (1947:948)
 *  - Riksåklagarens riktlinjer RåR 2006:3, konsoliderad version, senast ändrad 2026-09-10
 *  - Åklagarmyndighetens rättsliga vägledning RäV 2022:19 (uppdaterad september 2026) och RäV 2026:8
 *  - Riksåklagarens rättsliga ställningstagande RåRS 2026:1
 * Riktlinjerna riktar sig till åklagare. De återges här i den del de styr polisens arbete.
 */
(()=>{'use strict';
const CHECKED='2026-12-16';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const byId=id=>(window.BK_APP17&&window.BK_APP17.crimes||[]).find(x=>x.id===id)||null;

/* RåR 2006:3 avsnitt 4.5: brott där offentlig försvarare normalt inte behövs (om den unge inte är frihetsberövad). */
const NO_DEFENDER=new Set(['ringa-stold','olovlig-korning','grov-olovlig-korning','ringa-narkotikabrott-bruk','ringa-narkotikabrott-innehav','v09-ringa-narkotikasmuggling','v06-missbruk-av-urkund']);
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
const RAR='RåR 2006:3',RAV='RäV 2022:19',RAV14='RäV 2026:8';

const AGES=[['u12','Under 12 år'],['12','12 eller 13 år'],['14','14 år'],['15','15, 16 eller 17 år']];
const Q={
 age:{text:'Hur gammal var den unge när brottet begicks?',hint:'Det är åldern vid brottet som avgör, inte åldern i dag.',options:AGES,
  info:{t:['Frågan avgör vilka regler som gäller. Den som har fyllt 15 år kan dömas för brott och utreds i en förundersökning. Den som är yngre kan inte dömas, men brottet kan utredas enligt 31 § LuL.',
    'En 14-åring kan dömas för de allra allvarligaste brotten. Det gäller brott som begås från den 10 september 2026 och där minimistraffet är fängelse i fyra år eller mer.',
    'LuL:s särskilda regler för handläggningen gäller så länge den unge inte har fyllt 18 år.'],src:'BrB 1:6, LuL 1 och 1 a §§'}},
 after:{text:'Begicks brottet den 10 september 2026 eller senare?',hint:'Då kan en 14-åring dömas för det här brottet, och reglerna för den som har fyllt 15 år gäller.',
  info:{t:['Frågan avgör om brottet ska utredas i en förundersökning eller i en utredning enligt 31 § LuL.',
    'Straffbarhet från 14 år gäller bara brott som har begåtts från den 10 september 2026. Äldre brott, och utredningar som redan pågick då, följer reglerna för barn under 15 år.',
    'Regeln är tidsbegränsad och gäller till den 10 september 2031.'],src:'BrB 1:6 andra stycket, LuL 38 e §, '+RAV14+' kap. 7'}},
 status:{text:'Är den unge gripen eller tagen till förhör?',hint:'Välj det som gäller just nu.',
  options:[['gripen','Gripen'],['forhor','Medtagen eller hämtad till förhör'],['fri','Nej, på fri fot']],
  info:{t:['Frågan avgör vilka regler om frihetsberövande som tas med.','Gripen: underrättelser om frihetsberövandet, anmälan till åklagare, arrest och anhållande.','Medtagen eller hämtad: hur länge den unge måste stanna och hur överlämnandet till en vuxen går till.'],src:'LuL 5, 6, 6 a, 14 och 35 §§, RB 23:9'}},
 taken:{text:'Är barnet medtaget eller hämtat till förhör?',hint:'Svara ja om barnet inte är fritt att gå.',
  info:{t:['Frågan avgör om checklistan ska ta med hur länge barnet måste stanna och hur överlämnandet till en vuxen går till.','Ett barn under 15 år får aldrig sättas i arrest.'],src:'RB 23:9, LuL 14 och 35 §§'}},
 interview:{text:'Ska förhör hållas med den unge nu?',hint:'Svara ja om du ska hålla eller förbereda ett förhör.',
  info:{t:['Frågan avgör om checklistan ska ta med reglerna för själva förhöret: vilka som ska vara med, vad den unge ska informeras om och när försvarare krävs.'],src:'LuL 5, 7, 24, 32 och 34 §§, FUK 12 och 15–18 §§'}},
 confessed:{text:'Har den unge erkänt, eller är det uppenbart att han eller hon har begått brottet?',
  info:{t:['Frågan avgör om du får uppmana den unge att rätta till skadan och om medling kan bli aktuell.','Båda förutsätter att den unge har erkänt. För uppmaningen räcker det också att det är uppenbart att den unge har begått brottet.'],src:'LuL 13 §, medlingslagen 5 §'}},
 socReq:{text:'Har socialnämnden begärt att brottet ska utredas?',hint:'Brottet är inte så allvarligt att en utredning ska inledas automatiskt.',
  info:{t:['Frågan avgör om en utredning får inledas och vad du får göra innan dess.','För lindrigare brott inleds en utredning mot ett barn under 15 år i första hand när socialnämnden begär det, för att nämnden ska kunna bedöma barnets behov av insatser.','Innan socialnämnden har begärt utredning får du normalt bara hålla förhör med barnet.'],src:'LuL 31 § andra stycket och 34 § tredje stycket'}},
 force:{text:'Behöver du använda tvångsmedel mot barnet?',hint:'Till exempel beslag, husrannsakan, kroppsvisitation eller provtagning.',
  info:{t:['Frågan avgör om checklistan ska ta med vilka tvångsmedel som får användas mot ett barn under 15 år, och på vilka villkor.'],src:'LuL 35 a–36 m §§'}}
};

/* regime(a, k) → 'vuxen' (reglerna för den som fyllt 15 år) eller 'barn' (utredning enligt 31 § LuL). */
function regime(a,k){
 if(a.age==='15')return 'vuxen';
 if(a.age==='14'&&k.min4&&a.after===true)return 'vuxen';
 return 'barn';
}

/* ---------- Checklistan ---------- */
/* Varje rad: [typ, text, källor, mer] där typ är ska | far | inte | tid. */
function youthList(a,k){
 const is14=a.age==='14',gripen=a.status==='gripen',taken=a.status==='forhor',held=gripen,talk=a.interview===true,conf=a.confessed===true,S=[];
 const intro=is14?'14-åringen kan dömas för det här brottet. Reglerna för den som har fyllt 15 år gäller, och brottet utreds i en förundersökning.'
  :'Den unge kan dömas för brottet. Det utreds i en förundersökning med de särskilda reglerna i LuL.';
 if(is14)S.push({h:'14 år: det här är särskilt',items:[
  ['ska','Kontrollera rubriceringen. Bara brott med minimistraff på fängelse i fyra år eller mer omfattas, och försök, förberedelse och stämpling till sådana brott.',[T('BrB 1:6 andra stycket'),T(RAV14+' 3.1.1')],
   ['Sänks rubriceringen under gränsen läggs förundersökningen ned, och en utredning enligt 31 § LuL får inledas i stället.','Andra brott i samma händelse, till exempel grovt olaga hot, utreds enligt 31 § LuL vid sidan av förundersökningen.']],
  ['ska','Kontakta åklagare. Brott på den här nivån leds av åklagare.',[L(2)]],
  ['inte','Vårdnadshavarens särskilda rätt att närvara vid förhör med barn under 15 år gäller inte. Undersökningsledaren beslutar vem som får närvara.',[T(RAV14+' 3.2.1')]]]});
 S.push({h:'Ledning och tempo',items:[
  ['ska','Förundersökningen leds av åklagare eller av en polisanställd som myndigheten har förordnat för ungdomsärenden.',[L(2)],
   ['Har den unge utretts tidigare ska om möjligt samma åklagare och samma poliser anlitas.','Vem som leder just det här brottet ser du i menyn FU-ledning och åklagarkontakt.']],
  ...(k.prison?[['tid','Delge misstanken så snart som möjligt. Beslut i åtalsfrågan ska fattas senast sex veckor efter delgivningen.',[L(4)],
   ['Fristen får överskridas bara om det är nödvändigt på grund av medling eller utredningens beskaffenhet.','Rättssäkerheten går före skyndsamheten: saknas försvarare där det krävs ska förhöret göras om.']]]:[])]});
 S.push({h:'Underrättelser',items:[
  ['ska','Underrätta vårdnadshavaren omedelbart om misstanken och kalla honom eller henne till förhöret.'+(held?' Underrätta också om frihetsberövandet och skälen för det.':''),[L(5)],
   ['Gäller också annan som svarar för den unges vård och fostran eller har en fostrande roll, till exempel en fosterförälder.','Undersökningsledaren får skjuta upp underrättelsen om det är nödvändigt för utredningen. Den ska inte lämnas om det strider mot den unges bästa.','En kallelse ger inte rätt att närvara vid förhöret. Det avgör undersökningsledaren.'+(held?' Någon vuxen ska dock alltid underrättas om ett frihetsberövande.':'')]],
  ...(k.prison?[['ska','Underrätta socialnämnden genast om misstanken.'+(held?' Underrätta också om frihetsberövandet och skälen för det.':'')+' Ange om den unge har tillfrågats om medling och vad han eller hon svarade.',[L(6)]]]:[]),
  ['ska','Anteckna i protokollet vilka som har underrättats och kallats.',[FUK('21 b')]],
  ['ska','Gör en orosanmälan till socialnämnden om du misstänker att den unge far illa.',[T('SoL 19 kap. 1 §')]]]});
 const defender=k.noDefender&&!held
  ?['far','Förhör får hållas utan försvarare. För det här brottet behövs normalt ingen offentlig försvarare.',[T(RAR+' 4.5')],
    ['Försvarare ska ändå begäras om den unge eller vårdnadshavaren vill det, om utredningen är ovanligt komplicerad, om skadeståndet väntas överstiga ett halvt prisbasbelopp eller om den unge har psykisk ohälsa eller en funktionsnedsättning.','Avstår den unge från försvarare ska det dokumenteras i utredningen.']]
  :['ska','Håll det första förhöret, och alla förhör i sak, med försvararen närvarande.',[L(24),T(RAR+' 4.6')],
    ['Försvararen får delta per telefon eller video om den unge och försvararen tycker att det är lämpligt.','Uppstår behovet av försvarare under ett förhör, till exempel för att rubriceringen skärps, ska förhöret avbrytas.']];
 const forhor=[
  ['ska','Anmäl behovet av offentlig försvarare.'+(held?' En frihetsberövad ung person behöver alltid försvarare.':k.over6m&&!k.noDefender?' Brottet har mer än sex månaders fängelse i straffskalan. Då behövs alltid försvarare.':''),[L(24),T(RAR+' 4.4')],
   ['Det räcker att den unge eller vårdnadshavaren begär försvarare. Fråga vårdnadshavaren först om önskemål, sedan den unge.']],
  defender,
  ...(held?[['inte','Ställ inga frågor i sak innan försvararen är på plats. Håll bara ett delgivningsförhör: delge misstanken med rubricering, tid och plats och anteckna inställningen.',[T(RAR+' 4.7')],
   ['Det gäller även om den unge själv vill berätta, till exempel om ett alibi.','Berättar den unge ändå något ska det skrivas i en promemoria, inte i förhöret. Förklara varför du inte ställer fler frågor.','Undantag: förhör i sak får hållas för att avvärja fara för någons liv, hälsa eller frihet. Spela då in förhöret och dokumentera skälen.']]]:[]),
  ...(k.prison?[['ska','Se till att socialtjänsten är med vid förhöret.',[L(7)],['Gäller inte om det finns särskilda skäl mot det eller om det är till men för utredningen.']]]:[]),
  ['ska','Informera den unge om den fortsatta handläggningen, vilka myndigheter som deltar och rätten att få en vårdnadshavare underrättad och kallad.',[FUK(12)]],
  ['ska','Planera och håll förhöret så att den unge inte tar skada. Det ska inte väcka uppseende och inte hållas fler gånger än nödvändigt.',[FUK(17),FUK(18)],['Förhöret bör hållas av någon med särskild kompetens för förhör med unga.']],
  ...(k.prison?[['ska','Begär yttrande från socialnämnden senast när misstanken delges, om den unge har erkänt eller är skäligen misstänkt.',[L(11),L(12)],['Ange inom vilken tid yttrandet ska lämnas.']]]:[])];
 S.push(talk?{h:'Förhör och försvarare',items:forhor}:{h:'Inför förhör',items:forhor.filter(i=>/^Anmäl behovet|^Begär yttrande/.test(i[1]))});
 if(gripen)S.push({h:'Gripen',items:[
  ['ska','Anmäl gripandet till åklagaren så snart som möjligt, och innan förhöret hålls.',[T(RAR+' 3.4')],
   ['Åklagaren häver gripandet direkt om fortsatt frihetsberövande är uteslutet, till exempel vid en enstaka butiksstöld när den unge är identifierad.']],
  ['inte','Sätt inte den unge i arrest om det inte är absolut nödvändigt.',[L('6 a'),T(RAR+' 3.4')],['Det är polisen som bedömer om det är absolut nödvändigt. Åklagaren ger inga anvisningar om det.']],
  ['far','Beslutar åklagaren att inte anhålla får du hålla kvar den unge i högst sex timmar för att lämna över honom eller henne till föräldrar, socialtjänsten eller en annan lämplig vuxen.',[L(14)],
   ['Den unge ska fortfarande vara skäligen misstänkt. Tiden räknas från åklagarens beslut.','Förvar under tiden är tillåtet bara om det är nödvändigt för ordning eller säkerhet.']],
  ['tid','Anhållande och häktning kräver synnerliga skäl.'+(is14?' En 14-åring anhålls bara i absoluta undantagsfall.':''),[L(23),T(RAR+' kap. 3')],
   ['Åklagaren anhåller inte om straffet väntas stanna vid böter. Det gäller ofta vid enstaka stöld.',
    is14?'För en 14-åring krävs att straffet efter ungdomsreduktion väntas överstiga två och en halv månads fängelse.':'Det krävs att straffet efter ungdomsreduktion väntas överstiga en månads fängelse.',
    'Vid vålds- och sexualbrott kan synnerliga skäl finnas, men normalt inte vid tillgreppsbrott.','Att frihetsberövandet väntas bli kort räknas inte som skäl.']],
  ['ska','Hjälp åklagaren att kontakta socialtjänsten om den unge anhålls. Kontakterna ska dokumenteras.',[T(RAR+' 3.2')],['Kan socialtjänsten ordna betryggande övervakning ska anhållandet hävas.']]]});
 if(taken)S.push({h:'Medtagen eller hämtad till förhör',items:[
  ['tid','Den unge är skyldig att stanna för förhör i högst sex timmar, och ytterligare sex timmar om det är av synnerlig vikt.',[RB(23,9)]],
  ['inte','Sätt inte den unge i arrest om det inte är absolut nödvändigt.',[L('6 a'),T(RAR+' 3.4')],['Det är polisen som bedömer om det är absolut nödvändigt.']],
  ['far','Håll kvar den unge i högst sex timmar efter förhöret för att lämna över honom eller henne till föräldrar, socialtjänsten eller en annan lämplig vuxen.',[L(14)],
   ['Den unge ska vara skäligen misstänkt. Förvar under tiden är tillåtet bara om det är nödvändigt för ordning eller säkerhet.']]]});
 const far=[];
 if(!is14&&conf)far.push(['far','Uppmana den unge att rätta till eller begränsa skadan, om han eller hon har erkänt eller det är uppenbart att han eller hon har begått brottet.',[L(13)],
  ['Det ska vara lämpligt. Målsägandens samtycke ska inhämtas om det inte är uppenbart obehövligt.','Åklagaren väger in den unges vilja att gottgöra när frågan om straffvarning avgörs.']]);
 if(conf)far.push(['far','Fråga den unge om han eller hon vill delta i medling. Svaret ska framgå av underrättelsen till socialnämnden.',[L(6),T('Medlingslagen 5 §')]]);
 far.push(['far','Ta hand om en ung person som anträffas i en miljö som innebär överhängande och allvarlig risk för hälsa eller utveckling, och lämna över honom eller henne till föräldrar eller socialnämnden.',[T('Polislagen 12 §')]]);
 S.push({h:'Det här får du också göra',items:far});
 return {regime:'vuxen',intro,sections:S};
}

function childList(a,k){
 const u12=a.age==='u12',is14=a.age==='14',gripen=a.status==='gripen',held=a.status==='gripen'||a.status==='forhor',talk=a.interview===true,S=[];
 const intro=(is14?(k.min4?'Brottet begicks före den 10 september 2026. Då gäller reglerna för barn under 15 år. '
   :'En 14-åring kan bara dömas för brott med minimistraff på fängelse i fyra år eller mer. Det här brottet når inte dit. ')
  :'')+'Barnet kan inte dömas för brottet. Det blir ingen förundersökning, men brottet kan utredas enligt 31 § LuL.';
 const start=[];
 if(k.min1)start.push(['ska','En utredning ska inledas. Brottet har minimistraff på fängelse i ett år eller mer.',[L(31),T(RAV+' 3.2')],
  ['Bara särskilda skäl kan tala emot, till exempel att omständigheterna redan är klarlagda eller att barnet är mycket ungt. Ju yngre barnet är, desto större är utrymmet att avstå.']]);
 else{
  if(a.socReq===true)start.push(['far','Socialnämnden har begärt utredning. Då får en utredning inledas.',[L(31),T(RAV+' 3.3')],
   ['Socialnämnden ska själv ha kontaktat polisen och uttryckligen begärt utredning.']]);
  else{
   start.push(['inte','Socialnämnden har inte begärt utredning. Tills dess får du bara hålla förhör med barnet. Andra åtgärder kräver särskilda skäl.',[L(34),T(RAV+' 3.3.3')],
    ['När socialnämnden inte går att nå, till exempel på natten, får förhör med barnet hållas ändå.']]);
   start.push(['far','En utredning får ändå inledas för att klarlägga om någon som kan dömas har deltagit, för att leta efter stöldgods, eller om det annars är påkallat av allmänna eller enskilda intressen.',[L(31),T(RAV+' 3.6')],
    ['Exempel på allmänna eller enskilda intressen: angrepp på polis eller räddningstjänst, bombhot mot en skola, seriebrott, omfattande stölder eller skadegörelse i ett område, sexualbrott och grovt olaga hot.','Brott som bara kan ge böter faller i princip utanför.']]);
  }
  if(u12)start.push(['inte','Barnet är under 12 år. Då får en utredning inledas bara om det finns synnerliga skäl.',[L(31),T(RAV+' 3.7')],['Synnerliga skäl kan finnas vid omfattande upprepad brottslighet.']]);
 }
 start.push(['ska','Utredningen leds av åklagare eller av en polisanställd som myndigheten har förordnat. Polisen leder de flesta utredningar om enklare brott.',[L(32),T(RAV+' 5.1.2')],
  ['Finns det också en förundersökning mot någon som kan dömas ska båda utredningarna ledas av samma person.']]);
 start.push(['tid','Utredningen ska bedrivas med särskild skyndsamhet och får pågå i högst tre månader.',[L(32),T(RAV+' 5.3')],['Hög arbetsbelastning är inget godtagbart skäl att överskrida fristen. Väntan på forensiska analyser kan vara det.']]);
 S.push({h:'Utredning',items:start});
 S.push({h:'Underrättelser',items:[
  ['ska','Underrätta vårdnadshavaren omedelbart om misstanken och om att en utredning har inletts. Kalla honom eller henne till förhöret.',[L(33),T(RAV+' 7')],
   ['Gäller också fosterföräldrar och andra med en fostrande roll.','Underrättelsen ska inte lämnas om det är till men för utredningen eller om det finns särskilda skäl, till exempel risk för att barnet bestraffas hemma eller att vårdnadshavaren själv är inblandad.','En kallelse ger inte rätt att närvara vid förhöret. Det avgör undersökningsledaren.']],
  ...(k.prison?[['ska','Underrätta socialnämnden omedelbart om misstanken, och när en utredning har inletts.',[L(34)]]]:[['ska','Underrätta socialnämnden omedelbart när en utredning har inletts.',[L(34)]]]),
  ['ska','Underrätta socialnämnden i god tid om tid och plats för förhöret.',[FUK(16)]],
  ['ska','Anteckna i protokollet vilka som har underrättats och kallats.',[FUK('21 b')]],
  ['ska','Gör en orosanmälan till socialnämnden om du misstänker att barnet far illa.',[T('SoL 19 kap. 1 §')]]]});
 const forhor=[
  ['ska','Håll förhör bara efter medgivande av undersökningsledaren.',[FUK(15)],['Utan medgivande får du bara ställa de frågor som är oundgängliga för att klarlägga om barnet har begått brottet.']],
  ['ska','Informera barnet om rätten att inte yttra sig och att inte medverka i utredningen av sin egen skuld. Försäkra dig om att barnet har förstått.',[L(32),T(RAV+' 5.1.6')],['Anpassa informationen efter barnets ålder och mognad.']],
  ['ska','Se till att socialtjänsten är med vid förhöret.',[L(34),T(RAV+' 8.2')],
   [k.min1?'Det krävs synnerliga skäl för att avstå.':'Vid utredning på socialnämndens begäran krävs synnerliga skäl för att avstå, annars särskilda skäl.','Förhöret får ändå hållas om socialtjänsten inte kan komma, men försök ska göras.']],
  ['ska','Skicka vidare en begäran om juridiskt biträde till tingsrätten. Polisen kan inte själv ansöka.',[L('32 a'),T(RAV+' 6')],
   [k.min1?'För det här brottet ska barnet i praktiken alltid ha ett juridiskt biträde. Biträdet ska vara med vid alla förhör i sak.':'Biträde förordnas om det finns särskilda skäl, till exempel många förhör, stora skadeståndskrav, sexualbrott eller funktionsnedsättning.','Åklagaren eller vårdnadshavaren ansöker. Under jourtid görs ansökan hos beredskapsdomstolen.']],
  ['tid','Barnet är skyldigt att stanna för förhör i högst tre timmar. Är det av synnerlig vikt får tiden förlängas med sex timmar om barnet kan misstänkas för brottet.',[RB(23,9)]],
  ...(k.min1?[['far','Spela in förhöret med ljud och bild.',[T(RAV+' 5.1.6')],['Det bör regelmässigt övervägas vid allvarliga brott och när förhöret kan bli bevisning mot någon som kan dömas.']]]:[]),
  ['ska','Planera och håll förhöret så att barnet inte tar skada. Det ska inte väcka uppseende.',[FUK(17),FUK(18)],['Hämtning till förhör bör inte ske i skolan, och uniformerad personal bör undvikas.']]];
 const stay=forhor.find(i=>i[0]==='tid');
 if(talk)S.push({h:'Förhör',items:forhor.filter(i=>held||i!==stay)});
 else S[0].items.push(forhor.find(i=>/juridiskt biträde/.test(i[1])));
 const fri=[];
 if(is14&&gripen&&k.prison)fri.push(['ska','Polisen eller åklagaren ska omedelbart besluta om det gripna barnet ska friges eller hållas kvar för förhör.',[L(35),T(RAV+' 10.3')],['Beslutet att hålla kvar barnet för förhör är inte ett åklagarbeslut.']]);
 if(held&&!talk)fri.push(stay);
 fri.push(['inte','Barnet får aldrig sättas i arrest eller tas i förvar. Det gäller också den som är medtagen eller hämtad till förhör.',[L(35),T(RAV+' 5.1.6')]]);
 fri.push(['inte','Anhållande, häktning och reseförbud får inte användas.',[L('35 a')]]);
 if(held)fri.push(['far','Håll kvar barnet i högst sex timmar för att lämna över det till föräldrar, socialtjänsten eller en annan lämplig vuxen.',[L(35),L(14)],['Tiden räknas från beslutet om frigivning eller från att förhöret avslutades. Polismyndigheten beslutar.']]);
 S.push({h:held?'Kvarhållande':'Frihetsberövande',items:fri});
 const tv=[
  ['far','Beslag, husrannsakan och kroppsvisitation får användas enligt rättegångsbalkens regler.',[L(36),T(RAV+' 10.4')],['Vid kroppsvisitation får barnet hållas kvar i högst tre timmar.','Väg in barnets ålder och mognad. Ju yngre barnet är, desto större återhållsamhet.']],
  ['tid','Det krävs särskilda skäl för att tillfälligt ta hand om barnets mobiltelefon inför förhör, och för kvarstad, penningbeslag och genomsökning på distans.',[L(36),T(RAV+' 10.6')]]];
 if(k.min1)tv.push(['tid','Kroppsbesiktning får göras om barnet är skäligen misstänkt och det är av synnerlig vikt för utredningen. Barnet får hållas kvar i tre timmar, och ytterligare sex timmar vid synnerliga skäl.',[L('36 a'),L('36 c')],['Pröva mindre ingripande metoder först. Transporttiden räknas in.']]);
 if(k.drugUse)tv.push(['far','Drogtest får tas om barnet är skäligen misstänkt för att ha brukat narkotika. Åklagaren beslutar.',[L('36 b'),T(RAV+' 10.8.2')],
  ['Prov bör i princip tas regelmässigt. Barnet får hållas kvar i tre timmar, och ytterligare tre timmar vid synnerliga skäl.','Det är polisens uppgift att omedelbart underrätta socialnämnden och vårdnadshavaren om resultatet.']]);
 if(k.min4)tv.push(['far','Dna-prov, fingeravtryck och fotografi får tas för registrering om barnet är skäligen misstänkt. Åklagaren beslutar.',[L('36 k'),L('36 m')],['Barnet får hållas kvar i tre timmar, och ytterligare tre timmar vid synnerliga skäl.']]);
 tv.push(['ska','En kroppsbesiktning får bara göras eller bevittnas av läkare, sjuksköterska eller en person av samma kön som barnet.',[L('36 d')],['Undantag: blodprov, alkoholutandningsprov, salivprov för dna och hårprov.']]);
 tv.push(['inte','Andra tvångsmedel än de som räknas upp i LuL och i 23 kap. 7–9 a §§ rättegångsbalken får inte användas mot barnet.',[L('35 a')]]);
 if(a.force===true)S.push({h:'Tvångsmedel',items:tv});
 const end=[
  ['ska','Skicka protokollet över förhöret och åtgärderna till socialnämnden omgående, om misstanken kvarstår.',[L(34)]],
  ['ska','Skicka utredningsprotokollet till socialnämnden så snart som möjligt när utredningen är avslutad.',[L(37),T('RåRS 2026:1')],['Avslutas utredningen utan bevistalan ska protokollet bara innehålla det som socialnämnden behöver för att bedöma vilka insatser som kan bli aktuella.']],
  ['inte','Skriv aldrig i ett beslut att det är utrett att barnet har begått gärningen.',[T(RAV+' 13.3')]]];
 if(k.min4)end.unshift(['ska','Kontakta åklagare. För det här brottet ska åklagaren som huvudregel be domstolen pröva om barnet har begått brottet (bevistalan).',[L(38)],['Utredningen ska då vara lika fullständig som en förundersökning, och förhören skrivas ut i dialogform.']]);
 else end.push(['far','Begär socialnämnden eller Inspektionen för vård och omsorg bevistalan i en polisledd utredning ska ledningen lämnas över till åklagare.',[L('38 a'),T(RAV+' 14.1.1')]]);
 S.push({h:'När utredningen avslutas',items:end});
 return {regime:'barn',intro,sections:S};
}

/* assess(c, ans) → {question} eller {result} */
function assess(c,ans){
 const a={...(ans||{})},k=card(c);
 const ask=(id,step)=>({question:{id,...Q[id]},step});
 if(a.age===undefined)return ask('age',1);
 let step=2;
 if(a.age==='14'&&k.min4){if(a.after===undefined)return ask('after',step);step++;}
 const reg=regime(a,k),young=a.age==='u12'||a.age==='12';
 if(a.status===undefined){
  // Under 14 år tas gripande inte upp: frågan gäller bara om barnet är medtaget eller hämtat.
  if(young){if(a.taken===undefined)return ask('taken',step);a.status=a.taken?'forhor':'fri';}
  else return ask('status',step);
 }
 step++;
 if(a.interview===undefined)return ask('interview',step);step++;
 if(reg==='vuxen'){if(a.confessed===undefined)return ask('confessed',step);}
 else{
  if(!k.min1){if(a.socReq===undefined)return ask('socReq',step);step++;}
  if(a.force===undefined)return ask('force',step);
 }
 const r=reg==='vuxen'?youthList(a,k):childList(a,k);
 return {result:{...r,checked:CHECKED,unknown:k.unknown,age:(AGES.find(x=>x[0]===a.age)||[])[1]}};
}

const LABEL={ska:'SKA',far:'FÅR',inte:'FÅR INTE',tid:'GRÄNS'};
function srcHtml(s){
 return s.sfs?'<button type="button" class="ref-link ref-online22 lul23-src" data-online22="'+esc(s.sfs+'|'+s.chap+'|'+s.para)+'">'+esc(s.t)+'</button>':'<span class="lul23-src">'+esc(s.t)+'</span>';
}
function render(c,ans){
 const r=assess(c,ans);
 const back=Object.keys(ans||{}).length?'<button type="button" class="fu18-back" data-lul23="back">← Föregående fråga</button>':'';
 if(r.question){
  const q=r.question;
  const help='<details class="fu18-help"><summary><span class="fu18-i" aria-hidden="true">i</span>Förklaring</summary><div class="fu18-info">'+q.info.t.map(x=>'<p>'+esc(x)+'</p>').join('')+'<p class="fu18-info-src">Källa: '+esc(q.info.src)+'</p></div></details>';
  const buttons=q.options?'<div class="lul23-options">'+q.options.map(o=>'<button type="button" class="fu18-btn" data-lul23="pick" data-value="'+esc(o[0])+'">'+esc(o[1])+'</button>').join('')+'</div>'
   :'<div class="fu18-yn"><button type="button" class="fu18-btn" data-lul23="yes">Ja</button><button type="button" class="fu18-btn" data-lul23="no">Nej</button></div>';
  return '<div class="fu18 lul23" data-lul23-q="'+esc(q.id)+'"><p class="fu18-step">Fråga '+r.step+'</p><p class="fu18-q">'+esc(q.text)+'</p>'+(q.hint?'<p class="fu18-hint">'+esc(q.hint)+'</p>':'')+help+buttons+back+'</div>';
 }
 const x=r.result;
 let out='<div class="fu18 fu18-result lul23" data-lul23-regime="'+x.regime+'"><div class="fu18-row '+(x.regime==='vuxen'?'ak':'pol')+'"><small>'+esc(x.age.toUpperCase())+'</small><strong>'+(x.regime==='vuxen'?'Förundersökning':'Utredning enligt 31 § LuL')+'</strong><p>'+esc(x.intro)+'</p></div>';
 if(x.unknown)out+='<p class="fu18-hint">Brottet har en straffskala som beror på omständigheterna. Checklistan utgår från att fängelse kan följa. Kontrollera minimistraffet själv.</p>';
 for(const s of x.sections){
  out+='<section class="lul23-sec"><h3>'+esc(s.h)+'</h3><ul>';
  for(const [kind,text,src,more] of s.items){
   out+='<li class="lul23-item '+kind+'"><span class="lul23-tag">'+LABEL[kind]+'</span><div class="lul23-body"><p>'+esc(text)+'</p>'+
    (more&&more.length?'<details class="lul23-more"><summary>Mer</summary>'+more.map(m=>'<p>'+esc(m)+'</p>').join('')+'</details>':'')+
    '<div class="lul23-srcs">'+src.map(srcHtml).join('')+'</div></div></li>';
  }
  out+='</ul></section>';
 }
 out+='<p class="source-label">Lagen om unga lagöverträdare i lydelse t.o.m. SFS 2026:1662, förundersökningskungörelsen och rättegångsbalken. Riksåklagarens riktlinjer RåR 2006:3 (senast ändrad 2026-09-10), rättslig vägledning RäV 2022:19 och RäV 2026:8 samt RåRS 2026:1. Riktlinjerna riktar sig till åklagare. Kontrollerad '+esc(x.checked)+'.</p>';
 out+='<div class="fu18-end">'+back+'<button type="button" class="fu18-btn fu18-restart" data-lul23="restart">Börja om</button></div></div>';
 return out;
}
function available(c){return !!c&&(!c.stageStatus||c.stageStatus==='punishable');}
window.BK_LUL23={assess,render,available,card,regime,youthList,childList,Q,AGES,LABEL,tables:{NO_DEFENDER,DRUG_USE},checked:CHECKED};
})();
