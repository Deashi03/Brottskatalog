/* Brottskatalog 3.0 – Lär dig brotten: övningsfrågor per brottsrubricering.
 * Frågorna ligger i ovning-data-26.js (handskrivna, med en förklaring till varje svarsalternativ).
 * Frågor om straffskalan skapas här ur brottskortens egna uppgifter, så att de aldrig kan avvika från kortet.
 * Frågor om åtalsregeln och häktning skapas på samma sätt ur det som brottskortet visar.
 * Inlärningen ritar brottskortets egna delar (BK_KORT30 i index.html). Repetitionen använder FSRS (fsrs-30.js).
 * Ljudmotorn och ljuden är flyttade från Swechan och Japanskan (src/feedback/fx.ts) och följer samma regler för iPhone. */
(()=>{'use strict';
const D=window.BK_OVNING_DATA26||{sets:{},skipAuto:[],checked:''};
const LS='brottskatalog.ova26.';
const read=(k,f)=>{try{const v=localStorage.getItem(LS+k);return v===null?f:JSON.parse(v);}catch{return f;}};
const write=(k,v)=>{try{localStorage.setItem(LS+k,JSON.stringify(v));}catch{}};
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36);};
const KIND={typ:'Typexempel',grans:'Gränsdragning',straff:'Straffskala',vem:'Ansvar',atal:'Åtal',tvang:'Tvångsmedel',hakt:'Häktning',stadie:'Försök och förberedelse',ovrigt:'Kunskap',rekv:'Rekvisit'};
let crimes=[],byId={},G=null;

// ---------- Frågor ----------
const title=id=>byId[id]?byId[id].title:id;
const qTitle=q=>q.g||title(q.crime);
const label=x=>x[0]==='@'?title(x.slice(1)):x;
const fixed=c=>/^(Böter|Penningböter|Dagsböter|Fängelse)/.test(c.penalty||'')&&!/Villkorad|Beror|följer/.test(c.penalty);
/** Två frågor om straffskalan, byggda ur korten. Andra brott i samma lag och kapitel används som felaktiga alternativ. */
function autoQuestions(c){
 if(!fixed(c)||(D.skipAuto||[]).includes(c.id))return [];
 const L=G.lawKey(c),ch=G.chapterOf(c);
 const near=crimes.filter(x=>!x.stageType&&x.id!==c.id&&fixed(x)&&G.lawKey(x)===L)
  .sort((a,b)=>(G.chapterOf(b)===ch)-(G.chapterOf(a)===ch)||(!!D.sets[b.id])-(!!D.sets[a.id]));
 const others=[],seen=new Set([c.penalty]);
 for(const x of near){if(seen.has(x.penalty))continue;seen.add(x.penalty);others.push(x);if(others.length===3)break;}
 if(others.length<3)return [];
 const same=p=>{const m=near.filter(x=>x.penalty===p),c=m.filter(x=>G.chapterOf(x)===ch);return (c.length?c:m).slice(0,3).map(x=>x.title.toLocaleLowerCase('sv'));};
 const list=a=>a.length>1?a.slice(0,-1).join(', ')+' och '+a.at(-1):a[0];
 return [
  {t:'straff',n:1,auto:1,q:'Vilken straffskala har '+c.title.toLocaleLowerCase('sv')+' ('+c.shortRef+')?',
   a:[[c.penalty,'Straffskalan för '+c.title.toLocaleLowerCase('sv')+' är '+c.penalty.toLocaleLowerCase('sv')+' ('+c.shortRef+').']]
    .concat(others.map(x=>[x.penalty,'Det är straffskalan för '+list(same(x.penalty))+'. '+c.title+' har '+c.penalty.toLocaleLowerCase('sv')+'.'])),s:c.shortRef},
  {t:'straff',n:2,auto:2,q:'Vilket av brotten har straffskalan ”'+c.penalty+'”?',
   a:[['@'+c.id,c.title+' har '+c.penalty.toLocaleLowerCase('sv')+' ('+c.shortRef+').']]
    .concat(others.map(x=>['@'+x.id,x.title+' har '+x.penalty.toLocaleLowerCase('sv')+' ('+x.shortRef+').'])),s:c.shortRef}
 ];
}
/** Frågetyperna som kan väljas före övningen. */
const TYPER=[['typ','Typexempel','Situationer där du avgör vilket brott det är, eller om det är ett brott.',['typ','grans']],
 ['rekv','Rekvisit','Vad lagtexten kräver.',['rekv']],
 ['straff','Straffskala','Vilket straff som kan följa på brottet.',['straff']],
 ['tvang','Tvångsmedel','Häktning, gripande, husrannsakan, beslag och liknande.',['tvang','hakt']],
 ['atal','Åtal','När åklagaren får väcka åtal.',['atal']],
 ['stadie','Försök och förberedelse','När brottet är straffbart innan det är fullbordat.',['stadie']],
 ['ovr','Ansvar och övrigt','Vem som kan dömas, och annat som hör till brottet.',['vem','ovrigt']]];
const grupp=t=>(TYPER.find(x=>x[3].includes(t))||TYPER[6])[0];
const ALLA_TYPER=TYPER.map(x=>x[0]);
/** Frågor om åtal och häktning, byggda ur samma uppgifter som brottskortet visar. */
const ATAL_ALT=['Allmänt åtal','Fråga om angivelse','Enskilt åtal','Angivelse och allmänt intresse krävs','Allmänt åtal – angivelseregel vid närstående'];
const ATAL_TEXT={'Allmänt åtal':'Allmänt åtal, utan krav på angivelse','Fråga om angivelse':'Angivelse från målsäganden är huvudregeln','Enskilt åtal':'Enskilt åtal: målsäganden väcker i regel åtalet själv','Angivelse och allmänt intresse krävs':'Både angivelse och att åtal är påkallat från allmän synpunkt krävs','Allmänt åtal – angivelseregel vid närstående':'Allmänt åtal, men med en särskild angivelseregel när gärningspersonen är närstående'};
const atalText=s=>ATAL_TEXT[s]||s.replace(' – ',', men med ').replace('angivelseregel','en särskild angivelseregel');
const HAKT=['Huvudregeln i RB 24:1 kan användas, men häktningspresumtion gäller inte','Häktningspresumtion gäller enligt RB 24:1 andra stycket','Häktning är möjlig bara på en särskild grund enligt RB 24:2, till exempel okänd identitet','Häktning är aldrig möjlig för brottet'];
function kortQuestions(c){
 const K=window.BK_KORT30,out=[];if(!K||c.stageType)return out;
 const v=K.atalsregel(c),t=c.title.toLocaleLowerCase('sv'),short=String(v.short||'').trim();
 if(v.status&&/åtal|angivelse/i.test(v.status)){
  const why='Kortet för '+t+' anger: '+v.status+'.'+(short?' '+short:'');
  const fel=ATAL_ALT.filter(x=>x!==v.status&&!(v.status.startsWith('Allmänt åtal –')&&x.startsWith('Allmänt åtal –'))).slice(0,3);
  out.push({t:'atal',n:2,auto:'at',q:'Vilken åtalsregel gäller för '+t+' ('+c.shortRef+')?',a:[[atalText(v.status),why]].concat(fel.map(x=>[atalText(x),'Det stämmer inte för '+t+'. '+why])),s:(v.lawLabel||'RB 20:3')+'; '+c.shortRef});
 }
 const x=window.BK_CUSTODY162?window.BK_CUSTODY162.assess(c):null;
 if(x&&typeof x.ordinary==='boolean'&&typeof x.presumption==='boolean'&&fixed(c)){
  const i=x.presumption?1:x.ordinary?0:x.onlyVia24_2?2:-1,pen=c.penalty.toLocaleLowerCase('sv');
  const why=['Fängelse i ett år eller mer kan följa på brottet ('+pen+'), så huvudregeln räcker. Häktningsskäl och proportionalitet prövas för sig.','Brottet är ett sådant där häktning ska ske om det inte är uppenbart att skäl saknas. Straffskalan är '+pen+'.','Fängelse i ett år eller mer kan inte följa på brottet ('+pen+'). Då krävs en särskild grund: okänd identitet eller att personen saknar hemvist i Sverige och kan antas lämna landet.'];
  if(i>=0)out.push({t:'hakt',n:2,auto:'ha',q:'En vuxen person är på sannolika skäl misstänkt för '+t+' ('+c.shortRef+'). Vad gäller om häktning?',a:[[HAKT[i],why[i]]].concat(HAKT.filter((_,k)=>k!==i).map(h=>[h,'Det stämmer inte för '+t+'. '+why[i]])),s:'RB 24:1–2; '+c.shortRef});
 }
 return out;
}
const cache={};
/** Varifrån ett typexempel kommer. Visas efter svaret, så att det syns vad som är praxis och vad som är eget. */
const SRC={p:'Typexempel ur praxis',f:'Typexempel ur förarbetena',e:'Eget typexempel som följer av lagtexten',jo:'Bedömning ur ett JO-beslut'};
function questionsFor(id){
 if(cache[id])return cache[id];
 const c=byId[id];if(!c||!D.sets[id])return [];
 return cache[id]=D.sets[id].concat(autoQuestions(c),kortQuestions(c)).map(q=>({...q,crime:id,id:id+':'+(q.auto?'auto'+q.auto:hash(q.q))}));
}
/** Vad rätt svar är i en fråga med situationer: det egna brottet, ett annat brott, inget brott eller något annat. */
const facit=q=>{if(q.m||!(q.t==='typ'||q.t==='grans'))return '';const a=q.a[0][0];return /^Inget brott/i.test(a)?'inget':a[0]!=='@'?'':a.slice(1)===q.crime?'eget':'annat';};
/** Typexempel på närliggande brott, där det övade brottet är ett av de felaktiga alternativen. Då är ett helt annat brott rätt svar. */
let lan=null;
function lanade(id){
 if(!lan){lan={};for(const k of Object.keys(D.sets))for(const q of questionsFor(k))if(q.t==='typ'&&facit(q)==='eget')for(const a of q.a.slice(1))if(a[0][0]==='@'&&a[0].slice(1)!==k)(lan[a[0].slice(1)]=lan[a[0].slice(1)]||[]).push(q);}
 return lan[id]||[];
}
/** Lagar, kapitel och brott som har frågor, i samma ordning som fliken Lagar. */
function tree(){
 return G.get().list.map(l=>{
  const cs=l.crimes.filter(c=>D.sets[c.id]);if(!cs.length)return null;
  const chapters=l.multi?l.nums.map(n=>({n,head:l.heads[n],crimes:l.chapters[n].filter(c=>D.sets[c.id])})).filter(x=>x.crimes.length):[];
  return {law:l,crimes:cs,chapters};
 }).filter(Boolean);
}
/** Väljer frågor per brott bland de valda frågetyperna: minst två typexempel, minst en rekvisitfråga och sedan övriga.
 * Inom varje grupp kommer de som senast blev fel först, sedan nya, sedan de som är dags att repetera. Lättast först i passet. */
