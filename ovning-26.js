/* Brottskatalog 2.9 – Lär dig brotten: övningsfrågor per brottsrubricering.
 * Frågorna ligger i ovning-data-26.js (handskrivna, med en förklaring till varje svarsalternativ).
 * Frågor om straffskalan skapas här ur brottskortens egna uppgifter, så att de aldrig kan avvika från kortet.
 * Frågor om tvångsmedel skapas på samma sätt ur brottskortets straffskala och appens tvångsmedelslista (RB 23–28 kap.).
 * Ljudmotorn och ljuden är flyttade från Swechan och Japanskan (src/feedback/fx.ts) och följer samma regler för iPhone. */
(()=>{'use strict';
const D=window.BK_OVNING_DATA26||{sets:{},skipAuto:[],checked:''};
const LS='brottskatalog.ova26.';
const read=(k,f)=>{try{const v=localStorage.getItem(LS+k);return v===null?f:JSON.parse(v);}catch{return f;}};
const write=(k,v)=>{try{localStorage.setItem(LS+k,JSON.stringify(v));}catch{}};
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36);};
const KIND={typ:'Typexempel',grans:'Gränsdragning',straff:'Straffskala',vem:'Ansvar',atal:'Åtal',tvang:'Tvångsmedel',stadie:'Försök och förberedelse',ovrigt:'Kunskap',rekv:'Rekvisit'};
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
/** Två frågor om tvångsmedel, byggda ur kortets straffskala och appens tvångsmedelslista. Bara straffskalans gräns prövas. */
const NEED={f:'kräver att fängelse kan följa på brottet',one:'kräver att fängelse i ett år eller mer kan följa på brottet',four:'kräver ett brott där det lägsta straffet är fängelse i fyra år eller mer',any:'har inget krav på brottets straffskala'};
function tvangQuestions(c){
 const R=window.BK_COERCIVE;if(!R||!fixed(c)||c.stageType||R.unresolvedForCoercion15(c))return [];
 const no=[],ok=[],free=[];
 for(const e of R.entries){if(!NEED[e.scale])continue;const t=R.score(c,e).tone;
  if(e.scale==='any'){if(t==='neutral')free.push(e);else return [];}
  else if(t==='yes')ok.push(e);else if(t==='no')no.push(e);else return [];}
 const seed=parseInt(hash(c.id),36),rot=(a,k)=>a.map((_,i)=>a[(i+seed+k)%a.length]);
 const name=e=>e.title+' ('+e.ref+')',low=c.title.toLocaleLowerCase('sv'),pen=c.penalty.toLocaleLowerCase('sv'),rank={one:0,f:1,four:2};
 const why=(e,stops)=>e.scale==='any'?e.title+' ('+e.ref+') '+NEED.any+'. Övriga villkor i bestämmelsen prövas för sig.'
  :e.title+' ('+e.ref+') '+NEED[e.scale]+'. '+c.title+' har '+pen+', så straffskalan '+(stops?'räcker inte.':'hindrar inte åtgärden. Övriga villkor i bestämmelsen prövas för sig.');
 const out=[],src=e=>e.ref+'; '+c.shortRef;
 const stop=rot(no,0).sort((a,b)=>rank[a.scale]-rank[b.scale])[0],pass=rot(ok,1).sort((a,b)=>rank[a.scale]-rank[b.scale])[0];
 if(stop){const wrong=rot(ok,2).slice(0,2).concat(rot(free,3)).slice(0,3);
  if(wrong.length===3)out.push({t:'tvang',n:2,auto:'tv1',q:'Vilken av åtgärderna är utesluten redan på grund av straffskalan för '+low+' ('+c.shortRef+')?',a:[[name(stop),why(stop,true)]].concat(wrong.map(e=>[name(e),why(e,false)])),s:src(stop)});}
 if(pass&&no.length>=3)out.push({t:'tvang',n:2,auto:'tv2',q:'Vilken av åtgärderna hindras inte av straffskalan för '+low+' ('+c.shortRef+')?',a:[[name(pass),why(pass,false)]].concat(rot(no,4).slice(0,3).map(e=>[name(e),why(e,true)])),s:src(pass)});
 return out;
}
const cache={};
/** Varifrån ett typexempel kommer. Visas efter svaret, så att det syns vad som är praxis och vad som är eget. */
const SRC={p:'Typexempel ur praxis',f:'Typexempel ur förarbetena',e:'Eget typexempel som följer av lagtexten',jo:'Bedömning ur ett JO-beslut'};
function questionsFor(id){
 if(cache[id])return cache[id];
 const c=byId[id];if(!c||!D.sets[id])return [];
 return cache[id]=D.sets[id].concat(autoQuestions(c)).map(q=>({...q,crime:id,id:id+':'+(q.auto?'auto'+q.auto:hash(q.q))}));
}
/** Lagar, kapitel och brott som har frågor, i samma ordning som fliken Lagar. */
function tree(){
 return G.get().list.map(l=>{
  const cs=l.crimes.filter(c=>D.sets[c.id]);if(!cs.length)return null;
  const chapters=l.multi?l.nums.map(n=>({n,head:l.heads[n],crimes:l.chapters[n].filter(c=>D.sets[c.id])})).filter(x=>x.crimes.length):[];
  return {law:l,crimes:cs,chapters};
 }).filter(Boolean);
}
/** Väljer frågor per brott: minst två typexempel och sedan övriga frågor. Frågor om tvångsmedel är få:
 * högst en per fyra valda brott i Normal, inga i Kort, alla i Allt.
 * Inom varje grupp kommer de som senast blev fel först, sedan nya, sedan de som är dags att repetera. Lättast först i passet. */
