/* Brottskatalog 2.5 – fliken Lagar: alla brott ordnade efter den lag eller förordning de finns i.
 * Finns brotten i flera kapitel visas kapitlen först, annars rubriceringarna direkt. Har författningen
 * bara ett brott öppnas kortet direkt. Lagarnas namn och kapitelrubriker ligger i lagar-data-25.js. */
(()=>{'use strict';
const TOP=['BrB','NSL','TBL','VapenL','KnivL','OL'];
// "BrB 8:4 a" → BrB, "NSL 1 § 1 st. 5" → NSL, "Lagen om tobaksskatt 2:21" → Lagen om tobaksskatt.
const lawKey=c=>String(c.shortRef||'').replace(/\s+\d.*$/,'');
const tail=c=>String(c.shortRef||'').slice(lawKey(c).length).trim();
const chapterOf=c=>(/^(\d+(?: ?[a-z])?)(?::| kap)/.exec(tail(c))||[])[1]||'';
const order=c=>{
 const t=tail(c),r=t.replace(/^\d+(?: ?[a-z])?:/,''),p=/^(\d+)(?: ([a-z])(?![a-zåäö]))?/.exec(r)||[0,0,''],s=/(\d+) st\b|\bst\. (\d+)/.exec(r);
 return [parseInt(chapterOf(c)||0),+p[1],p[2]||'',s?+(s[1]||s[2]):0];
};
const cmp=(a,b)=>{const x=order(a),y=order(b);for(let i=0;i<4;i++)if(x[i]!==y[i])return x[i]<y[i]?-1:1;return 0;};
let L=null;
function init(crimes){
 const data=window.BK_LAGAR_DATA25||{},by={};
 for(const c of crimes){if(c.stageType)continue;
  const k=lawKey(c);
  if(!by[k]){const d=data[k]||['',k,'','',{}];
   by[k]={k,pre:d[0],name:d[1],title:d[0]+d[1],sfs:d[2],official:d[3],heads:d[4],id:d[2].replace(':','-')||k,abbr:k!==d[0]+d[1]&&k.length<12?k:'',letter:d[1][0].toLocaleUpperCase('sv'),crimes:[],chapters:{}};}
  by[k].crimes.push(c);}
 const list=Object.values(by).sort((a,b)=>a.name.localeCompare(b.name,'sv'));
 for(const l of list){l.crimes.sort(cmp);
  for(const c of l.crimes){const n=chapterOf(c);if(n)(l.chapters[n]??=[]).push(c);}
  l.nums=Object.keys(l.chapters).sort((a,b)=>parseInt(a)-parseInt(b));l.multi=l.nums.length>1;}
 return L={list,byId:Object.fromEntries(list.map(l=>[l.id,l])),byKey:by};
}
function search(q,norm,only){
 const n=norm(q),tokens=n.split(' ').filter(Boolean),has=s=>{const h=norm(s);return tokens.every(t=>h.includes(t));};
 const pool=only?[only]:L.list,find=f=>pool.map(l=>[l,l.crimes.filter(f)]).filter(x=>x[1].length);
 const laws=only?[]:L.list.filter(l=>has([l.title,l.k,l.sfs,l.official].join(' ')))
  .sort((a,b)=>(norm(b.k)===n)-(norm(a.k)===n)||norm(b.name).startsWith(n)-norm(a.name).startsWith(n));
 const chapters=pool.filter(l=>l.multi).flatMap(l=>l.nums.filter(x=>has(l.heads[x]+' '+l.k+' '+x+' kap')).map(x=>[l,x]));
 let crimes=find(c=>has(c.title)||has(c.shortRef));
 if(!crimes.length&&!laws.length&&!chapters.length)crimes=find(c=>(c.aliases||[]).some(has));
 return {laws,chapters,crimes};
}
// ---------- Vyer. h = {esc, ic, card, norm} från appen. ----------
const heading=(t,n)=>'<div class="section-heading"><h2>'+t+'</h2><span>'+n+'</span></div>';
const box=rows=>'<div class="lag25-box">'+rows.join('')+'</div>';
const row=(l,h)=>{
 const one=l.crimes.length===1,sub=[l.abbr,l.sfs,one?'1 brott':l.multi?l.nums.length+' kapitel':''].filter(Boolean).join(' · ');
 return '<button type="button" class="lag25-row" '+(one?'data-open="'+h.esc(l.crimes[0].id)+'"':'data-lag="'+h.esc(l.id)+'"')+'><span><b>'+(l.pre?'<i>'+h.esc(l.pre)+'</i>':'')+h.esc(l.name)+'</b><small>'+h.esc(sub)+'</small></span>'+
  (one?'':'<em aria-label="'+l.crimes.length+' brott">'+l.crimes.length+'</em>')+h.ic('chevron-right','sm')+'</button>';
};
const chapterRow=(l,n,h,law)=>'<button type="button" class="lag25-row" data-lag="'+h.esc(l.id+'/'+n)+'"><u aria-label="'+n+' kap.">'+n+'</u><span><b>'+h.esc(l.heads[n])+'</b>'+(law?'<small>'+h.esc(l.title)+'</small>':'')+'</span><em aria-label="'+l.chapters[n].length+' brott">'+l.chapters[n].length+'</em>'+h.ic('chevron-right','sm')+'</button>';
const cards=(cs,h)=>'<div class="crime-list">'+cs.map(h.card).join('')+'</div>';
const field=(q,ph,h)=>'<label class="search-box" for="lag25-search">'+h.ic('search','lg')+'<input id="lag25-search" type="search" placeholder="'+h.esc(ph)+'" inputmode="search" enterkeyhint="search" autocapitalize="off" autocomplete="off" spellcheck="false" value="'+h.esc(q)+'"><button type="button" class="search-clear" data-lag-clear aria-label="Rensa sökning" style="'+(q?'':'display:none')+'">'+h.ic('x','sm')+'</button></label>';
function alphabet(list,h){
 const groups=[];for(const l of list){if(groups.at(-1)?.[0]!==l.letter)groups.push([l.letter,[]]);groups.at(-1)[1].push(l);}
 return groups.map(([x,ls])=>'<h3 class="lag25-letter" data-letter="'+x+'">'+x+'</h3>'+box(ls.map(l=>row(l,h)))).join('');
}
function hits(q,h,only){
 const r=search(q,h.norm,only),n=r.crimes.reduce((s,x)=>s+x[1].length,0);
 if(!r.laws.length&&!r.chapters.length&&!n)return '<div class="empty">'+h.ic('search','xl')+'<h3>Inga träffar</h3><p>'+(only?'Prova ett annat ord, eller sök i alla lagar.':'Prova en annan lag, ett SFS-nummer eller ett annat brott.')+'</p></div>';
 return (r.laws.length?heading('Lagar',r.laws.length)+box(r.laws.map(l=>row(l,h))):'')+
  (r.chapters.length?heading('Kapitel',r.chapters.length)+box(r.chapters.map(([l,x])=>chapterRow(l,x,h,!only))):'')+
  (n?heading(only?'Brott':'Brott, lag för lag',n)+r.crimes.map(([l,cs])=>(only?'':'<h3 class="lag25-letter">'+h.esc(l.title)+'</h3>')+cards(cs,h)).join(''):'');
}
function listResults(s,h){
 if(s.query.trim())return hits(s.query,h);
 if(s.category!=='Alla'){const ls=L.list.filter(l=>l.crimes.some(c=>c.category===s.category));
  return heading(h.esc(s.category),ls.length+(ls.length===1?' lag':' lagar'))+alphabet(ls,h);}
 return heading('Viktigast',window.BK_OVNING26?window.BK_OVNING26.button():'')+box(TOP.map(k=>L.byKey[k]).filter(Boolean).map(l=>row(l,h)))+
  '<div id="lag25-all">'+heading('Alla lagar och förordningar',L.list.length)+'</div>'+alphabet(L.list,h);
}
const categories=all=>all.filter(x=>x==='Alla'||L.list.some(l=>l.crimes.some(c=>c.category===x)));
function listView(s,h,all,release){
 const letters=[...new Set(L.list.map(l=>l.letter))];
 return {main:'<div class="bk03-brand">'+h.ic('book-open')+'<strong>Lagar</strong><span>'+release+'</span></div>'+field(s.query,'Sök lag, SFS-nummer eller brott',h)+
  '<div class="filter-strip" role="group" aria-label="Filtrera lagar"'+(s.query.trim()?' hidden':'')+'>'+categories(all).map(x=>'<button type="button" class="filter '+(x===s.category?'active':'')+'" data-lag-category="'+h.esc(x)+'" aria-pressed="'+(x===s.category)+'">'+h.esc(x)+'</button>').join('')+'</div><div id="lag25-results">'+listResults(s,h)+'</div>',
  rail:'<div class="lag25-rail" aria-hidden="true" hidden>'+letters.map(x=>'<span data-rail="'+x+'">'+x+'</span>').join('')+'</div>'};
}
const head=(back,to,title,sub,h,official)=>'<div class="detail-header"><button type="button" class="back-button" data-lag-back="'+h.esc(to)+'">'+h.ic('arrow-left')+' '+h.esc(back)+'</button></div><h1 class="lag25-title">'+h.esc(title)+'</h1>'+(official?'<p class="lag25-sub">'+h.esc(official)+'</p>':'')+'<p class="lag25-sub">'+h.esc(sub)+'</p>';
const lawResults=(l,q,h)=>q.trim()?hits(q,h,l):box(l.nums.map(n=>chapterRow(l,n,h)));
function lawView(l,n,q,h){
 const lc=l.title.replace(/^./,s=>s.toLocaleLowerCase('sv')),official=l.official&&!l.abbr&&!l.pre?l.official:'';
 if(n)return head(l.title,'#lag/'+l.id,n+' kap. '+l.heads[n],(l.abbr||l.sfs)+' · '+l.chapters[n].length+' brott',h)+'<div class="lag25-cards">'+cards(l.chapters[n],h)+'</div>';
 const sub=[l.abbr,l.sfs,l.crimes.length+' brott'].filter(Boolean).join(' · ');
 if(!l.multi)return head('Lagar','#lagar',l.title,sub+(l.nums.length&&l.crimes.every(chapterOf)?', alla i '+l.nums[0]+' kap.':''),h,official)+'<div class="lag25-cards">'+cards(l.crimes,h)+'</div>';
 return head('Lagar','#lagar',l.title,sub+' i '+l.nums.length+' kapitel',h,official)+field(q,'Sök i '+lc,h)+'<div id="lag25-results">'+lawResults(l,q,h)+'</div>';
}
window.BK_LAGAR25={release:'2.5',TOP,lawKey,chapterOf,init,search,listView,listResults,lawView,lawResults,get:()=>L};
})();