const PLAN={kort:{typ:2,rekv:0,n:3,tvang:0},normal:{typ:2,rekv:1,n:5,tvang:.25},allt:null};
const DAYS=[1,3,7,16,35];
const STRAFF_PER=20;
const prioFn=(stats,now)=>q=>{const s=stats[q.id];if(!s)return 1;if(!s[2])return 0;const due=s[3]+DAYS[Math.min(Math.max(s[0],1),DAYS.length)-1]*864e5;return now>=due?2:3+(due-now)/864e5;};
function buildSession(ids,mode,stats,rnd=Math.random,now=Date.now(),types=ALLA_TYPER){
 const plan=PLAN[mode]===undefined?PLAN.normal:PLAN[mode],on=new Set(types),pick=[],tv=[],sk=[],at=[],prio=prioFn(stats,now),mine=new Set(ids);
 const bulk=on.has('typ')||on.has('rekv');// straffskala, åtal och tvångsmedel är få i ett blandat pass
 const ord=(a,b)=>a.p-b.p||a.q.n-b.q.n||a.r-b.r,wrap=q=>({q,p:prio(q),r:rnd()});
 for(const id of ids){
  const all=questionsFor(id).filter(q=>on.has(grupp(q.t))).map(wrap).sort(ord);
  sk.push(...all.filter(x=>x.q.t==='straff'));at.push(...all.filter(x=>x.q.auto==='at'));
  if(!bulk)tv.push(...all.filter(x=>x.q.t==='hakt'));
  const rest=all.filter(x=>x.q.t!=='straff'&&x.q.auto!=='at'&&x.q.t!=='hakt');
  if(!plan){pick.push(...rest);continue;}
  tv.push(...rest.filter(x=>x.q.t==='tvang'));
  const took=new Set(),take=(f,n)=>{for(const x of rest){if(n<=0)break;if(!took.has(x)&&f(x.q)){took.add(x);n--;}}};
  take(q=>q.t==='typ',plan.typ);take(q=>q.t==='rekv',plan.rekv);take(q=>q.t!=='tvang',plan.n-took.size);
  pick.push(...took);
 }
 if(!plan){pick.push(...tv);}
 else if(tv.length){
  tv.sort((a,b)=>a.p-b.p||(a.q.auto?1:0)-(b.q.auto?1:0)||a.r-b.r);
  pick.push(...tv.slice(0,bulk?(plan.tvang?Math.max(1,Math.round(ids.length*plan.tvang)):0):ids.length*Math.min(2,plan.n)));
 }
 // Fällor: i ett pass med minst tio frågor är ett helt annat brott och inget brott alls rätt svar minst en gång var.
 if(on.has('typ')&&plan&&(pick.length>=10||rnd()<.5)){
  const has=k=>pick.filter(x=>facit(x.q)===k||(k==='annat'&&x.lan)).length,want=()=>Math.max(1,Math.round(pick.length*(.05+.08*rnd())));
  const inPick=new Set(pick.map(x=>x.q.id));
  for(const k of ['annat','inget']){
   let n=want()-has(k);if(n<=0)continue;
   const pool=[];for(const id of ids){for(const q of questionsFor(id))if(facit(q)===k&&!inPick.has(q.id))pool.push(wrap(q));if(k==='annat')for(const q of lanade(id))if(!mine.has(q.crime)&&!inPick.has(q.id))pool.push({...wrap(q),lan:id});}
   for(const x of pool.sort((a,b)=>a.p-b.p||a.r-b.r)){if(n<=0)break;if(inPick.has(x.q.id))continue;inPick.add(x.q.id);
    // En fälla ersätter en vanlig fråga för att passet inte ska växa. Finns ingen läggs den till.
    const at2=pick.findIndex(y=>!y.lan&&y.p>0&&['grans','ovrigt','vem','stadie'].includes(y.q.t)&&!facit(y.q));if(at2>=0)pick.splice(at2,1);
    pick.push(x);n--;}
  }
 }
 const few=(list,per)=>list.sort((a,b)=>a.p-b.p||a.r-b.r).slice(0,bulk?Math.floor(pick.length/(per-1)):plan?ids.length*2:Infinity);
 // Högst en fråga om straffskalan och en om åtalsregeln per tjugo frågor i ett blandat pass. Tyngdpunkten ligger på rubricering och rekvisit.
 const extra=few(sk,STRAFF_PER).concat(few(at,STRAFF_PER));
 return pick.concat(extra).sort((a,b)=>a.q.n-b.q.n||a.r-b.r).map(x=>x.lan?{...x.q,for:x.lan}:x.q);
}
/** Öva tvångsmedel: fristående frågor om rättegångsbalken 23–28 kap. och JO-beslut, utan koppling till ett visst brott. */
const TVANG_LEN={kort:10,normal:20,allt:Infinity};
let tvCache=null;
const tvangAll=()=>tvCache||(tvCache=(D.tvang||[]).map(q=>({...q,t:'tvang',crime:'_tvang',id:'tv:'+hash(q.q)})));
function buildTvang(mode,stats,rnd=Math.random,now=Date.now()){
 const prio=prioFn(stats,now),all=tvangAll().map(q=>({q,p:prio(q),r:rnd()})).sort((a,b)=>a.p-b.p||a.r-b.r);
 return all.slice(0,TVANG_LEN[mode]||TVANG_LEN.normal).sort((a,b)=>a.q.n-b.q.n||a.r-b.r).map(x=>x.q);
}