const PLAN={kort:{typ:2,tvang:0,rest:1},normal:{typ:2,tvang:.25,rest:3},allt:null};
const DAYS=[1,3,7,16,35];
const STRAFF_PER=20;
function buildSession(ids,mode,stats,rnd=Math.random,now=Date.now()){
 const plan=PLAN[mode]===undefined?PLAN.normal:PLAN[mode],pick=[],tv=[],sk=[];
 const prio=q=>{const s=stats[q.id];if(!s)return 1;if(!s[2])return 0;const due=s[3]+DAYS[Math.min(Math.max(s[0],1),DAYS.length)-1]*864e5;return now>=due?2:3+(due-now)/864e5;};
 for(const id of ids){
  const all=questionsFor(id).map(q=>({q,p:prio(q),r:rnd()})).sort((a,b)=>a.p-b.p||a.q.n-b.q.n||a.r-b.r);
  sk.push(...all.filter(x=>x.q.t==='straff'));
  if(!plan){pick.push(...all.filter(x=>x.q.t!=='straff'));continue;}
  const took=new Set(),take=(f,n)=>{for(const x of all){if(n<=0)break;if(!took.has(x)&&f(x.q)){took.add(x);n--;}}};
  take(q=>q.t==='typ',plan.typ);if(plan.rest>1)take(q=>q.t==='rekv',1);take(q=>q.t!=='tvang'&&q.t!=='straff',plan.rest+plan.typ-took.size);
  pick.push(...took);tv.push(...all.filter(x=>x.q.t==='tvang'));
 }
 if(plan&&plan.tvang&&tv.length)pick.push(...tv.sort((a,b)=>a.p-b.p||a.r-b.r).slice(0,Math.max(1,Math.round(ids.length*plan.tvang))));
 // Högst en fråga om straffskalan per tjugo frågor i passet. Tyngdpunkten ligger på rubricering och rekvisit.
 pick.push(...sk.sort((a,b)=>a.p-b.p||a.r-b.r).slice(0,Math.floor(pick.length/(STRAFF_PER-1))));
 return pick.sort((a,b)=>a.q.n-b.q.n||a.r-b.r).map(x=>x.q);
}
/** Öva tvångsmedel: fristående frågor om rättegångsbalken 23–28 kap. och JO-beslut, utan koppling till ett visst brott. */
const TVANG_LEN={kort:10,normal:20,allt:Infinity};
let tvCache=null;
const tvangAll=()=>tvCache||(tvCache=(D.tvang||[]).map(q=>({...q,t:'tvang',crime:'_tvang',id:'tv:'+hash(q.q)})));
function buildTvang(mode,stats,rnd=Math.random,now=Date.now()){
 const prio=q=>{const s=stats[q.id];if(!s)return 1;if(!s[2])return 0;const due=s[3]+DAYS[Math.min(Math.max(s[0],1),DAYS.length)-1]*864e5;return now>=due?2:3+(due-now)/864e5;};
 const all=tvangAll().map(q=>({q,p:prio(q),r:rnd()})).sort((a,b)=>a.p-b.p||a.r-b.r);
 return all.slice(0,TVANG_LEN[mode]||TVANG_LEN.normal).sort((a,b)=>a.q.n-b.q.n||a.r-b.r).map(x=>x.q);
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
let H=null,app=null,sel=new Set(read('sel',[])),open=new Set(),mode=read('len',{10:'kort',20:'normal',0:'allt'}[read('size',20)]||'normal'),S=null;
const esc=s=>H.esc(s);
const stats=()=>read('stats',{});
const tailRef=c=>String(c.shortRef||'').slice(G.lawKey(c).length).trim();
const count=ids=>buildSession(ids,mode,{}).length;
const chosen=()=>[...sel].filter(id=>D.sets[id]&&byId[id]);
const setAll=cs=>'<div class="ova26-set"><button type="button" data-ova-set="'+esc(cs.map(c=>c.id).join(','))+'" data-on="0">Avmarkera alla</button><button type="button" data-ova-set="'+esc(cs.map(c=>c.id).join(','))+'" data-on="1">Markera alla</button></div>';
const SPEAKER=on=>'<svg class="ic" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(on?'<path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>':'<path d="M16 9.5l5 5"/><path d="M21 9.5l-5 5"/>')+'</svg>';
function box(cs){const on=cs.filter(c=>sel.has(c.id)).length;return on===0?'':on===cs.length?'on':'part';}
const check=(state,attr,text)=>'<button type="button" class="ova26-check '+state+'" '+attr+' role="checkbox" aria-checked="'+(state==='on'?'true':state==='part'?'mixed':'false')+'" aria-label="'+esc(text)+'">'+(state==='on'?H.ic('check','sm'):state==='part'?'<i></i>':'')+'</button>';
const crimeRow=c=>'<div class="ova26-row leaf">'+check(sel.has(c.id)?'on':'','data-ova-pick="'+esc(c.id)+'"','Välj '+c.title)+'<button type="button" class="ova26-name" data-ova-pick="'+esc(c.id)+'"><b>'+esc(c.title)+'</b><small>'+esc(tailRef(c))+' · '+questionsFor(c.id).length+' frågor</small></button></div>';
function picker(){
 const T=tree(),ids=chosen(),n=count(ids);
 const rows=T.map(t=>{const l=t.law,key='l:'+l.id,isOpen=open.has(key);
  const inner=t.chapters.length?t.chapters.map(ch=>{const k=key+'/'+ch.n,o=open.has(k);
   return '<div class="ova26-row sub">'+check(box(ch.crimes),'data-ova-all="'+esc(ch.crimes.map(c=>c.id).join(','))+'"','Välj hela '+ch.n+' kap.')+'<button type="button" class="ova26-name" data-ova-toggle="'+esc(k)+'" aria-expanded="'+o+'"><b>'+esc(ch.n+' kap. '+ch.head)+'</b><small>'+ch.crimes.length+' brott</small></button>'+H.ic(o?'chevron-down':'chevron-right','sm')+'</div>'+(o?'<div class="ova26-leaves">'+setAll(ch.crimes)+ch.crimes.map(crimeRow).join('')+'</div>':'');}).join('')
   :'<div class="ova26-leaves">'+setAll(t.crimes)+t.crimes.map(crimeRow).join('')+'</div>';
  return '<div class="ova26-law"><div class="ova26-row">'+check(box(t.crimes),'data-ova-all="'+esc(t.crimes.map(c=>c.id).join(','))+'"','Välj hela '+l.title)+'<button type="button" class="ova26-name" data-ova-toggle="'+esc(key)+'" aria-expanded="'+isOpen+'"><b>'+esc(l.title)+'</b><small>'+t.crimes.length+' brott med frågor</small></button>'+H.ic(isOpen?'chevron-down':'chevron-right','sm')+'</div>'+(isOpen?(t.chapters.length?setAll(t.crimes):'')+inner:'')+'</div>';}).join('');
 const flags=read('flags',[]);
 return '<main class="page ova26"><div class="detail-header"><button type="button" class="back-button" data-ova-go="#lagar">'+H.ic('arrow-left')+' Lagar</button></div>'+
  '<h1 class="lag25-title">Lär dig brotten</h1><p class="lag25-sub">Välj hela lagar, kapitel eller enskilda brott. Bocka i rutan för att välja allt under en rad, eller tryck på namnet för att öppna den.</p>'+
  (tvangAll().length?'<button type="button" class="ova26-tvang" data-ova-tvang><b>Öva tvångsmedel</b><small>'+tvangAll().length+' frågor om rättegångsbalken 23–28 kap., många som situationer ur JO-beslut. Startar direkt med vald längd.</small></button>':'')+
  '<div class="ova26-tree">'+rows+'</div>'+
  '<p class="ova26-note">Frågor finns för de lagar och kapitel som visas här. Frågorna är kontrollerade mot lagtext, förarbeten och praxis den '+esc(D.checked)+'.</p>'+
  (flags.length?'<div class="ova26-flags"><b>'+flags.length+(flags.length===1?' flaggad fråga':' flaggade frågor')+'</b><button type="button" data-ova-copy>Kopiera listan</button><button type="button" data-ova-clear>Töm</button></div>':'')+
  '</main><div class="ova26-bar"><div class="ova26-len" role="group" aria-label="Passets längd">'+Object.entries({kort:'Kort',normal:'Normal',allt:'Allt'}).map(([x,l])=>'<button type="button" class="filter '+(mode===x?'active':'')+'" data-ova-size="'+x+'" aria-pressed="'+(mode===x)+'">'+l+'</button>').join('')+'<span>'+(ids.length?ids.length+' brott · '+n+' frågor':'Inget valt')+'</span></div>'+
  '<button type="button" class="ova26-start" data-ova-go="#ova/las" '+(n?'':'disabled')+'>Fortsätt</button></div>';
}
/** Läs in dig: de valda brottskorten i kort form, före övningen. */
function readView(){
 const ids=chosen(),cards=ids.map(id=>{const c=byId[id],rel=(c.related||[]).map(r=>byId[r]&&byId[r].title).filter(Boolean);
  return '<article class="ova26-read"><div class="kicker">'+esc(c.shortRef)+'</div><h2>'+esc(c.title)+'</h2><p class="pen">'+esc(c.penalty)+'</p>'+
   (c.law?'<h3>Lagtext</h3><p class="law">'+esc(c.law)+'</p>':'')+
   ((c.elements||[]).length?'<h3>Rekvisit</h3><ul>'+c.elements.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
   (rel.length?'<h3>Närliggande brott</h3><p>'+esc(rel.join(', '))+'</p>':'')+
   '<button type="button" data-open="'+esc(c.id)+'">Öppna hela kortet</button></article>';}).join('');
 return '<main class="page ova26"><div class="detail-header"><button type="button" class="back-button" data-ova-go="#ova">'+H.ic('arrow-left')+' Välj brott</button></div>'+
  '<h1 class="lag25-title">Läs in dig</h1><p class="lag25-sub">'+ids.length+' brott. Läs korten och starta när du är redo.</p>'+cards+
  '</main><div class="ova26-bar"><button type="button" class="ova26-start" data-ova-start>Starta övning</button></div>';
}
/** En fråga med m:1 är en flervalsfråga: varje alternativ har ett tredje fält som säger om det stämmer, och alla rätta ska markeras. */
const optsOf=q=>shuffle(q.a.map((a,i)=>({text:label(a[0]),why:a[1],ok:q.m?!!a[2]:i===0})));
const rightText=q=>q.m?q.a.filter(a=>a[2]).map(a=>label(a[0])).join('; '):label(q.a[0][0]);
function start(qs){
 S={qs:qs.map(q=>({q,opts:optsOf(q)})),n:qs.length,i:0,chosen:null,marks:new Set(),all:false,right:0,streak:0,missed:[]};
 if(location.hash!=='#ova/pass')location.hash='#ova/pass';else render();
}
function sessionView(){
 const x=S.qs[S.i],q=x.q,c=byId[q.crime],done=S.chosen!==null,multi=!!q.m;
 const good=done&&(multi?x.opts.every((o,i)=>o.ok===S.marks.has(i)):x.opts[S.chosen].ok),pick=done&&!multi?x.opts[S.chosen]:null,right=x.opts.find(o=>o.ok);
 const opts=x.opts.map((o,i)=>{const on=multi?S.marks.has(i):i===S.chosen,cls=!done?(on?'sel':''):o.ok?(multi&&!on?'ok miss':'ok'):on?'bad':'dim';
  return '<button type="button" class="ova26-opt '+(multi?'multi ':'')+cls+'" data-ova-answer="'+i+'"'+(multi?' role="checkbox" aria-checked="'+on+'"':'')+(done?' aria-disabled="true"':'')+'>'+(multi?'<i class="box">'+(on?H.ic('check','sm'):'')+'</i>':'')+'<span>'+esc(o.text)+'</span>'+(done&&o.ok?H.ic('check-circle'):done&&on?H.ic('x'):'')+'</button>'+
   (done&&(multi||(S.all&&i!==S.chosen&&!o.ok))?'<p class="ova26-why">'+(multi?'<b>'+(o.ok?'Stämmer. ':'Stämmer inte. ')+'</b>':'')+esc(o.why)+'</p>':'');}).join('');
 const fb=!done?'':'<div class="ova26-fb '+(good?'ok':'bad')+'" role="status"><h3>'+(good?'Rätt':'Fel')+'</h3>'+
  (multi?'<p>'+(good?'Du markerade alla som stämmer och inget annat.':'De alternativ som stämmer har en bock. Förklaringen står under varje alternativ.')+'</p>'
   :'<p>'+esc(pick.why)+'</p>'+(pick.ok?'':'<p><b>Rätt svar: '+esc(right.text)+'.</b> '+esc(right.why)+'</p>'))+(q.s?'<small>'+(SRC[q.k]?SRC[q.k]+'. ':'')+'Källa: '+esc(q.s)+'</small>':'')+'</div>'+
  '<div class="ova26-after">'+(S.all||multi?'':'<button type="button" data-ova-allwhy>Visa alla förklaringar</button>')+'<button type="button" data-ova-flag="'+esc(q.id)+'">'+(read('flags',[]).some(f=>f.id===q.id)?'Flaggad':'Flagga frågan')+'</button></div>';
 const last=S.i+1>=S.qs.length;
 return '<header class="ova26-top"><button type="button" class="icon-button" data-ova-go="#ova" aria-label="Avsluta övningen">'+H.ic('x')+'</button><div class="ova26-progress" role="progressbar" aria-valuemin="0" aria-valuemax="'+S.qs.length+'" aria-valuenow="'+(S.i+(done?1:0))+'"><i style="width:'+Math.round((S.i+(done?1:0))/S.qs.length*100)+'%"></i></div><span>'+(S.i+1)+'/'+S.qs.length+'</span>'+
  '<button type="button" class="icon-button" data-ova-sound aria-pressed="'+soundOn()+'" aria-label="Ljud">'+SPEAKER(soundOn())+'</button></header><main class="page ova26 pass">'+
  '<div class="ova26-card"><div class="kicker">'+(x.again?'Repetition · ':'')+esc(KIND[q.t]||'Fråga')+(q.t==='typ'||q.t==='grans'?'':' · '+esc(c?c.title:q.g))+'</div><h2>'+esc(q.q)+'</h2>'+(multi?'<p class="ova26-hint">Flera alternativ kan stämma. Markera alla som stämmer.</p>':'')+'<div class="ova26-opts">'+opts+'</div>'+fb+'</div></main>'+
  (done?'<div class="ova26-bar"><button type="button" class="ova26-start" data-ova-next>'+(!last?'Nästa':'Visa resultat')+'</button></div>'
   :multi?'<div class="ova26-bar"><button type="button" class="ova26-start" data-ova-submit '+(S.marks.size?'':'disabled')+'>Svara</button></div>':'');
}
function resultView(){
 const n=S.n,all=S.right===n;
 return '<main class="page ova26 result"><div class="ova26-score'+(all?' all':'')+'"><strong>'+S.right+' av '+n+'</strong><span>'+(all?'Alla rätt':S.right/n>=.8?'Bra jobbat':'Fortsätt öva')+'</span></div>'+
  (S.missed.length?'<div class="section-heading"><h2>Att repetera</h2><span>'+S.missed.length+'</span></div><div class="ova26-missed">'+S.missed.map(q=>'<div><b>'+esc(qTitle(q))+'</b><p>'+esc(q.q)+'</p><p class="ans">'+esc(rightText(q))+'.'+(q.m?'':' '+esc(q.a[0][1]))+'</p></div>').join('')+'</div>':'')+
  '</main><div class="ova26-bar">'+(S.missed.length?'<button type="button" class="ova26-start ghost" data-ova-retry>Öva på de jag missade</button>':'')+'<button type="button" class="ova26-start" data-ova-go="#ova">Klar</button></div>';
}
function render(){
 if(!app)return;
 const pass=location.hash==='#ova/pass',las=location.hash==='#ova/las';
 if((pass&&!S)||(las&&!chosen().length)){location.replace('#ova');return;}
 app.className='app-shell nav-layout ova26-shell';
 app.innerHTML=las?readView():!pass?picker():S.i>=S.qs.length?resultView():sessionView();
 if(las&&lasY){const m=app.querySelector('main');if(m)m.scrollTop=lasY;lasY=0;}
}
/** Ett fel svar gör att frågan kommer tillbaka sist i passet, tills den har besvarats rätt. Resultatet räknar första försöket. */
function answer(i){
 const x=S.qs[S.i];if(S.chosen!==null)return;
 if(x.q.m&&i!==-1){S.marks.has(i)?S.marks.delete(i):S.marks.add(i);const m=app.querySelector('main'),y=m.scrollTop;render();app.querySelector('main').scrollTop=y;return;}
 if(x.q.m&&!S.marks.size)return;
 S.chosen=x.q.m?-1:i;const ok=x.q.m?x.opts.every((o,k)=>o.ok===S.marks.has(k)):x.opts[i].ok,st=stats(),s=st[x.q.id]||[0,0,0,0];
 unlock();
 if(ok){S.streak++;if(!x.again){S.right++;s[0]++;s[2]=1;}fx.correct(S.streak);}
 else{S.streak=0;if(!x.again){s[1]++;s[2]=0;S.missed.push(x.q);}S.qs.push({q:x.q,opts:optsOf(x.q),again:true});fx.wrong();}
 if(!x.again){s[3]=Date.now();st[x.q.id]=s;write('stats',st);}
 render();
 const el=app.querySelector(ok?'.ova26-opt.ok':'.ova26-opt.bad,.ova26-opt.miss');if(el)el.classList.add(ok?'pop':'shake');
 if(!x.q.m)app.querySelector('.ova26-fb')?.scrollIntoView({block:'nearest',behavior:'smooth'});
}
let lasY=0;
function click(e){
 if(e.target.closest('[data-ova-open]')){location.hash='#ova';return;}
 if(location.hash==='#ova/las'&&e.target.closest('[data-open]')){lasY=app.querySelector('main')?.scrollTop||0;return;}
 const t=e.target.closest('[data-ova-go],[data-ova-pick],[data-ova-all],[data-ova-toggle],[data-ova-set],[data-ova-size],[data-ova-start],[data-ova-tvang],[data-ova-answer],[data-ova-submit],[data-ova-next],[data-ova-allwhy],[data-ova-flag],[data-ova-sound],[data-ova-retry],[data-ova-copy],[data-ova-clear]');
 if(!t||!location.hash.startsWith('#ova'))return;
 const d=t.dataset,keep=()=>{const m=app.querySelector('main'),y=m?m.scrollTop:0;render();const n=app.querySelector('main');if(n)n.scrollTop=y;};
 if('ovaGo' in d){if(d.ovaGo==='#ova')S=null;location.hash=d.ovaGo;}
 else if('ovaPick' in d){sel.has(d.ovaPick)?sel.delete(d.ovaPick):sel.add(d.ovaPick);write('sel',[...sel]);keep();}
 else if('ovaAll' in d){const ids=d.ovaAll.split(','),all=ids.every(id=>sel.has(id));ids.forEach(id=>all?sel.delete(id):sel.add(id));write('sel',[...sel]);keep();}
 else if('ovaSet' in d){d.ovaSet.split(',').forEach(id=>d.on==='1'?sel.add(id):sel.delete(id));write('sel',[...sel]);keep();}
 else if('ovaToggle' in d){open.has(d.ovaToggle)?open.delete(d.ovaToggle):open.add(d.ovaToggle);keep();}
 else if('ovaSize' in d){mode=d.ovaSize;write('len',mode);keep();}
 else if('ovaStart' in d){unlock();const ids=chosen();if(ids.length)start(buildSession(ids,mode,stats()));}
 else if('ovaTvang' in d){unlock();start(buildTvang(mode,stats()));}
 else if('ovaAnswer' in d)answer(+d.ovaAnswer);
 else if('ovaSubmit' in d)answer(-1);
 else if('ovaNext' in d){S.i++;S.chosen=null;S.marks=new Set();S.all=false;render();app.querySelector('main').scrollTop=0;if(S.i>=S.qs.length){unlock();fx.done();if(S.right===S.n)app.querySelector('.ova26-score')?.classList.add('burst');}}
 else if('ovaAllwhy' in d){S.all=true;keep();}
 else if('ovaFlag' in d){const f=read('flags',[]),q=S.qs[S.i].q,at=f.findIndex(x=>x.id===q.id);at>=0?f.splice(at,1):f.push({id:q.id,q:q.q,brott:qTitle(q)});write('flags',f);keep();}
 else if('ovaSound' in d){write('sound',!soundOn());keep();}
 else if('ovaRetry' in d)start(S.missed.slice());
 else if('ovaCopy' in d){const text=read('flags',[]).map(f=>f.brott+' ['+f.id+']: '+f.q).join('\n');navigator.clipboard?.writeText(text).then(()=>{t.textContent='Kopierat';},()=>{});}
 else if('ovaClear' in d){write('flags',[]);keep();}
}
function init(all,lagar,help,root){
 crimes=all;byId=Object.fromEntries(all.map(c=>[c.id,c]));G=lagar;H=help||H;
 if(root&&root!==app){app=root;app.addEventListener('click',click);}
}
/** Knappen till höger om rubriken Viktigast i fliken Lagar. */
const button=()=>Object.keys(D.sets).length?'<button type="button" class="ova26-open" data-ova-open>Lär dig brotten</button>':'';
window.BK_OVNING26={release:'2.13',SRC,init,render,button,tree,questionsFor,autoQuestions,tvangQuestions,buildSession,buildTvang,tvangAll,start,hash,fx,KIND,get state(){return S;}};
})();
