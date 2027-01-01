import assert from 'node:assert/strict';
import path from 'node:path';
import { loadCatalog } from './lagar25_catalog.mjs';
// 2.5: fliken Lagar – varje brott finns i precis en författning, i rätt kapitel och i paragrafordning.
const root=path.resolve(import.meta.dirname,'..');
const {W,crimes,base,categories,html,read}=loadCatalog(root),G=W.BK_LAGAR25,D=W.BK_LAGAR_DATA25,sw=read('service-worker.js');
assert.ok(html.includes("window.BK_RELEASE = '2.14';")&&sw.includes("'brottskatalog-v2140-20261231'"));
for(const f of ['./lagar-data-25.js','./lagar-25.js'])assert.ok(html.includes('src="'+f+'"')&&sw.includes('"'+f+'"'),f+' laddas och finns offline');
const {list,byId,byKey}=G.init(crimes),hint=' Kör: node scripts/build_lagar_25.mjs ../Lagbok';
// Alla brott finns, inga dubbletter och inga förstadiekort.
const shown=list.flatMap(l=>l.crimes);
assert.equal(shown.length,base.length);assert.equal(new Set(shown.map(c=>c.id)).size,base.length);
assert.ok(shown.every(c=>!c.stageType));
assert.equal(Object.keys(byId).length,list.length,'SFS-nummer är unika');
assert.deepEqual(list.map(l=>l.k).sort().join('|'),Object.keys(D).sort().join('|'),'Lagdata är inaktuell.'+hint);
for(const l of list){
 assert.match(l.sfs,/^\d{4}:\d+$/,l.k);assert.ok(l.name&&l.official,l.k);
 // SFS-numret stämmer med kortens egen källa.
 for(const c of l.crimes)assert.ok([c.lawCompletenessSourceURL,c.sourceURL,c.statuteSource].some(u=>new RegExp('sfs-'+l.id+'(?![0-9])').test(u||'')),c.id+' hör till '+l.sfs);
 // Kapitelvy precis när brotten finns i flera kapitel, och då har varje brott ett kapitel med rubrik.
 const ch=new Set(l.crimes.map(G.chapterOf));
 assert.equal(l.multi,ch.size>1,l.k);
 if(l.multi){assert.ok(!ch.has(''),l.k+' har brott utan kapitel');for(const n of ch)assert.ok(l.heads[n],'Rubrik saknas: '+l.k+' '+n+'.'+hint);
  assert.equal(l.nums.reduce((s,n)=>s+l.chapters[n].length,0),l.crimes.length);}
}
assert.equal(list.filter(l=>l.multi).map(l=>l.k).sort().join(', '),'BrB, FRL, Lagen om tjänstepensionsföretag, OL, RB, SoL, TF, Tillämpningslagen, Valutaregleringslagen, YGL');
assert.equal(byKey.BrB.nums.join(),'3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23');
const refs=byKey.BrB.chapters[8].map(c=>c.shortRef);
assert.equal([...new Set(refs)].join(', '),'BrB 8:1, BrB 8:2, BrB 8:4, BrB 8:4 a, BrB 8:5, BrB 8:6, BrB 8:7, BrB 8:8, BrB 8:9, BrB 8:10','paragrafordning');
for(const k of G.TOP)assert.ok(byKey[k],'Viktigast: '+k);
// Sök
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 §:.]+/g,' ').trim();
const S=(q,o)=>G.search(q,norm,o);
assert.equal(S('BrB').laws[0].k,'BrB');assert.equal(S('1968:64').laws[0].k,'NSL');assert.equal(S('vapenlagen').laws[0].k,'VapenL');
assert.ok(S('maskering i vissa fall').laws.some(l=>l.k==='Maskeringslagen'),'officiell rubrik är sökbar');
assert.ok(S('stöld').chapters.some(([l,n])=>l.k==='BrB'&&n==='8')&&S('stöld').crimes[0][0].k==='BrB');
assert.ok(S('BrB 8:4').crimes[0][1].some(c=>c.shortRef==='BrB 8:4'));
assert.ok(S('rån',byKey.BrB).crimes.every(([l])=>l.k==='BrB')&&!S('narkotika',byKey.KnivL).crimes.length);
assert.ok(S('snatteri').crimes.length,'synonymer används när inget annat träffar');
assert.equal(S('xyzq').laws.length+S('xyzq').crimes.length+S('xyzq').chapters.length,0);
// Vyer
const h={esc:String,ic:()=>'',card:c=>'['+c.id+']',norm};
const v=G.listView({query:'',category:'Alla'},h,categories,'2.5').main;
assert.ok(v.includes('<h2>Viktigast</h2>')&&!v.includes('Vanliga i arbetet'));
for(const l of list)assert.ok(v.includes(l.crimes.length===1?'data-open="'+l.crimes[0].id+'"':'data-lag="'+l.id+'"'),l.k+' går att nå från listan');
console.log('PASS 2.5 Lagar: '+base.length+' brott i '+list.length+' författningar, '+list.filter(l=>l.multi).length+' med kapitelvy, '+list.filter(l=>l.crimes.length===1).length+' med ett brott');