// ---------- Repetition (FSRS, samma motor som i Swechan och Japanskan) ----------
// Ett kort per brott. Färdigheterna turas om: det som senast blev fel först, sedan det som aldrig har klarats, sedan det som var längst sedan.
// Till skillnad från Swechan finns inga regler som kräver dagliga pass: FSRS räknar själv med att en repetition sker sent.
const SKILLS=['typ','rekv','straff','atal'];
const skillOf=q=>{const g=grupp(q.t);return g==='typ'?'typ':g==='straff'?'straff':g==='atal'||g==='tvang'?'atal':'rekv';};
const REP_BROTT=10,DAG=864e5;
let fs=null;
const sched=()=>fs||(fs=window.FSRS.fsrs(window.FSRS.generatorParameters({request_retention:.9,maximum_interval:3650,enable_fuzz:true,enable_short_term:false})));
const dagSlut=now=>{const d=new Date(now);d.setHours(28,0,0,0);if(new Date(now).getHours()<4)d.setDate(d.getDate()-1);return d.getTime();};// dygnet börjar klockan 04.00
const rep={
 all:()=>read('rep',{}),
 active(){const r=rep.all();return Object.keys(r).filter(id=>r[id].on&&D.sets[id]&&byId[id]);},
 has:id=>!!rep.all()[id]?.on,
 /** Lägg till ett brott. Finns ett gammalt schema för brottet används det igen. */
 add(ids,now=Date.now()){const r=rep.all();for(const id of ids){if(!D.sets[id])continue;if(r[id])r[id].on=1;else{const c=window.FSRS.createEmptyCard(new Date(now));r[id]={on:1,add:now,c:{...c,due:now},sk:{}};}}write('rep',r);},
 remove(ids){const r=rep.all();for(const id of ids)if(r[id])r[id].on=0;write('rep',r);},
 /** Ett avslutat pass lägger till brotten, utom dem som har tagits bort för hand. good = andelen rätt. */
 finish(res,now=Date.now()){const r=rep.all(),ny=[];for(const[id,x]of Object.entries(res)){if(r[id]||!D.sets[id])continue;rep.add([id],now);ny.push(id);rep.rate(id,x.ok===x.n?'Good':x.ok/x.n>=.5?'Hard':'Again',now);}return ny;},
 rate(id,g,now=Date.now()){const r=rep.all(),e=r[id];if(!e)return;const F=window.FSRS,c={...e.c,due:new Date(e.c.due),last_review:e.c.last_review?new Date(e.c.last_review):undefined};
  const n=sched().next(c,new Date(now),F.Rating[g]).card;e.c={...n,due:n.due.getTime(),last_review:n.last_review?.getTime()};write('rep',r);},
 mark(id,q,ok,now=Date.now()){const r=rep.all(),e=r[id];if(!e)return;const k=skillOf(q);e.sk[k]=e.sk[k]||{};e.sk[k][ok?'ok':'miss']=now;write('rep',r);},
 due(now=Date.now()){const r=rep.all(),end=dagSlut(now);return rep.active().filter(id=>r[id].c.due<end).sort((a,b)=>r[a].c.due-r[b].c.due);},
 next(){const r=rep.all();return rep.active().map(id=>[id,r[id].c.due]).sort((a,b)=>a[1]-b[1])[0]||null;},
 weakest(n,now=Date.now()){const r=rep.all(),R=id=>r[id].c.reps?sched().get_retrievability({...r[id].c,due:new Date(r[id].c.due),last_review:new Date(r[id].c.last_review)},new Date(now),false):0;return rep.active().map(id=>[id,R(id)]).sort((a,b)=>a[1]-b[1]).slice(0,n).map(x=>x[0]);},
 skill(id,have){const sk=rep.all()[id]?.sk||{},c=SKILLS.slice(1).filter(k=>have.has(k));
  const missed=c.filter(k=>(sk[k]?.miss||0)>(sk[k]?.ok||0));if(missed.length)return missed[0];
  return c.find(k=>!sk[k]?.ok)||c.sort((a,b)=>sk[a].ok-sk[b].ok)[0];}
};
/** Ett repetitionspass: högst tio brott, och för varje brott en situation och en fråga om något annat (rekvisit, straffskala eller åtal). */
function buildRep(ids,stats,rnd=Math.random,now=Date.now()){
 const prio=prioFn(stats,now),first=[],second=[];
 for(const id of ids.slice(0,REP_BROTT)){
  const w=questionsFor(id).filter(q=>q.t!=='tvang'||!q.auto).map(q=>({q,p:prio(q),r:rnd()})),lanad=lanade(id).map(q=>({q:{...q,for:id},p:prio(q),r:rnd()}));
  const best=l=>l.sort((a,b)=>a.p-b.p||a.r-b.r)[0];
  const typ=w.filter(x=>skillOf(x.q)==='typ'),trap=typ.filter(x=>['inget','annat'].includes(facit(x.q))).concat(lanad);
  const a=(trap.length&&rnd()<.3?best(trap):best(typ))||best(lanad),k=rep.skill(id,new Set(w.map(x=>skillOf(x.q))));
  const b=k?best(w.filter(x=>skillOf(x.q)===k)):null;
  for(const[x,l]of[[a,first],[b,second]])if(x)l.push({...x.q,for:id});
 }
 return first.concat(second);
}
const shuffle=(a,rnd=Math.random)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

// ---------- Ljud (från Swechan och Japanskan) ----------
// 1. En motor byggs och startas bara i en riktig tryckning (click). 2. En trasig motor lagas inte, den byts.
// 3. När appen göms stängs motorn helt och en ny byggs vid nästa tryckning (WebKit-fel 291892).
let engine=null,needsRebuild=false,clock={ctx:0,wall:0};
const soundOn=()=>read('sound',true);
function dropEngine(){const old=engine;engine=null;needsRebuild=false;if(old)old.ctx.close().catch(()=>{});}
function build(){
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
 let ctx;try{ctx=new C({latencyHint:'interactive'});}catch{ctx=new C();}
 const comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;comp.attack.value=.003;comp.release.value=.15;
 const out=ctx.createGain();out.gain.value=.8;out.connect(comp).connect(ctx.destination);
 const len=ctx.sampleRate,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
 const e={ctx,out,noise:buf};
 ctx.onstatechange=()=>{if(engine===e&&ctx.state==='interrupted')needsRebuild=true;};
 return e;
}
/** Anropas i varje tryckning på ett svar, innan ljudet spelas. */
function unlock(){
 if(!soundOn())return;
 try{
  if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback';
  if(engine){const now=performance.now(),stalled=engine.ctx.state==='running'&&now-clock.wall>800&&engine.ctx.currentTime-clock.ctx<.05;
   if(needsRebuild||stalled||engine.ctx.state==='closed')dropEngine();}
  if(!engine){engine=build();if(!engine)return;
   const src=engine.ctx.createBufferSource();src.buffer=engine.ctx.createBuffer(1,1,22050);src.connect(engine.ctx.destination);src.start(0);}
  if(engine.ctx.state!=='running')engine.ctx.resume().catch(()=>{});
  clock={ctx:engine.ctx.currentTime,wall:performance.now()};
 }catch{}
}
if(typeof document!=='undefined'&&document.addEventListener){
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')dropEngine();});
 window.addEventListener('pagehide',dropEngine);
}
function tone(freq,start,dur,o={}){
 const e=engine;if(!e||!soundOn())return;
 const t=e.ctx.currentTime+start,osc=e.ctx.createOscillator(),g=e.ctx.createGain();
 osc.type=o.type||'sine';osc.frequency.setValueAtTime(freq,t);if(o.slideTo)osc.frequency.exponentialRampToValueAtTime(o.slideTo,t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.gain||.2,t+(o.attack||.006));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 osc.connect(g);g.connect(e.out);osc.start(t);osc.stop(t+dur+.05);
}
function noise(start,dur,o){
 const e=engine;if(!e||!soundOn())return;
 const t=e.ctx.currentTime+start,src=e.ctx.createBufferSource(),f=e.ctx.createBiquadFilter(),g=e.ctx.createGain();
 src.buffer=e.noise;f.type=o.type||'bandpass';f.Q.value=o.q||1.2;f.frequency.setValueAtTime(o.from,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.gain||.1,t+Math.min(.02,dur/3));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 src.connect(f).connect(g).connect(e.out);src.start(t,Math.random()*Math.max(0,1-dur),dur+.05);
}
function mallet(freq,start,dur=.5,gain=.3){
 tone(freq,start,dur,{gain,attack:.004});tone(freq*4,start,dur*.22,{gain:gain*.28,attack:.002});tone(freq*2.01,start,dur*.5,{gain:gain*.12});
 noise(start,.018,{from:Math.min(freq*3,6000),gain:gain*.25,q:.8});
}
function bell(freq,start,dur=.9,gain=.12){tone(freq,start,dur,{gain,attack:.003});tone(freq*2.76,start,dur*.45,{gain:gain*.35,attack:.002});tone(freq*5.4,start,dur*.2,{gain:gain*.18,attack:.002});}
function bass(freq,start,dur=.5,gain=.2){tone(freq,start,dur,{gain,type:'triangle',attack:.01});tone(freq*2,start,dur*.5,{gain:gain*.3});}
function sparkle(freq,start,count=4,gain=.06){for(let i=0;i<count;i++)tone(freq*(1+i*.5),start+i*.045,.28,{gain:gain*(1-i*.15),type:'triangle'});}
const PENTA=[0,2,4,7,9],note=s=>523.25*Math.pow(2,s/12),deg=i=>note(PENTA[((i%5)+5)%5]+12*Math.floor(i/5));
const MOTIFS=[[0,2],[0,3],[1,3],[0,2,4],[2,4],[0,1,3],[3,1,4],[0,2,3,5],[4,2,5],[0,4]];
const FLOURISH=[[0,2,4,5],[5,4,2,5,7],[0,2,4,5,7,9],[4,5,7,5,7,9,10]];
const streakTier=combo=>{const b=Math.floor(Math.max(0,combo)/5);return b<=4?b:[3,2,1,2,3,4][(b-5)%6];};
const fx={
 /** Rätt svar. n = antal rätt i rad. Varje rätt i rad får en egen liten melodi och ljudet växer med sviten. */
 correct(n=1){
  const combo=Math.max(0,Math.floor(n)-1),tier=streakTier(combo),root=(combo%5)+tier,motif=MOTIFS[(combo*3+tier)%MOTIFS.length],step=tier>=2?.07:.085;
  motif.forEach((d,i)=>{const last=i===motif.length-1,t=i*step;mallet(deg(root+d),t,last?.6:.4,.3);
   if(tier>=1&&last)bell(deg(root+d+5),t+.02,.9,.09);if(tier>=2)mallet(deg(root+d-2),t,last?.5:.32,.14);});
  const end=(motif.length-1)*step;if(tier>=3)bass(deg(root-10),0,.55,.2);
  sparkle(deg(root+motif.at(-1)+10),end+.04,2+Math.min(tier,3),.04);
  if(combo>0&&(combo+1)%5===0){const run=FLOURISH[Math.min(tier,FLOURISH.length-1)];run.forEach((d,i)=>mallet(deg(root+d),end+.16+i*.06,.45,.2));
   const top=end+.16+run.length*.06;[0,2,4].forEach(d=>bell(deg(root+d+5),top,1.2,.08));bass(deg(root-10),top,.9,.18);sparkle(deg(root+12),top+.05,5,.06);}
 },
 /** Fel svar: mjukt, dovt och kort, så att det inte känns som ett straff. */
 wrong(){tone(233,0,.2,{type:'triangle',gain:.32,slideTo:196});tone(155,.13,.34,{type:'triangle',gain:.3,slideTo:123});noise(0,.07,{from:300,gain:.12,type:'lowpass'});},
 /** Passet är klart: tre klockor uppåt med en baston under den sista. */
 done(){[7,12,16].forEach((s,i)=>bell(note(s),i*.22,1.1,.11));bass(note(-12),.44,1,.18);sparkle(note(24),.5,5,.05);}
};

// ---------- Vyer ----------
// #ova startvyn · #ova/valj brott · #ova/typer frågetyper · #ova/lar inlärning · #ova/pass frågor · #ova/rep repetition · #ova/lista brott i repetitionen · #ova/tvang
let H=null,app=null,sel=new Set(),open=new Set(),mode=read('len',{10:'kort',20:'normal',0:'allt'}[read('size',20)]||'normal'),S=null,sok='';
let typer=new Set(read('typer',ALLA_TYPER).filter(t=>ALLA_TYPER.includes(t))),lara=read('lara',true);if(!typer.size)typer=new Set(ALLA_TYPER);
const LAR_GRUPP=3;
const esc=s=>H.esc(s);
/** Lagrum bryts aldrig mellan siffran och tecknet. */
const txt=s=>esc(String(s).replace(/(\d+ ?[a-z]?) (kap\.|§§?)/g,'$1\u00a0$2').replace(/(kap\.) (\d)/g,'$1\u00a0$2').replace(/\b(s\.|st\.|p\.) (\d)/g,'$1\u00a0$2'));
const stats=()=>read('stats',{});
const tailRef=c=>String(c.shortRef||'').slice(G.lawKey(c).length).trim();
const types=()=>ALLA_TYPER.filter(t=>typer.has(t));
const fixedRnd=()=>{let x=7;return()=>(x=(x*16807)%2147483647)/2147483647;};
const count=ids=>ids.length?buildSession(ids,mode,{},fixedRnd(),Date.now(),types()).length:0;
const chosen=()=>[...sel].filter(id=>D.sets[id]&&byId[id]);
const allIds=()=>tree().flatMap(t=>t.crimes.map(c=>c.id));
const setAll=cs=>'<div class="ova26-set"><button type="button" data-ova-set="'+esc(cs.map(c=>c.id).join(','))+'" data-on="0">Ta bort alla</button><button type="button" data-ova-set="'+esc(cs.map(c=>c.id).join(','))+'" data-on="1">Markera alla</button></div>';
const SPEAKER=on=>'<svg class="ic" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(on?'<path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>':'<path d="M16 9.5l5 5"/><path d="M21 9.5l-5 5"/>')+'</svg>';
function box(cs){const on=cs.filter(c=>sel.has(c.id)).length;return on===0?'':on===cs.length?'on':'part';}
const check=(state,attr,text,cls='')=>'<button type="button" class="ova26-check '+cls+' '+state+'" '+attr+' role="'+(cls?'radio':'checkbox')+'" aria-checked="'+(state==='on'?'true':state==='part'?'mixed':'false')+'" aria-label="'+esc(text)+'">'+(state==='on'?H.ic('check','sm'):state==='part'?'<i></i>':'')+'</button>';
const crimeRow=c=>'<div class="ova26-row leaf">'+check(sel.has(c.id)?'on':'','data-ova-pick="'+esc(c.id)+'"','Välj '+c.title)+'<button type="button" class="ova26-name" data-ova-pick="'+esc(c.id)+'"><b>'+esc(c.title)+'</b><small>'+esc(tailRef(c))+' · '+D.sets[c.id].length+' frågor</small></button></div>';
const back=(to,text)=>'<div class="detail-header"><button type="button" class="back-button" data-ova-go="'+to+'">'+H.ic('arrow-left')+' '+text+'</button></div>';
const nBrott=n=>n+' brott';
const lenBtns=()=>Object.entries({kort:'Kort',normal:'Normal',allt:'Allt'}).map(([x,l])=>'<button type="button" class="filter '+(mode===x?'active':'')+'" data-ova-size="'+x+'" aria-pressed="'+(mode===x)+'">'+l+'</button>').join('');
const dagar=(t,now=Date.now())=>{const d=Math.round((dagSlut(t)-dagSlut(now))/DAG);return d<=0?'i dag':d===1?'i morgon':'om '+d+' dagar';};
const larState=()=>{const l=read('lar',null);return l&&Array.isArray(l.ids)&&l.ids.length&&l.i<l.ids.length&&l.ids.every(id=>byId[id]&&D.sets[id])?l:null;};

/** Startvyn: lära in och öva, repetera eller öva tvångsmedel. */
function homeView(){
 const act=rep.active().length,due=rep.due().length,L=larState(),flags=read('flags',[]);
 const val=(attr,ic,b,small,cls='')=>'<button type="button" class="'+cls+'" '+attr+'>'+H.ic(ic)+'<span><b>'+b+'</b><small>'+small+'</small></span>'+H.ic('chevron-right','sm')+'</button>';
 const next=rep.next();
 return '<main class="page ova26">'+back('#lagar','Lagar')+'<h1 class="lag25-title">Lär dig brotten</h1><p class="lag25-sub">Lär in nya brott, öva på dem och repetera det du redan kan.</p><div class="ova30-val">'+
  (L?val('data-ova-lar-fort','book-open','Fortsätt inlärningen','Brott '+(L.i+1)+' av '+L.ids.length+': '+esc(title(L.ids[L.i]))+'.','fort'):'')+
  val('data-ova-nytt','layers','Lär dig och öva','Välj brott och frågetyper. '+Object.keys(D.sets).length+' brott har frågor.')+
  val('data-ova-go="#ova/rep"','clock','Repetera på brotten',act?(due?nBrott(due)+' att repetera nu, av '+act+' i repetitionen.':nBrott(act)+' i repetitionen. Nästa: '+esc(title(next[0]))+' '+dagar(next[1])+'.'):'Brott du har övat på hamnar här, så att du kan hålla dem vid liv.')+
  (tvangAll().length?val('data-ova-go="#ova/tvang"','shield-check','Öva tvångsmedel',tvangAll().length+' frågor om rättegångsbalken 23–28 kap., många som situationer ur JO-beslut.'):'')+'</div>'+
  '<p class="ova26-note">Frågorna är kontrollerade mot lagtext, förarbeten och praxis den '+esc(D.checked)+'.</p>'+
  (flags.length?'<div class="ova26-flags"><b>'+flags.length+(flags.length===1?' flaggad fråga':' flaggade frågor')+'</b><button type="button" data-ova-copy>Kopiera listan</button><button type="button" data-ova-clear>Töm</button></div>':'')+'</main>';
}
/** Steg 1: brotten. Ingenting är valt från början. */
function picker(){
 const T=tree(),ids=chosen(),tot=T.reduce((n,t)=>n+t.crimes.length,0);
 const rows=T.map(t=>{const l=t.law,key='l:'+l.id,isOpen=open.has(key);
  const inner=t.chapters.length?t.chapters.map(ch=>{const k=key+'/'+ch.n,o=open.has(k);
   return '<div class="ova26-row sub">'+check(box(ch.crimes),'data-ova-all="'+esc(ch.crimes.map(c=>c.id).join(','))+'"','Välj hela '+ch.n+' kap.')+'<button type="button" class="ova26-name" data-ova-toggle="'+esc(k)+'" aria-expanded="'+o+'"><b>'+esc(ch.n+' kap. '+ch.head)+'</b><small>'+nBrott(ch.crimes.length)+'</small></button>'+H.ic(o?'chevron-down':'chevron-right','sm')+'</div>'+(o?'<div class="ova26-leaves">'+setAll(ch.crimes)+ch.crimes.map(crimeRow).join('')+'</div>':'');}).join('')
   :'<div class="ova26-leaves">'+setAll(t.crimes)+t.crimes.map(crimeRow).join('')+'</div>';
  return '<div class="ova26-law"><div class="ova26-row">'+check(box(t.crimes),'data-ova-all="'+esc(t.crimes.map(c=>c.id).join(','))+'"','Välj hela '+l.title)+'<button type="button" class="ova26-name" data-ova-toggle="'+esc(key)+'" aria-expanded="'+isOpen+'"><b>'+esc(l.title)+'</b><small>'+nBrott(t.crimes.length)+' med frågor</small></button>'+H.ic(isOpen?'chevron-down':'chevron-right','sm')+'</div>'+(isOpen?(t.chapters.length?setAll(t.crimes):'')+inner:'')+'</div>';}).join('');
 return '<main class="page ova26">'+back('#ova','Lär dig brotten')+
  '<h1 class="lag25-title">Välj brott</h1><p class="lag25-sub">Bocka i hela lagar, kapitel eller enskilda brott. Tryck på namnet för att öppna en rad.</p>'+
  '<div class="ova30-alla"><button type="button" data-ova-alla="1" '+(ids.length===tot?'disabled':'')+'>Markera alla</button><button type="button" data-ova-alla="0" '+(ids.length?'':'disabled')+'>Ta bort alla</button></div>'+
  '<div class="ova26-tree">'+rows+'</div></main><div class="ova26-bar"><div class="ova26-len"><span>'+(ids.length?nBrott(ids.length)+' valda':'Inget valt')+'</span></div>'+
  '<button type="button" class="ova26-start" data-ova-go="#ova/typer" '+(ids.length?'':'disabled')+'>Fortsätt</button></div>';
}
/** Steg 2: frågetyperna, passets längd och om brotten ska läras in först. */
function typView(){
 const ids=chosen(),n=count(ids),per={};ids.forEach(id=>questionsFor(id).forEach(q=>{const g=grupp(q.t);per[g]=(per[g]||0)+1;}));
 const row=(state,attr,b,small,cls)=>'<div class="ova26-row">'+check(state,attr,b,cls)+'<button type="button" class="ova26-name" '+attr+'><b>'+b+'</b><small>'+small+'</small></button></div>';
 return '<main class="page ova26">'+back('#ova/valj','Välj brott')+'<h1 class="lag25-title">Välj övning</h1><p class="lag25-sub">'+nBrott(ids.length)+' valda.</p>'+
  '<h2 class="ova30-grupp">Hur vill du börja?</h2><div class="ova30-box" role="radiogroup" aria-label="Hur vill du börja?">'+
  row(lara?'on':'','data-ova-lara="1"','Lär in brotten först','Straffskala, lagtext, rekvisit, åtal och häktning, ett steg i taget. Frågor efter vart tredje brott.','radio')+
  row(lara?'':'on','data-ova-lara="0"','Bara öva','Gå direkt till frågorna.','radio')+'</div>'+
  '<h2 class="ova30-grupp">Frågetyper</h2><div class="ova30-alla" style="margin:0 0 10px"><button type="button" data-ova-typalla="1" '+(typer.size===TYPER.length?'disabled':'')+'>Markera alla</button><button type="button" data-ova-typalla="0" '+(typer.size?'':'disabled')+'>Ta bort alla</button></div><div class="ova30-box">'+
  TYPER.map(t=>row(typer.has(t[0])?'on':'','data-ova-typ="'+t[0]+'"',t[1],t[2]+(per[t[0]]?' '+per[t[0]]+(per[t[0]]===1?' fråga.':' frågor.'):' Inga frågor för de valda brotten.'))).join('')+'</div>'+
  (typer.has('straff')&&(typer.has('typ')||typer.has('rekv'))?'<p class="ova26-note">I ett blandat pass kommer högst en fråga om straffskalan och en om åtal per tjugo frågor.</p>':'')+
  '</main><div class="ova26-bar"><div class="ova26-len" role="group" aria-label="Passets längd">'+lenBtns()+'<span>'+(n?n+(n===1?' fråga':' frågor'):typer.size?'Inga frågor':'Ingen typ vald')+'</span></div>'+
  '<button type="button" class="ova26-start" data-ova-start '+(n?'':'disabled')+'>'+(lara?'Börja lära in':'Starta övning')+'</button></div>';
}
function tvangView(){
 return '<main class="page ova26">'+back('#ova','Lär dig brotten')+'<h1 class="lag25-title">Öva tvångsmedel</h1><p class="lag25-sub">'+tvangAll().length+' frågor om rättegångsbalken 23–28 kap. De hör inte till något visst brott.</p></main>'+
  '<div class="ova26-bar"><div class="ova26-len" role="group" aria-label="Passets längd">'+lenBtns()+'<span>'+Math.min(TVANG_LEN[mode]||20,tvangAll().length)+' frågor</span></div><button type="button" class="ova26-start" data-ova-tvang>Starta övning</button></div>';
}
/** Inlärningen: fyra steg per brott. Allt innehåll ritas av brottskortets egna funktioner (BK_KORT30), aldrig av egna kopior. */
const STEG=['Brott och straffskala','Lagtext','Rekvisit och typexempel','Åtal och häktning'];
const oppen=h=>h.replace('<details class="accordion"','<details open class="accordion"').replace('<summary>','<summary tabindex="-1">');
function stegHtml(c,i){
 const K=window.BK_KORT30,d=K.delar(c);
 if(i===0)return d.rubrik+d.straff;
 if(i===1)return d.rubrik+'<section class="detail-body"><div class="accordions">'+oppen(d.lagtext)+'</div></section>';
 if(i===2)return d.rubrik+'<section class="detail-body"><div class="accordions">'+oppen(d.rekvisit)+'</div></section>';
 const a=K.atal(c),h=K.haktning(c);
 return d.rubrik+d.status+'<h2 class="ova30-h">Åtal: '+esc(a.title)+'</h2><div class="sheet-copy">'+a.body+'</div><p class="ova30-ref">'+esc(a.ref)+'</p><h2 class="ova30-h">Häktning</h2><div class="sheet-copy">'+h.body+'</div><p class="ova30-ref">'+esc(h.ref)+'</p>';
}
function larView(){
 const L=larState(),c=byId[L.ids[L.i]],last=L.steg===STEG.length-1,slut=(L.i+1)%LAR_GRUPP===0||L.i+1===L.ids.length;
 return '<header class="ova26-top"><button type="button" class="icon-button" data-ova-go="#ova" aria-label="Avsluta inlärningen">'+H.ic('x')+'</button><div class="ova26-progress" role="progressbar" aria-valuemin="0" aria-valuemax="'+L.ids.length+'" aria-valuenow="'+L.i+'"><i style="width:'+Math.round((L.i+L.steg/STEG.length)/L.ids.length*100)+'%"></i></div><span>'+(L.i+1)+'/'+L.ids.length+'</span></header>'+
  '<main class="page ova26 ova30-lar"><div class="ova30-steg"><span aria-hidden="true">'+STEG.map((_,i)=>'<i class="'+(i<=L.steg?'on':'')+'"></i>').join('')+'</span>Steg '+(L.steg+1)+' av '+STEG.length+' · '+STEG[L.steg]+'</div>'+stegHtml(c,L.steg)+'</main>'+
  '<div class="ova26-bar"><div class="rad">'+(L.steg||L.i%LAR_GRUPP?'<button type="button" class="ova26-start ghost" data-ova-lar-bak aria-label="Föregående">'+H.ic('arrow-left')+'</button>':'')+'<button type="button" class="ova26-start" data-ova-lar-nasta>'+(!last?'Nästa':slut?'Öva på brotten':'Nästa brott')+'</button></div>'+
  (L.steg===0?'<button type="button" class="ova30-kan" data-ova-lar-kan>Jag kan redan det här brottet</button>':'')+'</div>';
}
function larOva(L){// frågor på gruppens brott
 const from=L.i-(L.i%LAR_GRUPP),ids=L.ids.slice(from,L.i+1);
 start(buildSession(ids,mode,stats(),Math.random,Date.now(),L.typer||types()),{lar:{next:L.i+1,tot:L.ids.length}});
}
function larNasta(kan){
 const L=larState();if(!L)return;
 if(!kan&&L.steg<STEG.length-1)L.steg++;
 else if((L.i+1)%LAR_GRUPP===0||L.i+1===L.ids.length){L.steg=STEG.length-1;write('lar',L);larOva(L);return;}
 else{L.i++;L.steg=0;}
 write('lar',L);render();top0();
}
function larBak(){const L=larState();if(!L)return;if(L.steg)L.steg--;else if(L.i){L.i--;L.steg=STEG.length-1;}write('lar',L);render();top0();}
const top0=()=>{const m=app.querySelector('main');if(m)m.scrollTop=0;};
/** Repetera på brotten: vad som ska repeteras, och brotten som ingår. */
function repView(){
 const act=rep.active(),due=rep.due(),next=rep.next(),old=ovadeForut();
 const n=Math.min(due.length,REP_BROTT);
 return '<main class="page ova26">'+back('#ova','Lär dig brotten')+'<h1 class="lag25-title">Repetera på brotten</h1><p class="lag25-sub">Ett brott kommer tillbaka när det är dags att repetera det. Ju bättre det sitter, desto längre dröjer det. Du repeterar när du vill.</p>'+
  (!act.length?'<div class="ova30-not">Inga brott i repetitionen ännu. De läggs till när du har gjort klart ett pass, och du kan också lägga till dem själv.</div>':
   '<div class="ova30-not"><b>'+(due.length?nBrott(due.length)+' att repetera nu':'Inget att repetera nu')+'</b><br>'+(due.length?(due.length>n?'Passet tar de '+n+' som har väntat längst.':'Passet tar två frågor per brott.'):esc(title(next[0]))+' kommer '+dagar(next[1])+'. Du kan öva på de svagaste i förväg.')+'</div>')+
  (old.length?'<div class="ova30-not">Du har övat på '+nBrott(old.length)+' tidigare som inte ligger i repetitionen.<button type="button" class="ova30-liten" data-ova-rep-gamla>Lägg till dem</button></div>':'')+
  '<div class="ova30-val"><button type="button" data-ova-go="#ova/lista">'+H.ic('list')+'<span><b>Brott i repetitionen</b><small>'+(act.length?nBrott(act.length)+'. ':'')+'Lägg till eller ta bort.</small></span>'+H.ic('chevron-right','sm')+'</button></div></main>'+
  (act.length?'<div class="ova26-bar"><button type="button" class="ova26-start" data-ova-rep-start="'+(due.length?'due':'svag')+'">'+(due.length?'Repetera '+nBrott(n):'Repetera i förväg')+'</button></div>':'');
}
/** Brott som har övats i en tidigare version och som aldrig har legat i repetitionen. Listan skrivs en gång, vid första starten av 3.0. */
const ovadeForut=()=>{const r=rep.all();return read('gamla',[]).filter(id=>D.sets[id]&&byId[id]&&!r[id]);};
function listaView(){
 const r=rep.all(),act=rep.active().sort((a,b)=>r[a].c.due-r[b].c.due),q=sok.trim().toLocaleLowerCase('sv');
 const hits=q?allIds().filter(id=>!r[id]?.on&&(title(id)+' '+byId[id].shortRef).toLocaleLowerCase('sv').includes(q)).slice(0,30):[];
 const row=(id,small,attr,t)=>'<div class="ova26-row" style="padding-left:16px"><button type="button" class="ova26-name" data-open="'+esc(id)+'"><b>'+esc(title(id))+'</b><small>'+esc(byId[id].shortRef)+small+'</small></button><button type="button" class="ova30-liten" '+attr+'="'+esc(id)+'" aria-label="'+t+': '+esc(title(id))+'">'+t+'</button></div>';
 return '<main class="page ova26">'+back('#ova/rep','Repetera på brotten')+'<h1 class="lag25-title">Brott i repetitionen</h1><p class="lag25-sub">'+(act.length?nBrott(act.length)+'. Ett brott du tar bort behåller sitt schema om du lägger till det igen.':'Sök efter ett brott för att lägga till det.')+'</p>'+
  '<div class="search-box" style="margin-top:16px">'+H.ic('search')+'<input id="ova30-sok" type="search" value="'+esc(sok)+'" placeholder="Lägg till ett brott" autocomplete="off" aria-label="Sök brott att lägga till"></div><div id="ova30-hits">'+
  (q?'<h2 class="ova30-grupp">Lägg till</h2>'+(hits.length?'<div class="ova30-box">'+hits.map(id=>row(id,'','data-ova-rep-add','Lägg till')).join('')+'</div>':'<p class="ova26-note">Inga fler brott stämmer med sökningen.</p>'):'')+'</div>'+
  (act.length?'<h2 class="ova30-grupp">I repetitionen</h2><div class="ova30-box">'+act.map(id=>row(id,' · '+dagar(r[id].c.due),'data-ova-rep-ta','Ta bort')).join('')+'</div>':'')+'</main>';
}
/** Knappen längst ner på brottskortet. */
const kortKnapp=c=>!D.sets[c.id]?'':'<button type="button" class="ova30-kort" data-ova-kort="'+esc(c.id)+'">'+H.ic(rep.has(c.id)?'check-circle':'clock')+'<span>'+(rep.has(c.id)?'Ligger i repetitionen. Tryck för att ta bort.':'Lägg till i repetitionen')+'</span></button>';

/** En fråga med m:1 är en flervalsfråga: varje alternativ har ett tredje fält som säger om det stämmer, och alla rätta ska markeras. */
const optsOf=q=>shuffle(q.a.map((a,i)=>({text:label(a[0]),why:a[1],ok:q.m?!!a[2]:i===0})));
const rightText=q=>q.m?q.a.filter(a=>a[2]).map(a=>label(a[0])).join('; '):label(q.a[0][0]);
function start(qs,opt={}){
 S={qs:qs.map(q=>({q,opts:optsOf(q)})),n:qs.length,i:0,chosen:null,marks:new Set(),all:false,right:0,streak:0,missed:[],res:{},ny:[],...opt};
 if(location.hash!=='#ova/pass')location.hash='#ova/pass';else render();
}
function sessionView(){
 const x=S.qs[S.i],q=x.q,c=byId[q.crime],done=S.chosen!==null,multi=!!q.m;
 const good=done&&(multi?x.opts.every((o,i)=>o.ok===S.marks.has(i)):x.opts[S.chosen].ok);
 // Förklaringen ligger i samma ruta som sitt alternativ. I en vanlig fråga visas den först för det valda och det rätta.
 const opts=x.opts.map((o,i)=>{const on=multi?S.marks.has(i):i===S.chosen,cls=!done?(on?'sel':''):o.ok?(multi&&!on?'ok miss':'ok'):on?'bad':'dim';
  const tag=!done?'':multi?(o.ok?(on?'Stämmer':'Stämmer. Du missade den här.'):on?'Stämmer inte. Du markerade den.':'Stämmer inte'):o.ok?(on?'':'Rätt svar'):on?'Ditt svar':'';
  const why=done&&(multi||o.ok||on||S.all)?'<span class="ova26-why">'+txt(o.why)+'</span>':'';
  return '<button type="button" class="ova26-opt '+(multi?'multi ':'')+cls+'" data-ova-answer="'+i+'"'+(multi?' role="checkbox" aria-checked="'+on+'"':'')+(done?' aria-disabled="true"':'')+'>'+(multi?'<i class="box">'+(on?H.ic(done&&!o.ok?'x':'check','sm'):'')+'</i>':'')+'<span>'+txt(o.text)+(tag?'<span class="tag">'+tag+'</span>':'')+why+'</span>'+(done&&!multi?(o.ok?H.ic('check-circle'):on?H.ic('x'):''):'')+'</button>';}).join('');
 const nOk=x.opts.filter(o=>o.ok).length,hit=multi?x.opts.filter((o,i)=>o.ok&&S.marks.has(i)).length:0,extra=multi?x.opts.filter((o,i)=>!o.ok&&S.marks.has(i)).length:0;
 const fb=!done?'':'<div class="ova26-fb '+(good?'ok':'bad')+'" role="status"><h3>'+H.ic(good?'check-circle':'x')+(good?'Rätt':'Fel')+'</h3><p>'+(good?'':multi?'Du hittade '+hit+' av '+nOk+' som stämmer'+(extra?', och '+extra+' som inte stämmer':'')+'.':'Frågan kommer tillbaka i slutet.')+'</p></div>';
 const after=!done?'':(q.s?'<p class="ova26-src">'+(SRC[q.k]?SRC[q.k]+'. ':'')+'Källa: '+txt(q.s)+'</p>':'')+'<div class="ova26-after">'+(S.all||multi?'':'<button type="button" data-ova-allwhy>Visa alla förklaringar</button>')+'<button type="button" data-ova-flag="'+esc(q.id)+'">'+(read('flags',[]).some(f=>f.id===q.id)?'Flaggad':'Flagga frågan')+'</button></div>';
 const last=S.i+1>=S.qs.length;
 return '<header class="ova26-top"><button type="button" class="icon-button" data-ova-go="#ova" aria-label="Avsluta övningen">'+H.ic('x')+'</button><div class="ova26-progress" role="progressbar" aria-valuemin="0" aria-valuemax="'+S.qs.length+'" aria-valuenow="'+(S.i+(done?1:0))+'"><i style="width:'+Math.round((S.i+(done?1:0))/S.qs.length*100)+'%"></i></div><span>'+(S.i+1)+'/'+S.qs.length+'</span>'+
  '<button type="button" class="icon-button" data-ova-sound aria-pressed="'+soundOn()+'" aria-label="Ljud">'+SPEAKER(soundOn())+'</button></header><main class="page ova26 pass">'+
  '<div class="ova26-card"><div class="kicker">'+(x.again?'Igen · ':'')+esc(KIND[q.t]||'Fråga')+(q.t==='typ'||q.t==='grans'?'':' · '+esc(c?c.title:q.g||'Tvångsmedel'))+'</div><h2>'+txt(q.q)+'</h2>'+(multi?'<p class="ova26-hint">Flera alternativ kan stämma. Markera alla som stämmer.</p>':'')+'<div class="ova26-opts">'+opts+'</div>'+after+'</div></main>'+
  (done?'<div class="ova26-bar">'+fb+'<button type="button" class="ova26-start" data-ova-next>'+(!last?'Nästa':'Visa resultat')+'</button></div>'
   :multi?'<div class="ova26-bar"><button type="button" class="ova26-start" data-ova-submit '+(S.marks.size?'':'disabled')+'>Svara</button></div>':'');
}
function resultView(){
 const n=S.n,all=S.right===n,l=S.lar,mer=l&&l.next<l.tot;
 return '<main class="page ova26 result"><div class="ova26-score'+(all?' all':'')+'"><strong>'+S.right+' av '+n+'</strong><span>'+(all?'Alla rätt':S.right/n>=.8?'Bra jobbat':'Fortsätt öva')+'</span></div>'+
  (S.ny.length?'<div class="ova30-not">'+(S.ny.length===1?esc(title(S.ny[0]))+' ligger nu i repetitionen.':nBrott(S.ny.length)+' ligger nu i repetitionen.')+'<button type="button" class="ova30-liten" data-ova-go="#ova/lista">Ändra</button></div>':'')+
  (S.missed.length?'<div class="section-heading"><h2>Att repetera</h2><span>'+S.missed.length+'</span></div><div class="ova26-missed">'+S.missed.map(q=>'<div><b>'+esc(qTitle(q))+'</b><p>'+txt(q.q)+'</p><p class="ans">'+txt(rightText(q))+'.'+(q.m?'':' '+txt(q.a[0][1]))+'</p></div>').join('')+'</div>':'')+
  '</main><div class="ova26-bar">'+(S.missed.length?'<button type="button" class="ova26-start ghost" data-ova-retry>Öva på de jag missade</button>':'')+
  (mer?'<button type="button" class="ova26-start" data-ova-lar-fort>Fortsätt med nästa brott</button>':'<button type="button" class="ova26-start" data-ova-go="'+(S.rep?'#ova/rep':'#ova')+'">Klar</button>')+'</div>';
}
function render(){
 if(!app)return;
 const h=location.hash,v=h.slice(5);
 if((v==='pass'&&!S)||(v==='typer'&&!chosen().length)||(v==='lar'&&!larState())){location.replace('#ova');return;}
 app.className='app-shell nav-layout ova26-shell';
 app.innerHTML=v==='valj'?picker():v==='typer'?typView():v==='lar'?larView():v==='rep'?repView():v==='lista'?listaView():v==='tvang'?tvangView():v==='pass'?(S.i>=S.qs.length?resultView():sessionView()):homeView();
}
/** Ett fel svar gör att frågan kommer tillbaka sist i passet, tills den har besvarats rätt. Resultatet räknar första försöket. */
function answer(i){
 const x=S.qs[S.i];if(S.chosen!==null)return;
 const m=app.querySelector('main'),y=m.scrollTop,keep=()=>{render();app.querySelector('main').scrollTop=y;};
 if(x.q.m&&i!==-1){S.marks.has(i)?S.marks.delete(i):S.marks.add(i);keep();return;}
 if(x.q.m&&!S.marks.size)return;
 S.chosen=x.q.m?-1:i;const ok=x.q.m?x.opts.every((o,k)=>o.ok===S.marks.has(k)):x.opts[i].ok,st=stats(),s=st[x.q.id]||[0,0,0,0];
 unlock();
 if(ok){S.streak++;if(!x.again){S.right++;s[0]++;s[2]=1;}fx.correct(S.streak);}
 else{S.streak=0;if(!x.again){s[1]++;s[2]=0;S.missed.push(x.q);}S.qs.push({q:x.q,opts:optsOf(x.q),again:true});fx.wrong();}
 if(!x.again){s[3]=Date.now();st[x.q.id]=s;write('stats',st);brottSvar(x.q,ok);}
 keep();
 const el=app.querySelector(ok?'.ova26-opt.ok':'.ova26-opt.bad,.ova26-opt.miss');if(el){el.classList.add(ok?'pop':'shake');el.scrollIntoView({block:'nearest',behavior:'smooth'});}
}
/** Räknar första svaret per brott. I ett repetitionspass får brottet sitt betyg när alla dess frågor är besvarade. */
function brottSvar(q,ok){
 const id=q.for||q.crime;if(!D.sets[id])return;
 const r=S.res[id]=S.res[id]||{ok:0,n:0};r.n++;if(ok)r.ok++;
 rep.mark(id,q,ok);
 if(S.rep){const left=S.qs.slice(S.i+1).some(x=>!x.again&&(x.q.for||x.q.crime)===id);if(!left)rep.rate(id,r.ok===r.n?'Good':'Again');}
}
/** Ett helt avslutat pass lägger till sina brott i repetitionen. */
function avsluta(){
 if(!S.rep&&!S.retry)S.ny=rep.finish(S.res);
 if(S.lar){const L=larState();if(L){if(S.lar.next<L.ids.length)write('lar',{...L,i:S.lar.next,steg:0});else write('lar',null);}}
}
function click(e){
 if(e.target.closest('[data-ova-open]')){location.hash='#ova';return;}
 const kk=e.target.closest('[data-ova-kort]');if(kk){const id=kk.dataset.ovaKort;rep.has(id)?rep.remove([id]):rep.add([id]);kk.outerHTML=kortKnapp(byId[id]);return;}
 const t=e.target.closest('button');
 if(!t||!location.hash.startsWith('#ova'))return;
 const d=t.dataset,keep=()=>{const m=app.querySelector('main'),y=m?m.scrollTop:0;render();const n=app.querySelector('main');if(n)n.scrollTop=y;};
 if('ovaGo' in d){if(location.hash==='#ova/pass')S=null;if(d.ovaGo==='#ova/lista')sok='';location.hash=d.ovaGo;}
 else if('ovaNytt' in d){sel=new Set();open=new Set();location.hash='#ova/valj';}
 else if('ovaPick' in d){sel.has(d.ovaPick)?sel.delete(d.ovaPick):sel.add(d.ovaPick);keep();}
 else if('ovaAll' in d){const ids=d.ovaAll.split(','),all=ids.every(id=>sel.has(id));ids.forEach(id=>all?sel.delete(id):sel.add(id));keep();}
 else if('ovaSet' in d){d.ovaSet.split(',').forEach(id=>d.on==='1'?sel.add(id):sel.delete(id));keep();}
 else if('ovaAlla' in d){sel=new Set(d.ovaAlla==='1'?allIds():[]);keep();}
 else if('ovaToggle' in d){open.has(d.ovaToggle)?open.delete(d.ovaToggle):open.add(d.ovaToggle);keep();}
 else if('ovaSize' in d){mode=d.ovaSize;write('len',mode);keep();}
 else if('ovaTyp' in d){typer.has(d.ovaTyp)?typer.delete(d.ovaTyp):typer.add(d.ovaTyp);write('typer',types());keep();}
 else if('ovaTypalla' in d){typer=new Set(d.ovaTypalla==='1'?ALLA_TYPER:[]);write('typer',types());keep();}
 else if('ovaLara' in d){lara=d.ovaLara==='1';write('lara',lara);keep();}
 else if('ovaStart' in d){unlock();const order=allIds(),ids=chosen().sort((a,b)=>order.indexOf(a)-order.indexOf(b));if(!ids.length)return;
  if(lara){write('lar',{ids,i:0,steg:0,typer:types()});location.hash='#ova/lar';}else start(buildSession(ids,mode,stats(),Math.random,Date.now(),types()));}
 else if('ovaTvang' in d){unlock();start(buildTvang(mode,stats()));}
 else if('ovaLarFort' in d){S=null;location.hash='#ova/lar';}
 else if('ovaLarNasta' in d){unlock();larNasta(false);}
 else if('ovaLarKan' in d){unlock();larNasta(true);}
 else if('ovaLarBak' in d)larBak();
 else if('ovaRepStart' in d){unlock();const ids=d.ovaRepStart==='due'?rep.due():rep.weakest(REP_BROTT);if(ids.length)start(buildRep(ids,stats()),{rep:true});}
 else if('ovaRepGamla' in d){rep.add(ovadeForut());keep();}
 else if('ovaRepAdd' in d){rep.add([d.ovaRepAdd]);keep();}
 else if('ovaRepTa' in d){rep.remove([d.ovaRepTa]);keep();}
 else if('ovaAnswer' in d)answer(+d.ovaAnswer);
 else if('ovaSubmit' in d)answer(-1);
 else if('ovaNext' in d){S.i++;S.chosen=null;S.marks=new Set();S.all=false;if(S.i>=S.qs.length)avsluta();render();top0();if(S.i>=S.qs.length){unlock();fx.done();if(S.right===S.n)app.querySelector('.ova26-score')?.classList.add('burst');}}
 else if('ovaAllwhy' in d){S.all=true;keep();}
 else if('ovaFlag' in d){const f=read('flags',[]),q=S.qs[S.i].q,at=f.findIndex(x=>x.id===q.id);at>=0?f.splice(at,1):f.push({id:q.id,q:q.q,brott:qTitle(q)});write('flags',f);keep();}
 else if('ovaSound' in d){write('sound',!soundOn());keep();}
 else if('ovaRetry' in d)start(S.missed.slice(),{retry:true,lar:S.lar});
 else if('ovaCopy' in d){const text=read('flags',[]).map(f=>f.brott+' ['+f.id+']: '+f.q).join('\n');navigator.clipboard?.writeText(text).then(()=>{t.textContent='Kopierat';},()=>{});}
 else if('ovaClear' in d){write('flags',[]);keep();}
}
function input(e){
 if(e.target.id!=='ova30-sok')return;sok=e.target.value;
 const tmp=document.createElement('div');tmp.innerHTML=listaView();app.querySelector('#ova30-hits').innerHTML=tmp.querySelector('#ova30-hits').innerHTML;
}
function init(all,lagar,help,root){
 crimes=all;byId=Object.fromEntries(all.map(c=>[c.id,c]));G=lagar;H=help||H;
 if(read('gamla',null)===null)write('gamla',[...new Set(Object.keys(stats()).map(k=>k.slice(0,k.lastIndexOf(':'))))]);
 if(root&&root!==app){app=root;app.addEventListener('click',click);app.addEventListener('input',input);}
}
/** Knappen till höger om rubriken Viktigast i fliken Lagar. */
const button=()=>Object.keys(D.sets).length?'<button type="button" class="ova26-open" data-ova-open>Lär dig brotten</button>':'';
window.BK_OVNING26={release:'3.0',SRC,TYPER,STEG,init,render,button,kortKnapp,stegHtml,tree,questionsFor,autoQuestions,facit,lanade,buildSession,buildTvang,buildRep,tvangAll,rep,start,hash,fx,KIND,get state(){return S;}};
})();
